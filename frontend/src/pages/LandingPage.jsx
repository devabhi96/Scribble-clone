import AvatarPicker from "../AvatarPicker.jsx";
import Logo from "../Logo.jsx";
import Mascots from "../Mascots.jsx";

export default function LandingPage({
  authRole,
  authReady,
  showLogin,
  setShowLogin,
  loginUsername,
  setLoginUsername,
  loginPassword,
  setLoginPassword,
  authError,
  handleLogin,
  handleRegister,
  handleLogout,

  avatarIndex,
  setAvatarIndex,
  playerName,
  setPlayerName,
  joinCodeInput,
  setJoinCodeInput,
  loading,
  error,
  handleCreateRoom,
  handleJoinRoom,
}) {
  return (
    <div className="landing">
      <div className="landing-doodles">
        <svg className="doodle-1" viewBox="0 0 60 60"><path d="M5 30 Q15 5 30 30 T55 30" /></svg>
        <svg className="doodle-2" viewBox="0 0 60 60"><circle cx="30" cy="30" r="20" /></svg>
        <svg className="doodle-3" viewBox="0 0 60 60"><path d="M10 50 L30 10 L50 50 Z" /></svg>
        <svg className="doodle-4" viewBox="0 0 60 60"><path d="M5 15 L55 15 M5 30 L55 30 M5 45 L30 45" /></svg>
      </div>

      <div className="landing-card">
        <Logo />
        <Mascots />

        <p className="landing-subtitle">Draw. Guess. Repeat.</p>

        <div className="landing-auth" style={{ marginBottom: '1rem', textAlign: 'center' }}>
          {authRole === 'USER' ? (
            <p style={{ fontSize: '0.85rem' }}>
              Logged in as <strong>{loginUsername || 'you'}</strong> ·{' '}
              <button className="link-btn" onClick={handleLogout}>Log out</button>
            </p>
          ) : !showLogin ? (
            <p style={{ fontSize: '0.85rem' }}>
              Playing as guest ·{' '}
              <button className="link-btn" onClick={() => setShowLogin(true)}>Log in / Sign up</button>
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxWidth: 260, margin: '0 auto' }}>
              <input
                type="text"
                className="landing-input"
                placeholder="Username"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                maxLength={20}
              />
              <input
                type="password"
                className="landing-input"
                placeholder="Password (min 8 chars)"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                maxLength={72}
              />
              {authError && <p style={{ color: 'salmon', fontSize: '0.8rem' }}>{authError}</p>}
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button className="marker-btn" onClick={handleLogin}>Log in</button>
                <button className="marker-btn" onClick={handleRegister}>Sign up</button>
                <button className="link-btn" onClick={() => setShowLogin(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>

        <AvatarPicker index={avatarIndex} onChange={setAvatarIndex} />

        <input
          type="text"
          className="landing-input"
          placeholder="Your name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          maxLength={20}
        />

        <button className="marker-btn" onClick={handleCreateRoom} disabled={loading || !authReady}>
          {loading ? 'Working...' : 'Create Room'}
        </button>

        <div className="landing-divider">or join a friend's room</div>

        <div className="join-row">
          <input
            type="text"
            className="landing-input"
            placeholder="Room code"
            value={joinCodeInput}
            onChange={(e) => setJoinCodeInput(e.target.value)}
            maxLength={6}
          />
          <button className="marker-btn secondary" onClick={handleJoinRoom} disabled={loading}>
            Join
          </button>
        </div>

        {error && <p className="landing-error">{error}</p>}
      </div>
    </div>
  );
}
