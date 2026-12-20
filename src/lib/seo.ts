import { SITE } from "./utils";

/** Canonical public URL for a path (search engines and share links use this). */
export const absolute = (path: string) => new URL(path, SITE.url).toString();

/** Signals that ask AI crawlers and dataset builders not to use the content (TDMRep + noai). */
export const NO_AI_ROBOTS = "noai, noimageai";

export const ORGANIZATION = {
  "@type": "Organization",
  name: "AiStack",
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
};

/** Serialise JSON-LD safely for a <script> tag. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
