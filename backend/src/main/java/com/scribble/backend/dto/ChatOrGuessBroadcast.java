package com.scribble.backend.dto;

public record ChatOrGuessBroadcast(String playerName, String message, boolean wasCorrectGuess, String avatar) {

    // System messages have no avatar, so the old 3-arg calls keep working
    public ChatOrGuessBroadcast(String playerName, String message, boolean wasCorrectGuess) {
        this(playerName, message, wasCorrectGuess, null);
    }
}