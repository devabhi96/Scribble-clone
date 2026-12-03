import "@fontsource/caveat-brush";
import "./Logo.css";

// Usage: <Logo />  or  <Logo size="sm" />  (sm for lobby/game header)
export default function Logo({ size = "lg" }) {
  return (
    <h1 className={`logo logo--${size}`} aria-label="SketchSync">
      <span className="logo__text" aria-hidden="true">
        Sketch<span className="logo__sync">Sync</span>
      </span>
      <svg className="logo__line" viewBox="0 0 300 12" fill="none" aria-hidden="true">
        <path
          d="M3 7 C 60 2, 120 10, 190 5 S 270 6, 297 4"
          stroke="#F17D6B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </h1>
  );
}
