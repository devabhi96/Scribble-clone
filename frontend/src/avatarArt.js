// Pixel-art avatars, drawn on a 24x26 grid and rendered as crisp SVG squares.
// Code format: "color-face-outfit", e.g. "3-6-1". All art here is original.

const W = 24;
const H = 26;
const BG = "#2E5A47";

export const COLORS = [
  "#E5262A", "#FF8A00", "#FFDD00", "#3FC72A", "#00CFEA", "#2F5BE8",
  "#9B22D6", "#FF7DCB", "#F2C59B", "#D4935F", "#94592F", "#F0F0F0",
];

const PAL = {
  k: "#0a0a0a", w: "#ffffff", r: "#e5333a", p: "#ff7a8a", a: "#7fd6ff",
  b: "#3b6fe0", y: "#ffd93d", s: "#2b3447", h: "#2f8f83", o: "#ff7a3c", q: "#a02b34",
};

const shade = (hex, f = 0.72) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.round(v * f).toString(16).padStart(2, "0");
  return `#${c((n >> 16) & 255)}${c((n >> 8) & 255)}${c(n & 255)}`;
};

// ---- base: body + head ('.' = transparent, k = outline, c = main color) ----
const BODY = [
  [15, "......kkkkkkkkkkkk......"],
  [16, "....kkcccccccccccckk...."],
  [17, "..kkcccccccccccccccckk.."],
  [18, ".kcccccccccccccccccccck."],
  [19, ".kcccccccccccccccccccck."],
  [20, ".kcccccccccccccccccccck."],
  [21, ".kcccccccccccccccccccck."],
  [22, ".kcccccccccccccccccccck."],
  [23, ".kcccccccccccccccccccck."],
  [24, ".kcccccccccccccccccccck."],
  [25, ".kkkkkkkkkkkkkkkkkkkkkk."],
];
const HEAD = [
  [1, "........kkkkkkkk........"],
  [2, "......kkcccccccckk......"],
  [3, ".....kcccccccccccck....."],
  ...[4, 5, 6, 7, 8, 9, 10, 11, 12].map((y) => [y, "....kcccccccccccccck...."]),
  [13, ".....kcccccccccccck....."],
  [14, "......kkcccccccckk......"],
  [15, "........kkkkkkkk........"],
];

// interior (fillable) x-range of each body row
const INT = (y) => (y === 16 ? [6, 17] : y === 17 ? [4, 19] : y >= 18 && y <= 24 ? [2, 21] : null);

// ---- faces: 14 wide x 13 tall, placed at (5,2) ----
const FACES = [
  // 0 big grin
  ["..............", "..............", "..............", "..............", "...kk....kk...", "...kk....kk...", "..............", "..............",
   "..kkkkkkkkkk..", "...kwwwwwwk...", "....kwwwwk....", ".....kkkk.....", ".............."],
  // 1 wink
  ["..............", "..............", "..............", "..............", "...kk.........", "...kk...kkkk..", "..............", "..............",
   "..k........k..", "...kkkkkkkk...", "..............", "..............", ".............."],
  // 2 X eyes, zigzag mouth
  ["..............", "..............", "..............", "..k.k....k.k..", "...k......k...", "..k.k....k.k..", "..............", "..............",
   "..............", "...k.k.k.k.k..", "....k.k.k.k...", "..............", ".............."],
  // 3 angry, gritted teeth
  ["..............", "..............", "..............", "..kkk....kkk..", "...kkk..kkk...", "....kk..kk....", "..............", "..............",
   "..kkkkkkkkkk..", "..kwwkwwkwwk..", "..kwwkwwkwwk..", "..kkkkkkkkkk..", ".............."],
  // 4 shocked
  ["..............", "..............", "..............", "..kkkk..kkkk..", "..kwwk..kwwk..", "..kwkk..kkwk..", "..kkkk..kkkk..", "..............",
   ".....kkkk.....", "....kkrrkk....", "....kkrrkk....", ".....kkkk.....", ".............."],
  // 5 tongue out, mismatched eyes
  ["..............", "..............", "..............", "..kkk.........", "..kkk....kk...", "..kkk....kk...", "..............", "..............",
   "..kkkkkkkkkk..", "....kppppk....", "....kppppk....", "....kkkkkk....", ".............."],
  // 6 sunglasses + smirk
  ["..............", "..............", "..............", "..kwkkkkwkkk..", "..kkkkkkkkkk..", "...kkk..kkk...", "..............", "..........k...",
   "....kkkkkk....", "..............", "..............", "..............", ".............."],
  // 7 sleeping + z
  ["..............", "..............", "..............", "..............", "..kkkk..kkkk..", "...kk....kk...", "..............", "..............",
   "..............", ".....kkkk.....", ".....kppk.....", ".....kkkk.....", ".............."],
  // 8 googly eyes
  ["..............", "..............", ".kkkkk..kkkkk.", ".kwwwk..kwkkk.", ".kkkwk..kwkkk.", ".kkkwk..kwwwk.", ".kkkkk..kkkkk.", "..............",
   "..............", "..............", "....kkkkkk....", "..............", ".............."],
  // 9 grumpy mustache
  ["..............", "..............", "..............", "..kkkkkkkkkk..", "..............", "...kk....kk...", "..............", "..............",
   "..kkkk..kkkk..", ".kkkkkkkkkkkk.", ".kk.kkkkkk.kk.", "..............", ".............."],
  // 10 crying
  ["..............", "..............", "..............", "....kk..kk....", "..kk......kk..", "..............", "...kk....kk...", "...kk....kk...",
   "...aa....aa...", "...aa....aa...", "....kkkkkk....", "...kk....kk...", ".............."],
  // 11 side-eye smirk
  ["..............", "..............", "........kkkk..", "..kkkk........", "..kkkk..kkkk..", "..kwkk..kwkk..", "..kkkk..kkkk..", "..............",
   "..............", "....kkkkkk.k..", "..............", "..............", ".............."],
];

