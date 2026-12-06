import Avatar from "./Avatar.jsx";

// color-face-outfit codes: a rainbow crew with different moods
const CREW = ["0-3-0", "1-9-1", "2-4-2", "3-11-3", "4-5-4", "5-10-5", "6-6-6", "7-1-7"];

export default function Mascots() {
  return (
    <div className="mascots" aria-hidden="true">
      {CREW.map((code, i) => (
        <span key={code} className="mascot" style={{ "--i": i }}>
          <Avatar code={code} size={39} variant="sticker" />
        </span>
      ))}
    </div>
  );
}
