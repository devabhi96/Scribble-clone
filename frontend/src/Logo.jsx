import "@fontsource/caveat-brush";
import "./Logo.css";

// Each letter is its own span so CSS can wave them one after another
const letters = (str, offset = 0) =>
  [...str].map((ch, i) => (
    <span key={i} className="logo__ch" style={{ "--i": i + offset }}>
      {ch}
    </span>
  ));

// Usage: <Logo />  or  <Logo size="sm" />  (sm for lobby/game header)
export default function Logo({ size = "lg" }) {
  return (
    <h1 className={`logo logo--${size}`} aria-label="SketchSync">
      <span className="logo__text" aria-hidden="true">
        {letters("Sketch")}
        <span className="logo__sync">{letters("Sync", 6)}</span>
      </span>
      <svg className="logo__line" viewBox="0 0 300 12" fill="none" aria-hidden="true">
        <path
          pathLength="100"
          d="M3 7 C 60 2, 120 10, 190 5 S 270 6, 297 4"
          stroke="#F17D6B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </h1>
  );
}