// ---- outfits: functions that paint onto the grid ----
const put = (g, x, y, t) => { if (y >= 0 && y < H && x >= 0 && x < W) g[y][x] = t; };
const fill = (g, y, t, x1 = 0, x2 = W) => {
  const r = INT(y); if (!r) return;
  for (let x = Math.max(r[0], x1); x <= Math.min(r[1], x2); x++) g[y][x] = t;
};
const all = (g, t) => { for (let y = 16; y <= 24; y++) fill(g, y, t); };

const OUTFITS = [
  () => {},
  // 1 overalls
  (g) => {
    for (let y = 16; y <= 18; y++) { put(g, 7, y, "b"); put(g, 8, y, "b"); put(g, 15, y, "b"); put(g, 16, y, "b"); }
    for (let x = 4; x <= 19; x++) put(g, x, 19, "k");
    for (let y = 20; y <= 24; y++) fill(g, y, "b", 5, 18);
    put(g, 4, 20, "k"); put(g, 19, 20, "k");
    for (let y = 20; y <= 24; y++) { put(g, 4, y, "k"); put(g, 19, y, "k"); }
    put(g, 6, 21, "y"); put(g, 17, 21, "y");
  },
  // 2 suit and tie
  (g) => {
    all(g, "s");
    for (let y = 16; y <= 17; y++) for (let x = 10; x <= 13; x++) put(g, x, y, "w");
    put(g, 10, 18, "w"); put(g, 13, 18, "w");
    for (let y = 17; y <= 20; y++) { put(g, 11, y, "r"); put(g, 12, y, "r"); }
    for (let x = 10; x <= 13; x++) put(g, x, 21, "r");
    put(g, 11, 18, "r"); put(g, 12, 18, "r");
  },
  // 3 hoodie
  (g) => {
    all(g, "h");
    for (let y = 18; y <= 20; y++) { put(g, 10, y, "w"); put(g, 13, y, "w"); }
    for (let x = 7; x <= 16; x++) put(g, x, 22, "k");
    for (let y = 23; y <= 24; y++) { put(g, 7, y, "k"); put(g, 16, y, "k"); }
  },
  // 4 stripes
  (g) => { for (let y = 16; y <= 24; y++) fill(g, y, Math.floor((y - 16) / 2) % 2 === 0 ? "w" : "r"); },
  // 5 bow tie + white shirt
  (g) => {
    all(g, "w");
    [9, 10, 13, 14].forEach((x) => put(g, x, 16, "r"));
    [8, 9, 10, 13, 14, 15].forEach((x) => put(g, x, 17, "r"));
    put(g, 11, 17, "q"); put(g, 12, 17, "q");
    [9, 10, 13, 14].forEach((x) => put(g, x, 18, "r"));
    put(g, 11, 18, "q"); put(g, 12, 18, "q");
    put(g, 11, 21, "k"); put(g, 11, 23, "k");
  },
  // 6 scarf
  (g) => {
    fill(g, 16, "o"); fill(g, 17, "o");
    for (let x = 5; x <= 18; x++) put(g, x, 18, "o");
    for (let y = 19; y <= 21; y++) for (let x = 13; x <= 16; x++) put(g, x, y, "o");
    for (let x = 13; x <= 16; x++) put(g, x, 22, "k");
    [7, 11, 15].forEach((x) => put(g, x, 17, "y"));
  },
  // 7 life jacket
  (g) => {
    all(g, "o");
    for (let y = 16; y <= 24; y++) { [7, 8, 15, 16].forEach((x) => put(g, x, y, "w")); }
    for (let y = 18; y <= 24; y++) put(g, 11, y, "k");
  },
];

