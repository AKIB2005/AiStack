/**
 * Demo videos for skills, hosted outside this site in the public storage repo
 * (GitHub Pages: github.com/Sandipxg/storage-repo), so they never count toward
 * the site's deployment size. Each skill folder holds:
 *   preview.mp4  720p, silent loop for the card
 *   video.mp4    1080p with sound for the skill page
 *   poster.jpg   still shown before playback
 */
export const MEDIA_BASE = "https://sandipxg.github.io/storage-repo";

/** Skills (by slug) that have a demo video in the storage repo. */
export const SKILLS_WITH_VIDEO = new Set([
  "repo-launch-reel", "particle-milestone-reveal", "apple-launch-film", "brag-launch-video", "cinematic-3d-titles",
  "launch-video-motion", "step-by-step-explainer", "launch-ad-film-studio", "cinematic-openers-promos",
  "ui-motion-launch-reel", "one-line-launch-film", "newsletter-promo", "model-showdown", "code-brand-film",
  "stickman-video-director", "remotion-intros-promos", "cinematic-product-promo", "animation-style-pack",
  "art-style-motion", "channel-style-explainer", "senior-motion-launch-film",
  "make-the-film", "hyperframes-video", "manim-math-animation", "gsap-skills", "lemo-opuscar-film",
  "remotion-skills-video", "music-production-skill", "pixel-art-effects", "3dviz-pro-max",
  "motion-design-principles", "threejs-game-skills",
]);

export function skillMedia(slug: string): { video: string; videoFull: string; poster: string } | undefined {
  if (!SKILLS_WITH_VIDEO.has(slug)) return undefined;
  const dir = `${MEDIA_BASE}/videos/skills/${slug}`;
  return { video: `${dir}/preview.mp4`, videoFull: `${dir}/video.mp4`, poster: `${dir}/poster.jpg` };
}
