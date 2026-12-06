import "./Avatar.css";
import { buildAvatarSvg } from "./avatarArt.js";

// Re-exported so existing imports (AvatarPicker, App, ...) keep working.
export { AVATAR_COUNTS, COLORS, DEFAULT_AVATAR, parseAvatar, randomAvatar } from "./avatarArt.js";

// variant="badge"   -> round, with background (player list, scoreboard)
// variant="sticker" -> full character, transparent (picker, mascots)
export default function Avatar({ code, size = 42, className = "", variant = "badge" }) {
  return (
    <span
      className={`avatar avatar--${variant} ${className}`}
      style={{ width: size, height: size }}
      // Safe: markup comes only from the constant art in avatarArt.js; the code is
      // parsed into validated integers first.
      dangerouslySetInnerHTML={{ __html: buildAvatarSvg(code, variant) }}
    />
  );
}