export const AVATAR_COUNTS = [COLORS.length, FACES.length, OUTFITS.length];
export const DEFAULT_AVATAR = "0-0-0";

export function parseAvatar(code) {
  const parts = String(code ?? "").split("-").map((n) => parseInt(n, 10));
  if (parts.length === 1 && !Number.isNaN(parts[0])) return [parts[0] % COLORS.length, 0, 0];
  return AVATAR_COUNTS.map((max, i) => {
    const n = parts[i];
    return Number.isInteger(n) && n >= 0 && n < max ? n : 0;
  });
}

export function randomAvatar() {
  return AVATAR_COUNTS.map((n) => Math.floor(Math.random() * n)).join("-");
}

const stamp = (g, rows) => rows.forEach(([y, s]) => { for (let x = 0; x < W; x++) if (s[x] !== ".") g[y][x] = s[x]; });

function buildGrid(ci, fi, oi) {
  const g = Array.from({ length: H }, () => Array(W).fill("."));
  stamp(g, BODY);
  stamp(g, HEAD);

  // pixel shading on the base only: darker pixels toward the right/bottom edges,
  // checkerboard-dithered one step further in
  const base = g.map((r) => r.slice());
  const at = (x, y) => (base[y] && base[y][x]) || ".";
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (base[y][x] !== "c") continue;
    if (at(x + 1, y) === "k" || at(x, y + 1) === "k") g[y][x] = "d";
    else if ((at(x + 2, y) === "k" || at(x, y + 2) === "k") && (x + y) % 2 === 0) g[y][x] = "d";
    else if (y === 16 && at(x, y - 1) === "k") g[y][x] = "d"; // shadow under the chin
  }

  OUTFITS[oi](g);
  FACES[fi].forEach((row, y) => { for (let x = 0; x < 14; x++) if (row[x] !== ".") put(g, 5 + x, 2 + y, row[x]); });
  return g;
}

// variant "badge": round, with background (lists). "sticker": transparent (picker, mascots)
export function buildAvatarSvg(code, variant = "badge") {
  const [ci, fi, oi] = parseAvatar(code);
  const g = buildGrid(ci, fi, oi);
  const color = { ...PAL, c: COLORS[ci], d: shade(COLORS[ci]) };
  const badge = variant === "badge";

  let rects = "";
  for (let y = 0; y < H; y++) {
    let x = 0;
    while (x < W) {
      const t = g[y][x];
      if (t === ".") { x++; continue; }
      let x2 = x;
      while (x2 + 1 < W && g[y][x2 + 1] === t) x2++;
      rects += `<rect x="${x}" y="${y}" width="${x2 - x + 1}" height="1" fill="${color[t]}"/>`;
      x = x2 + 1;
    }
  }
  const view = badge ? "-1 1 26 26" : "0 0 24 26";
  return (
    `<svg viewBox="${view}" shape-rendering="crispEdges" aria-hidden="true" style="display:block;width:100%;height:100%">` +
    (badge ? `<rect x="-2" y="0" width="30" height="30" fill="${BG}"/>` : "") +
    rects +
    `</svg>`
  );
}
