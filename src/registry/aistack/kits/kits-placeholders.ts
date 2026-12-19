/* Inline placeholder images, so components never depend on an outside image host. */

const COLORS = ["#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#14b8a6", "#ec4899"];

function hashOf(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Initials on a colored square, as an SVG data URI. */
export function avatarSrc(name: string) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><rect width='96' height='96' fill='${COLORS[hashOf(name) % COLORS.length]}'/><text x='48' y='60' font-family='sans-serif' font-size='36' font-weight='600' fill='white' text-anchor='middle'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/** A soft landscape illustration, as an SVG data URI. */
export function photoSrc(seed: string) {
  const h = hashOf(seed) % 360;
  const h2 = (h + 50) % 360;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 1067' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='hsl(${h},70%,72%)'/><stop offset='1' stop-color='hsl(${h2},60%,88%)'/></linearGradient></defs><rect width='1600' height='1067' fill='url(#s)'/><circle cx='1180' cy='300' r='110' fill='hsl(${h2},90%,92%)'/><path d='M0 760 L360 470 L640 700 L980 380 L1600 820 V1067 H0Z' fill='hsl(${h},35%,38%)'/><path d='M0 900 L420 690 L800 860 L1200 640 L1600 900 V1067 H0Z' fill='hsl(${h},40%,24%)'/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
