package com.scribble.backend.websocket;

import com.scribble.backend.dto.CurrentWordMessage;
import com.scribble.backend.dto.GameStateMessage;
import com.scribble.backend.dto.JoinMessage;
import com.scribble.backend.dto.PlayerListMessage;
import com.scribble.backend.dto.StrokeHistorySyncMessage;
import com.scribble.backend.model.GameRoom;
import com.scribble.backend.service.GameService;
import com.scribble.backend.service.RoomService;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
public class RoomSocketController {

    private final RoomService roomService;
    private final SimpMessagingTemplate messagingTemplate;
    private final GameService gameService;

    public RoomSocketController(RoomService roomService, SimpMessagingTemplate messagingTemplate, GameService gameService) {
        this.roomService = roomService;
        this.messagingTemplate = messagingTemplate;
        this.gameService = gameService;
    }

    @MessageMapping("/room/{roomCode}/join")
    public void handleJoin(@DestinationVariable String roomCode,
                           JoinMessage message,
                           @Header("simpSessionId") String sessionId,
                           Principal principal) {

        // playerId always comes from the authenticated JWT identity, never from the
        // client-supplied payload — otherwise anyone could claim to be anyone.
        String playerId = principal.getName();
        String code = roomCode.toUpperCase();

        GameRoom room = roomService.getRoom(code);
        if (room == null) return;

        roomService.registerSession(sessionId, code, playerId);
        boolean wasReconnect = roomService.joinRoom(code, playerId, message.playerName());

        room.withLock(() -> messagingTemplate.convertAndSend(
                "/topic/room/" + code + "/players",
                new PlayerListMessage(room.toPlayerDtos(), room.getHostPlayerId())
        ));

        if (wasReconnect) {
            gameService.cancelDrawerGraceTimer(code);
            sendSyncToPlayer(room, playerId);
        }

        // NEW: reconnect ho ya bilkul naya join, agar game paused hai aur ab
        // kaafi players hain toh server khud resume schedule karega.
        gameService.maybeAutoResume(code);
    }

    private void sendSyncToPlayer(GameRoom room, String playerId) {
        room.withLock(() -> {
            String revealed = (room.getState() == GameRoom.GameState.ROUND_END)
                    ? room.getCurrentWord()
                    : null;

            GameStateMessage state = new GameStateMessage(
                    room.getState().name(),
                    room.getMaskedWord(),
                    room.getCurrentDrawerId(),
                    room.getTimeRemainingSeconds(),
                    room.getCurrentRound(),
                    room.getTotalRounds(),
                    room.isInfiniteRounds(),
                    revealed,
                    room.isPaused()   // NEW: last argument
            );
            messagingTemplate.convertAndSendToUser(playerId, "/queue/state-sync", state);

            StrokeHistorySyncMessage strokes = new StrokeHistorySyncMessage(room.getStrokeHistorySnapshot());
            messagingTemplate.convertAndSendToUser(playerId, "/queue/sync", strokes);

            // if this reconnecting player is the current drawer, re-send them the real word
            if (playerId.equals(room.getCurrentDrawerId()) && room.getCurrentWord() != null) {
                messagingTemplate.convertAndSendToUser(
                        playerId, "/queue/current-word", new CurrentWordMessage(room.getCurrentWord())
                );
            }
        });
    }
}