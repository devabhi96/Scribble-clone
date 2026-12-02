import "./ServerWakeupBanner.css";

const TIPS = [
  "Free servers nap when nobody's around. Ours is stretching…",
  "Warming up the drawing board ✏️",
  "Sharpening the chalk…",
  "Almost there, thanks for waiting!",
];

export default function ServerWakeupBanner({ status, elapsed, estimate, retry }) {
  if (status === "woke") {
    return <div className="wake-banner wake-ready" role="status">✅ Server is ready — let's draw!</div>;
  }
  if (status === "failed") {
    return (
      <div className="wake-banner wake-failed" role="alert">
        <span>😕 Server isn't responding.</span>
        <button className="wake-btn" onClick={retry}>Try again</button>
      </div>
    );
  }
  if (status !== "waking") return null;

  const remaining = Math.max(estimate - elapsed, 0);
  const pct = Math.min((elapsed / estimate) * 100, 95);
  const tip = TIPS[Math.min(Math.floor(elapsed / 15), TIPS.length - 1)];

  return (
    <div className="wake-banner" role="status" aria-live="polite">
      <div className="wake-row">
        <span className="wake-spinner" aria-hidden="true" />
        <strong>
          {remaining > 0
            ? `Server is waking up… ${elapsed}s`
            : "Still waking up — taking a little longer than usual…"}
        </strong>
      </div>
      <div className="wake-bar"><div className="wake-bar-fill" style={{ width: `${pct}%` }} /></div>
      <small className="wake-tip">{tip}</small>
    </div>
  );
}