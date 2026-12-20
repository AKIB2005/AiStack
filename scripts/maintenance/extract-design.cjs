/**
 * Measures a template's design language from the rendered page (not guesses):
 * colours, fonts, type scale, radii, shadows, spacing, buttons, cards.
 *
 *   node scripts/maintenance/extract-design.cjs <file.html> > tokens.json
 *
 * Prints { measured, cssVars, tokens, tailwind } where cssVars/tokens/tailwind are
 * ready-made export texts and `measured` is the raw data for writing design.md.
 */
const { chromium } = require("playwright");
const { readFileSync } = require("node:fs");

const file = process.argv[2];
if (!file) throw new Error("usage: extract-design.cjs <file.html>");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.route(/^https?:/, (r) => r.abort()); // templates must be self-contained
  await page.setContent(readFileSync(file, "utf8"), { waitUntil: "load" });
  await page.waitForTimeout(600);

  const measured = await page.evaluate(() => {
    const rgbToHex = (c) => {
      const m = c && c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
      if (!m || (m[4] !== undefined && Number(m[4]) < 0.5)) return null;
      return "#" + [m[1], m[2], m[3]].map((n) => Math.round(Number(n)).toString(16).padStart(2, "0")).join("");
    };
    const count = (map, k, w = 1) => k && map.set(k, (map.get(k) || 0) + w);
    const top = (map, n) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ value: k, weight: v }));
    const bg = new Map(), fg = new Map(), border = new Map(), fonts = new Map(), radii = new Map(), shadows = new Map(), gaps = new Map();
    const all = [...document.querySelectorAll("body *")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    for (const el of all) {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const area = Math.min(r.width * r.height, 1280 * 900) / 1000;
      count(bg, rgbToHex(s.backgroundColor), area);
      if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
        count(fg, rgbToHex(s.color), (el.textContent || "").trim().length);
        count(fonts, s.fontFamily.split(",")[0].replace(/["']/g, "").trim(), (el.textContent || "").trim().length);
      }
      if (parseFloat(s.borderTopWidth) > 0) count(border, rgbToHex(s.borderTopColor));
      if (parseFloat(s.borderTopLeftRadius) > 0) count(radii, s.borderTopLeftRadius);
      if (s.boxShadow && s.boxShadow !== "none") count(shadows, s.boxShadow);
      const pt = parseFloat(s.paddingTop);
      if (pt >= 4) count(gaps, `${Math.round(pt)}px`);
    }
    const sample = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const s = getComputedStyle(el);
      return { font: s.fontFamily.split(",")[0].replace(/["']/g, ""), size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, color: rgbToHex(s.color) };
    };
    const btn = [...document.querySelectorAll("a, button")].find((el) => {
      const s = getComputedStyle(el);
      return rgbToHex(s.backgroundColor) && rgbToHex(s.backgroundColor) !== rgbToHex(getComputedStyle(document.body).backgroundColor) && el.getBoundingClientRect().height >= 28;
    });
    const bs = btn && getComputedStyle(btn);
    const sections = [...document.querySelectorAll("header, nav, section, footer, main > div")]
      .filter((el) => el.getBoundingClientRect().height > 80)
      .slice(0, 14)
      .map((el) => ({ tag: el.tagName.toLowerCase(), id: el.id || null, heading: (el.querySelector("h1,h2,h3")?.textContent || "").trim().slice(0, 70), height: Math.round(el.getBoundingClientRect().height) }));
    return {
      title: document.title,
      pageHeight: document.documentElement.scrollHeight,
      bodyBackground: rgbToHex(getComputedStyle(document.body).backgroundColor) || "#ffffff",
      backgrounds: top(bg, 6),
      textColors: top(fg, 6),
      borderColors: top(border, 4),
      fonts: top(fonts, 4),
      type: { h1: sample("h1"), h2: sample("h2"), h3: sample("h3"), body: sample("p"), small: sample("small, .text-sm, figcaption") },
      radii: top(radii, 4),
      shadows: top(shadows, 3),
      spacing: top(gaps, 6),
      button: bs ? { background: rgbToHex(bs.backgroundColor), color: rgbToHex(bs.color), radius: bs.borderTopLeftRadius, padding: bs.padding, height: `${Math.round(btn.getBoundingClientRect().height)}px`, fontWeight: bs.fontWeight, text: btn.textContent.trim().slice(0, 30) } : null,
      sections,
    };
  });
  await browser.close();

  const textHexes = new Set(measured.textColors.map((c) => c.value));
  const surfaces = measured.backgrounds.map((c) => c.value).filter((c) => c !== measured.bodyBackground);
  const accent = measured.button?.background || surfaces.find((c) => !textHexes.has(c)) || "#2563eb";
  const colors = {
    background: measured.bodyBackground,
    surface: surfaces[0] || measured.bodyBackground,
    text: measured.textColors[0]?.value || "#111111",
    muted: measured.textColors[1]?.value || "#6b7280",
    border: measured.borderColors[0]?.value || "#e5e7eb",
    accent,
    onAccent: measured.button?.color || "#ffffff",
  };
  const fontFamilies = { display: measured.type.h1?.font || measured.fonts[0]?.value || "system-ui", body: measured.type.body?.font || measured.fonts[0]?.value || "system-ui" };
  const radius = measured.radii[0]?.value || "8px";
  const shadow = measured.shadows[0]?.value || "none";
  const tokens = {
    color: colors,
    font: { family: fontFamilies, size: { h1: measured.type.h1?.size, h2: measured.type.h2?.size, h3: measured.type.h3?.size, body: measured.type.body?.size }, weight: { heading: measured.type.h1?.weight, body: measured.type.body?.weight } },
    radius: { default: radius, ...(measured.radii[1] ? { lg: measured.radii[1].value } : {}) },
    shadow: { default: shadow },
    spacing: Object.fromEntries(measured.spacing.slice(0, 5).map((s, i) => [["xs", "sm", "md", "lg", "xl"][i], s.value]).sort((a, b) => parseFloat(a[1]) - parseFloat(b[1]))),
    button: measured.button,
  };
  const cssVars = [":root {", ...Object.entries(colors).map(([k, v]) => `  --color-${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}: ${v};`), `  --font-display: "${fontFamilies.display}", system-ui, sans-serif;`, `  --font-body: "${fontFamilies.body}", system-ui, sans-serif;`, `  --radius: ${radius};`, `  --shadow: ${shadow};`, "}"].join("\n");
  const tailwind = `// tailwind.config.js (theme.extend)\nexport default {\n  theme: {\n    extend: {\n      colors: ${JSON.stringify(colors, null, 2).replace(/\n/g, "\n      ")},\n      fontFamily: {\n        display: [${JSON.stringify(fontFamilies.display)}, "system-ui", "sans-serif"],\n        sans: [${JSON.stringify(fontFamilies.body)}, "system-ui", "sans-serif"],\n      },\n      borderRadius: { DEFAULT: "${radius}" },\n      boxShadow: { DEFAULT: ${JSON.stringify(shadow)} },\n    },\n  },\n};`;
  process.stdout.write(JSON.stringify({ measured, cssVars, tokens: JSON.stringify(tokens, null, 2), tailwind }, null, 2));
})();
