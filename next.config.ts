import type { NextConfig } from "next";

/** Sent with every response: security basics plus machine-readable "no AI training" signals. */
const SITE_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Robots-Tag", value: "noai, noimageai" },
  { key: "tdm-reservation", value: "1" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Serve images as-is. The few images on the site are small placeholders, and
  // the optimizer has a monthly quota on the free plan that previews would use up.
  images: { unoptimized: true },
  // Skill extra files are read from disk at request time; ship them with that one route only.
  outputFileTracingIncludes: {
    "/raw/skills/[slug]/[...path]": ["./skill-files/**/*"],
    "/raw/templates/[slug]": ["./template-files/**/*"],
    "/preview/templates/[slug]/[theme]": ["./template-files/**/*"],
  },
  async headers() {
    return [{ source: "/:path*", headers: SITE_HEADERS }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
