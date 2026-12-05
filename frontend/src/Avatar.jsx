// Renders an avatar from a short code like "0-3-2" (color-face-outfit).
// Also accepts old numeric avatar indexes, so existing data never crashes.
//
// Usage: <Avatar code={player.avatar} size={42} />

const INK = "#1b2a22";
const BG = "#2E5A47";
const S = `stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"`;

export const COLORS = [
  "#FFD84A", "#8BD17C", "#55CBD2", "#F17D6B", "#B79CF0",
  "#F2A6C4", "#F6D3B3", "#C98B5E", "#8A5A3C", "#E9E4D4",
];

const eyes = `<circle cx="40" cy="46" r="3" fill="${INK}"/><circle cx="60" cy="46" r="3" fill="${INK}"/>`;
const smile = `<path d="M41 55 Q50 63 59 55" ${S}/>`;

const FACES = [
  eyes + smile,
  `<circle cx="40" cy="46" r="3" fill="${INK}"/><path d="M56 47 Q60 42 64 47" ${S}/>` + smile,
  eyes + `<ellipse cx="50" cy="58" rx="4" ry="5" fill="${INK}"/>`,
  `<rect x="32" y="41" width="16" height="9" rx="3" fill="${INK}"/><rect x="52" y="41" width="16" height="9" rx="3" fill="${INK}"/><path d="M48 45 H52" ${S}/><path d="M43 57 Q52 62 60 55" ${S}/>`,
  `<path d="M35 46 Q40 50 45 46 M55 46 Q60 50 65 46" ${S}/><path d="M44 58 H56" ${S}/>`,
  eyes + `<path d="M40 54 Q50 67 60 54Z" fill="${INK}"/><path d="M46 59 Q50 67 54 59Z" fill="#F17D6B"/>`,
  `<path d="M35 43 L45 47 M65 43 L55 47" ${S}/><circle cx="41" cy="50" r="2.5" fill="${INK}"/><circle cx="59" cy="50" r="2.5" fill="${INK}"/><path d="M42 61 Q50 54 58 61" ${S}/>`,
  `<path d="M36 44 L44 50 M44 44 L36 50 M56 44 L64 50 M64 44 L56 50" ${S}/><path d="M42 58 Q46 55 50 58 T58 58" ${S}/>`,
];

const shape = (c) => `<path d="M16 100 Q18 74 50 72 Q82 74 84 100Z" fill="${c}"/>`;
const neck = (c) => `<path d="M40 72 Q50 83 60 72Z" fill="${c}"/>`;

const OUTFITS = [
  () => "",
  (c) => shape("#F17D6B") + neck(c),
  () => shape("#3E6FD1") + `<path d="M34 73 Q50 92 66 73" stroke="rgba(0,0,0,.3)" stroke-width="5" fill="none"/><path d="M45 85 V95 M55 85 V95" stroke="#F3F0E6" stroke-width="2"/>`,
  (c) => shape("#F3F0E6") + neck(c) + `<path d="M50 82 L37 72 L41 88Z M50 82 L63 72 L59 88Z" fill="#cfd6cf"/><path d="M50 83 L46 98 L50 102 L54 98Z" fill="#C2503E"/>`,
  () => `<rect x="33" y="71" width="34" height="10" rx="5" fill="#FFD04A"/><rect x="56" y="77" width="9" height="19" rx="3" fill="#FFD04A"/>`,
  (c) => shape("#F3F0E6") + neck(c) + `<path d="M24 100 L30 82 L70 82 L76 100Z" fill="#2F5FB8"/><rect x="34" y="72" width="7" height="14" fill="#2F5FB8"/><rect x="59" y="72" width="7" height="14" fill="#2F5FB8"/>`,
  (c) => shape("#F3F0E6") + `<path d="M18 86 H82 M17 95 H83" stroke="#55CBD2" stroke-width="5"/>` + neck(c),
];

export const AVATAR_COUNTS = [COLORS.length, FACES.length, OUTFITS.length];
export const DEFAULT_AVATAR = "0-0-0";

// "2-5-1" -> [2, 5, 1]; numbers (old avatar index) and bad input are made safe.
export function parseAvatar(code) {
  const parts = String(code ?? "").split("-").map((n) => parseInt(n, 10));
  if (parts.length === 1 && !Number.isNaN(parts[0])) {
    return [parts[0] % COLORS.length, 0, 0]; // legacy index -> just a color
  }
  return AVATAR_COUNTS.map((max, i) => {
    const n = parts[i];
    return Number.isInteger(n) && n >= 0 && n < max ? n : 0;
  });
}

export function randomAvatar() {
  return AVATAR_COUNTS.map((n) => Math.floor(Math.random() * n)).join("-");
}

export default function Avatar({ code, size = 42, className = "" }) {
  const [c, f, o] = parseAvatar(code);
  const color = COLORS[c];
  const svg =
    `<svg viewBox="0 0 100 100" aria-hidden="true" style="display:block;width:100%;height:100%">` +
    `<rect width="100" height="100" fill="${BG}"/>` +
    `<rect x="43" y="58" width="14" height="18" fill="${color}"/>` +
    shape(color) +
    OUTFITS[o](color) +
    `<circle cx="50" cy="46" r="22" fill="${color}"/>` +
    FACES[f] +
    `</svg>`;

  return (
    <span
      className={`avatar ${className}`}
      style={{
        width: size,
        height: size,
        display: "block",
        flex: "none",
        borderRadius: "50%",
        overflow: "hidden",
      }}
      // Safe: the markup is built only from the constant arrays above.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}