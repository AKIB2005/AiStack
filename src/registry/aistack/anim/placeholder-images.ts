/**
 * Self-contained placeholder art for the components in this pack: small SVG
 * scenes and initials portraits as data URIs, so nothing loads from a CDN.
 * Swap them for your own images in real use.
 */

const PALETTES: [string, string, string, string, string][] = [
  // sky top, sky bottom, sun, far hills, near hills
  ["#1e3a8a", "#f472b6", "#fde68a", "#7c3aed", "#312e81"],
  ["#0ea5e9", "#bae6fd", "#fef3c7", "#22c55e", "#15803d"],
  ["#f97316", "#fde68a", "#fff7ed", "#b45309", "#78350f"],
  ["#0f172a", "#334155", "#e2e8f0", "#1e293b", "#020617"],
  ["#14b8a6", "#ccfbf1", "#ffffff", "#0f766e", "#134e4a"],
  ["#be185d", "#fbcfe8", "#fff1f2", "#9d174d", "#500724"],
  ["#4338ca", "#a5b4fc", "#eef2ff", "#3730a3", "#1e1b4b"],
  ["#65a30d", "#ecfccb", "#fefce8", "#4d7c0f", "#1a2e05"],
];

const svg = (body: string, w: number, h: number) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`,
  )}`;

/** A simple landscape: gradient sky, a sun and two rows of hills. */
export function scene(index = 0, w = 800, h = 600): string {
  const [top, bottom, sun, far, near] = PALETTES[((index % PALETTES.length) + PALETTES.length) % PALETTES.length];
  const sx = w * (0.25 + ((index * 0.17) % 0.5));
  return svg(
    `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` +
      `<rect width="${w}" height="${h}" fill="url(#s)"/>` +
      `<circle cx="${sx}" cy="${h * 0.42}" r="${Math.min(w, h) * 0.12}" fill="${sun}" opacity="0.9"/>` +
      `<path d="M0 ${h * 0.66} Q ${w * 0.25} ${h * 0.5} ${w * 0.5} ${h * 0.64} T ${w} ${h * 0.6} V ${h} H 0 Z" fill="${far}"/>` +
      `<path d="M0 ${h * 0.8} Q ${w * 0.3} ${h * 0.68} ${w * 0.6} ${h * 0.8} T ${w} ${h * 0.76} V ${h} H 0 Z" fill="${near}"/>`,
    w,
    h,
  );
}

/** A round-friendly portrait: soft gradient with initials. */
export function portrait(name: string, index = 0, size = 160): string {
  const [a, b] = PALETTES[((index % PALETTES.length) + PALETTES.length) % PALETTES.length];
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
  return svg(
    `<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` +
      `<rect width="${size}" height="${size}" fill="url(#p)"/>` +
      `<text x="50%" y="50%" dy="0.35em" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${size * 0.38}" font-weight="600" fill="#ffffff">${initials}</text>`,
    size,
    size,
  );
}

/** Eight ready-made scenes. */
export const SCENES: string[] = PALETTES.map((_, i) => scene(i));
