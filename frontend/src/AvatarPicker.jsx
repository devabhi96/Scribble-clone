import Avatar, { AVATAR_COUNTS, parseAvatar, randomAvatar } from "./Avatar.jsx";
import "./AvatarPicker.css";

const ROWS = ["color", "face", "outfit"];

// Chunky chevron: thick dark outline path underneath, light path on top
const Chevron = ({ dir }) => {
  const d = dir < 0 ? "M10 3 L5 8 L10 13" : "M6 3 L11 8 L6 13";
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path className="outline" d={d} />
      <path className="fill" d={d} />
    </svg>
  );
};

// `index` holds the avatar code string, e.g. "0-3-2".
// (Prop name kept as `index` so LandingPage needs no change.)
export default function AvatarPicker({ index, onChange }) {
  const parts = parseAvatar(index);

  const step = (row, dir) => {
    const next = [...parts];
    next[row] = (next[row] + dir + AVATAR_COUNTS[row]) % AVATAR_COUNTS[row];
    onChange(next.join("-"));
  };

  return (
    <div className="avp">
      <div className="avp-pick">
        <div className="avp-col">
          {ROWS.map((name, i) => (
            <button key={name} type="button" className="avp-arrow" onClick={() => step(i, -1)} aria-label={`Previous ${name}`}>
              <Chevron dir={-1} />
            </button>
          ))}
        </div>

        {/* key = code, so the avatar re-mounts and "pops" on every change */}
        <Avatar key={index} code={index} size={130} variant="sticker" className="avp-big" />

        <div className="avp-col">
          {ROWS.map((name, i) => (
            <button key={name} type="button" className="avp-arrow" onClick={() => step(i, 1)} aria-label={`Next ${name}`}>
              <Chevron dir={1} />
            </button>
          ))}
        </div>
      </div>

      {/* The button itself never moves; only the inner icon spins. That keeps the
          hover area stable, so the roll animation can't flicker on and off. */}
      <button
        type="button"
        className="avp-dice"
        onClick={() => onChange(randomAvatar())}
        aria-label="Randomize avatar"
        title="Randomize"
      >
        <span className="avp-dice__icon">🎲</span>
      </button>
    </div>
  );
}
