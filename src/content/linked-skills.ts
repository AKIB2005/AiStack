import type { SkillResource } from "./types";

/**
 * Motion skills we list but don't host: the page links to the skill's GitHub
 * repo and shows its install command. Nothing is copied to this site, so
 * installs always get the latest version straight from the source.
 *
 * Bar for being listed: a license that allows use (noted in the summary when limited), a real following on GitHub
 * (stars, forks, recent commits) and a focus on demo, launch and intro videos.
 */
interface Linked {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  repo: string;
  /** Skill name inside the repo (the SKILL.md `name`). */
  skill: string;
  /** Folder of the skill in the repo, for the reference link. */
  path?: string;
  /** Replaces the generic install command, for repos that document their own setup. */
  install?: string;
  /** Extra install lines shown before the generic one (e.g. a Claude Code plugin). */
  plugin?: string[];
  featured?: boolean;
}

const LINKED: Linked[] = [
  {
    slug: "brag-launch-video",
    title: "Brag Launch Video",
    summary: "Turns your project or website into a polished, shareable launch video with music, motion and share copy, built straight from your real code and design.",
    tags: ["brag", "launch", "promo", "video", "music"],
    repo: "latent-spaces/brag",
    skill: "brag",
    path: "skills/brag",
    plugin: ["/plugin marketplace add latent-spaces/brag", "/plugin install brag@brag"],
    featured: true,
  },
  {
    slug: "cinematic-product-promo",
    title: "Cinematic Product Promo",
    summary: "Cinematic product videos from your frontend or a web page: real page captures, a library of over a hundred shot recipes, beat sync and sound design.",
    tags: ["promo", "product-video", "remotion", "sound-design"],
    repo: "Vincentwei1021/video-shotcraft",
    skill: "video-shotcraft",
  },
  {
    slug: "launch-ad-film-studio",
    title: "Launch Ad Film Studio",
    summary: "Creates, scores and delivers launch ads, product updates and feature films from a short brief, with motion design, kinetic type and edit review.",
    tags: ["launch", "ad", "film", "remotion"],
    repo: "Leonxlnx/cinetic",
    skill: "cinetic-studio",
    path: "skills/cinetic-studio",
  },
  {
    slug: "cinematic-openers-promos",
    title: "Cinematic Openers & Promos",
    summary: "Browser-built motion graphics that move like real video: promo videos, openers, intros, bumpers and kinetic type in 16:9 or 9:16.",
    tags: ["opener", "intro", "promo", "gsap"],
    repo: "bangtutorial/bang-motion",
    skill: "bang-motion",
  },
  {
    slug: "senior-motion-launch-film",
    title: "Senior-Level Launch Film",
    summary: "Directs launch videos, product promos, feature reveals and brand stings so they read as made by a senior motion designer, not generic AI output.",
    tags: ["launch", "brand", "art-direction", "promo"],
    repo: "Tejashmakwana/motionmaxxing",
    skill: "motionmaxxing",
  },
  {
    slug: "remotion-intros-promos",
    title: "Intros, Promos & Logo Animations",
    summary: "Builds intros, outros, logo animations, reels and launch videos in React video code, with text animation, captions and B-roll compositing.",
    tags: ["intro", "logo", "remotion", "reels"],
    repo: "haidrrrry/claude-remotion-skill",
    skill: "remotion-motion-graphics",
    path: "remotion-motion-graphics",
  },
  {
    slug: "business-commercial-film",
    title: "Business Commercial Film",
    summary: "Plans, builds and quality-checks a 15–40 second commercial for a real business, with an independent critic loop that reviews every cut.",
    tags: ["commercial", "ad", "saas", "review"],
    repo: "echris6/motion-video-kit",
    skill: "business-motion-film",
    path: "business-motion-film",
  },
  {
    slug: "ui-motion-launch-reel",
    title: "UI Motion Launch Reel",
    summary: "Dribbble-level launch films from code: a cursor driving morphing UI, springs, real data, beat-synced music and a logo slam at the end.",
    tags: ["launch", "ui-motion", "dribbble", "reel"],
    repo: "AbubakrChan/product-launch-motion",
    skill: "product-launch-motion",
  },
  {
    slug: "one-line-launch-film",
    title: "One-Line Launch Film",
    summary: "Turns one line into a finished launch or product video, working like a full studio team from script and voice to music, edit and review.",
    tags: ["launch", "explainer", "voiceover", "film"],
    repo: "talsiach/take-one",
    skill: "take-one",
  },
  {
    slug: "topic-to-explainer-video",
    title: "Topic to Explainer Video",
    summary: "Give it a topic and get a narrated explainer video: script, voiceover, subtitles, chapters and code-built animation. Free for non-commercial use; commercial use needs the author's permission.",
    tags: ["explainer", "narration", "subtitles", "remotion"],
    repo: "Vincentwei1021/anything2explainer",
    skill: "anything2explainer",
    install: [
      "git clone https://github.com/Vincentwei1021/anything2explainer.git",
      "mkdir -p ~/.claude/skills",
      'ln -s "$PWD/anything2explainer" ~/.claude/skills/anything2explainer',
    ].join("\n"),
  },
  {
    slug: "ai-video-editing-kit",
    title: "AI Video Editing Kit",
    summary: "A complete editing workspace for your agent: cut silences and mistakes, edit reels and Shorts, and build motion graphics and showreels from your footage.",
    tags: ["editing", "shorts", "reels", "motion-graphics"],
    repo: "nateherkai/herk-edit-kit",
    skill: "edit-video",
    install: ["git clone https://github.com/nateherkai/herk-edit-kit.git", "cd herk-edit-kit", "npm ci", "npm run setup", "# then open your agent inside this folder"].join("\n"),
  },
  {
    slug: "launch-video-motion",
    title: "Product Launch Video",
    summary: "Plans and builds a launch-grade product announcement video with a hook, feature beats and an end card.",
    tags: ["video", "launch", "motion", "marketing"],
    repo: "charlie947/motion-graphics-skills",
    skill: "launch-video",
    path: "skills/launch-video",
  },
  {
    slug: "apple-launch-film",
    title: "Premium Launch Film",
    summary: "Minimal, premium product-launch film style: big type, black canvas, slow reveals.",
    tags: ["launch", "cinematic", "video"],
    repo: "charlie947/motion-graphics-skills",
    skill: "apple-launch-film",
    path: "skills/apple-launch-film",
  },
  {
    slug: "cinematic-3d-titles",
    title: "Cinematic 3D Title Sequence",
    summary: "An 8-15 second 3D title sequence where a camera moves through a lit scene and lands on your brand title.",
    tags: ["3d", "titles", "video", "cinematic"],
    repo: "charlie947/motion-graphics-skills",
    skill: "title-sequence-3d",
    path: "skills/title-sequence-3d",
  },
  {
    slug: "particle-milestone-reveal",
    title: "Particle Milestone Reveal",
    summary: "A looping milestone clip where thousands of drifting particles pull together into your real number, then scatter again.",
    tags: ["particles", "milestone", "video", "social"],
    repo: "charlie947/motion-graphics-skills",
    skill: "milestone-reveal",
    path: "skills/milestone-reveal",
  },
  {
    slug: "newsletter-promo",
    title: "Newsletter Promo Video",
    summary: "Create a short animated promo for a newsletter issue with headline beats and subscribe CTA.",
    tags: ["newsletter", "promo", "video"],
    repo: "charlie947/motion-graphics-skills",
    skill: "newsletter-promo",
    path: "skills/newsletter-promo",
  },
  {
    slug: "model-showdown",
    title: "Model Showdown Video",
    summary: "Animate a head-to-head comparison of AI models with racing progress bars and scorecards.",
    tags: ["comparison", "ai", "video"],
    repo: "charlie947/motion-graphics-skills",
    skill: "model-showdown",
    path: "skills/model-showdown",
  },
  {
    slug: "repo-launch-reel",
    title: "Repo Launch Reel",
    summary: "Turn a code repository into a short launch video with a repo card and animated stats.",
    tags: ["motion", "launch", "github", "video"],
    repo: "iart-ai/motion-skills",
    skill: "repo-launch-video",
    path: "skills/repo-launch-video",
  },
  {
    slug: "step-by-step-explainer",
    title: "Step-by-Step Explainer Video",
    summary: "Plan and animate a clear step-by-step explainer video that walks viewers through a product flow.",
    tags: ["motion", "explainer", "storyboard", "video"],
    repo: "iart-ai/motion-skills",
    skill: "explainer-video",
    path: "skills/explainer-video",
  },
  {
    slug: "presenter-b-roll-cut",
    title: "Presenter + B-Roll Cut",
    summary: "Cut between a talking-head presenter and product b-roll cutaways with lower thirds.",
    tags: ["motion", "talking-head", "b-roll", "editing"],
    repo: "iart-ai/motion-skills",
    skill: "talking-head-b-roll",
    path: "skills/talking-head-b-roll",
  },
  {
    slug: "code-brand-film",
    title: "Code-Built Brand Film",
    summary: "Produce a short brand film entirely as code: one HTML page with a paused animation timeline rendered frame by frame, plus a music score made in Python.",
    tags: ["brand-film", "gsap", "html-to-video", "promo"],
    repo: "nutllwhy/code-brand-film",
    skill: "code-brand-film",
  },
];

export const LINKED_SKILLS: SkillResource[] = LINKED.map((x) => {
  const url = `https://github.com/${x.repo}${x.path ? `/tree/HEAD/${x.path}` : ""}`;
  const generic = `npx skills add https://github.com/${x.repo} --skill ${x.skill}`;
  return {
    kind: "skills",
    source: "community",
    author: "Community",
    slug: x.slug,
    title: x.title,
    summary: x.summary,
    category: "motion",
    tags: x.tags,
    featured: x.featured,
    added: "2026-12-21",
    url,
    repoUrl: url,
    install: x.install ?? (x.plugin ? `# Claude Code\n${x.plugin.join("\n")}\n\n# Any other agent\n${generic}` : generic),
  };
});
