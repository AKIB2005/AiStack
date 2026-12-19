"use client";

import { useEffect, useState, type ReactNode } from "react";

import { TreeView, type TreeNode } from "./aistack/tree-view";
import { LogoMarquee, type MarqueeLogo } from "./aistack/logo-marquee";
import { TestimonialWall, type Testimonial } from "./aistack/testimonial-wall";
import { AgentTeam } from "./aistack/agent-team";
import { CoverFlow, type CoverFlowItem } from "./aistack/cover-flow";
import { RegionDach } from "./aistack/region-dach";
import { EmptyCalendar } from "./aistack/empty-calendar";
import { EnrichmentOrbit } from "./aistack/enrichment-orbit";
import { FrostCloud } from "./aistack/frost-cloud";
import { GhostedChat } from "./aistack/ghosted-chat";
import { GlowCloud } from "./aistack/glow-cloud";
import { IntegrationBeam } from "./aistack/integration-beam";
import { IntegrationGrid } from "./aistack/integration-grid";
import { LayerStack } from "./aistack/layer-stack";
import { LeadSourcing } from "./aistack/lead-sourcing";
import { LogoCluster } from "./aistack/logo-cluster";
import { ModelOrbit } from "./aistack/model-orbit";
import { ModelWheel } from "./aistack/model-wheel";
import { SideFolder } from "./aistack/side-folder";
import { TabOverload } from "./aistack/tab-overload";
import { TeamInvite } from "./aistack/team-invite";
import { GridBackground } from "./aistack/grid-background";
import { NumberTicker } from "./aistack/number-ticker";
import { Skeleton as ShimmerSkeleton, ShimmerText } from "./aistack/shimmer-loader";
import { TextReveal } from "./aistack/text-reveal";

/* ---------- shared helpers ---------- */

/** A square portrait made of initials on a soft colour, as a data: URI (no external images). */
function initialsAvatar(initials: string, bg: string, fg = "#ffffff"): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" fill="${bg}"/><text x="48" y="50" dominant-baseline="middle" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="36" font-weight="600" fill="${fg}">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function Card({ maxWidth, title, text, children }: { maxWidth: number; title?: string; text?: string; children: ReactNode }) {
  return (
    <article style={{ width: "100%", maxWidth, margin: "0 auto" }}>
      {children}
      {title ? <h3 style={{ marginTop: 12, fontSize: 15, fontWeight: 600, lineHeight: "20px" }}>{title}</h3> : null}
      {text ? <p style={{ marginTop: 4, fontSize: 13, lineHeight: "18px", opacity: 0.6 }}>{text}</p> : null}
    </article>
  );
}

/* ---------- tree-view ---------- */

const iconProps = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.3, "aria-hidden": true } as const;

const FolderIcon = () => (
  <svg {...iconProps}>
    <path d="M1.5 4.5a1 1 0 0 1 1-1h3.2l1.5 1.5h6.3a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" />
  </svg>
);
const FolderOpenIcon = () => (
  <svg {...iconProps}>
    <path d="M1.5 12.5v-8a1 1 0 0 1 1-1h3.2l1.5 1.5h5.3a1 1 0 0 1 1 1v1" />
    <path d="M1.5 12.5l1.8-5a1 1 0 0 1 .9-.6h10.3l-2 5.6H1.5z" />
  </svg>
);
const FileIcon = () => (
  <svg {...iconProps}>
    <path d="M4 1.5h5l3.5 3.5v9a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5z" />
    <path d="M9 1.5V5h3.5" />
  </svg>
);
const CodeIcon = () => (
  <svg {...iconProps}>
    <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />
  </svg>
);

const files: TreeNode[] = [
  {
    id: "prompts",
    label: "prompts",
    icon: <FolderIcon />,
    openIcon: <FolderOpenIcon />,
    meta: "3",
    children: [
      { id: "prompts/system", label: "system.md", icon: <FileIcon />, meta: "4 KB" },
      { id: "prompts/tools", label: "tools.md", icon: <FileIcon />, meta: "2 KB" },
      { id: "prompts/examples", label: "few-shot-examples.md", icon: <FileIcon />, meta: "11 KB" },
    ],
  },
  {
    id: "evals",
    label: "evals",
    icon: <FolderIcon />,
    openIcon: <FolderOpenIcon />,
    children: [
      { id: "evals/support", label: "support-tickets.jsonl", icon: <FileIcon />, meta: "1.2 MB" },
      { id: "evals/refunds", label: "refund-policy.jsonl", icon: <FileIcon />, meta: "380 KB" },
    ],
  },
  { id: "runs", label: "runs", icon: <FolderIcon />, openIcon: <FolderOpenIcon />, children: [] },
  { id: "agent", label: "agent.yaml", icon: <CodeIcon />, meta: "2 KB" },
  { id: "readme", label: "README.md", icon: <FileIcon />, meta: "6 KB" },
];

/* ---------- logo-marquee (fictional companies, simple geometric marks) ---------- */

const markProps = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;

const marqueeLogos: MarqueeLogo[] = [
  { name: "Northwind", color: "#2563EB", svg: <svg {...markProps}><path d="M12 2 22 20H2z" /></svg> },
  { name: "Lumen", color: "#F59E0B", svg: <svg {...markProps}><circle cx="12" cy="12" r="10" /></svg> },
  { name: "Fieldnote", color: "#10B981", svg: <svg {...markProps}><rect x="3" y="3" width="18" height="18" rx="5" /></svg> },
  { name: "Ledgerline", svg: <svg {...markProps}><path d="M3 4h4v16H3zM10 4h4v16h-4zM17 4h4v16h-4z" /></svg> },
  { name: "Orbital", color: "#8B5CF6", svg: <svg {...markProps}><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fillRule="evenodd" /></svg> },
  { name: "Quarry", color: "#EF4444", svg: <svg {...markProps}><path d="M12 2 21 7v10l-9 5-9-5V7z" /></svg> },
  { name: "Halcyon", color: "#0EA5E9", svg: <svg {...markProps}><path d="M2 14c3-6 7-6 10 0s7 6 10 0v6H2z" /></svg> },
  { name: "Brightpath", svg: <svg {...markProps}><path d="M4 20 12 4l8 16h-4l-4-8-4 8z" /></svg> },
];

/* ---------- testimonial-wall ---------- */

const testimonials: Testimonial[] = [
  { quote: "We replaced three half-finished internal kits with it in a sprint.", name: "Lena Hartmann", role: "Design Lead", company: "Fieldnote", rating: 5 },
  { quote: "The motion is the part nobody notices – which is exactly the point.", name: "Jonas Weber", role: "Staff Engineer", company: "Ledgerline", verified: true },
  { quote: "Our landing page went from a week of polish to an afternoon. Copy, paste, adjust the tokens, ship.", name: "Priya Nair", role: "Founder", company: "Quarry", rating: 5 },
  { quote: "Finally components that respect reduced motion out of the box.", name: "Marco Rossi", role: "Accessibility Lead", company: "Halcyon", verified: true },
  { quote: "Every piece is self-contained, so code review is painless.", name: "Sofia Lind", role: "Frontend Engineer", company: "Northwind" },
  { quote: "The illustrations carry our feature cards. Customers keep asking who drew them.", name: "Daniel Okafor", role: "Product Designer", company: "Lumen", rating: 5 },
  { quote: "Dark mode just worked. I didn't have to touch a single colour.", name: "Hana Sato", role: "Engineering Manager", company: "Orbital", verified: true },
  { quote: "Small, sharp and fast. It feels like a library built by people who ship.", name: "Tomás Herrera", role: "CTO", company: "Brightpath", rating: 4 },
  { quote: "We went from mockup to production in two days.", name: "Amara Diallo", role: "Growth Lead", company: "Fieldnote" },
];

/* ---------- cover-flow (covers drawn with gradients, no images) ---------- */

function GradientCover({ from, to, title }: { from: string; to: string; title: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `linear-gradient(135deg, ${from}, ${to})`,
        display: "flex",
        alignItems: "flex-end",
        padding: 16,
        color: "#fff",
        fontWeight: 600,
        fontSize: 18,
        lineHeight: "22px",
        letterSpacing: "-0.2px",
      }}
    >
      {title}
    </div>
  );
}

const covers: CoverFlowItem[] = [
  { id: 1, title: "Low Tide", subtitle: "Mara Lind", cover: <GradientCover from="#0EA5E9" to="#1E3A8A" title="Low Tide" /> },
  { id: 2, title: "Night Drive", subtitle: "Okto", cover: <GradientCover from="#7C3AED" to="#111827" title="Night Drive" /> },
  { id: 3, title: "Paper Moon", subtitle: "Ilse & June", cover: <GradientCover from="#F59E0B" to="#DC2626" title="Paper Moon" /> },
  { id: 4, title: "Greenhouse", subtitle: "The Fernways", cover: <GradientCover from="#34D399" to="#065F46" title="Greenhouse" /> },
  { id: 5, title: "Static Bloom", subtitle: "Ana Ruiz", cover: <GradientCover from="#F472B6" to="#6D28D9" title="Static Bloom" /> },
];

/* ---------- number-ticker ---------- */

function NumberTickerDemo() {
  const [value, setValue] = useState(128_450);
  useEffect(() => {
    const id = window.setInterval(() => {
      setValue((v) => v + Math.round(250 + Math.random() * 2400));
    }, 2200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div style={{ display: "grid", placeItems: "center", gap: 8, minHeight: 220, textAlign: "center" }}>
      <p style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px", opacity: 0.5 }}>Revenue this month</p>
      <p style={{ fontSize: 44, fontWeight: 600, lineHeight: "48px", letterSpacing: "-1px" }}>
        <NumberTicker value={value} locale="en-US" format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
      </p>
      <button
        type="button"
        onClick={() => setValue((v) => Math.max(0, v - 5_000))}
        style={{ marginTop: 8, fontSize: 12, padding: "6px 12px", borderRadius: 8, border: "1px solid rgba(127,127,127,0.3)" }}
      >
        Issue a $5,000 refund
      </button>
    </div>
  );
}

/* ---------- shimmer-loader ---------- */

function ShimmerDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto", display: "grid", gap: 20 }}>
      {[0, 1].map((i) => (
        <div key={i} aria-busy="true" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ShimmerSkeleton circle width={40} />
          <div style={{ display: "grid", gap: 8, flex: 1 }}>
            <ShimmerSkeleton width="45%" height={10} />
            <ShimmerSkeleton width="80%" height={8} />
          </div>
        </div>
      ))}
      <ShimmerSkeleton height={120} radius={12} />
      <div style={{ fontSize: 14 }}>
        <ShimmerText>Generating summary…</ShimmerText>
      </div>
    </div>
  );
}

/* ---------- demos ---------- */

export const DEMOS_3: Record<string, () => React.ReactNode> = {
  "tree-view": () => (
    <div style={{ width: "100%", maxWidth: 320, margin: "0 auto" }}>
      <TreeView aria-label="Agent workspace" items={files} defaultExpanded={["prompts", "evals"]} defaultSelected="prompts/system" />
    </div>
  ),

  "logo-marquee": () => (
    <section style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <p style={{ marginBottom: 24, textAlign: "center", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px", opacity: 0.45 }}>
        Trusted by teams at
      </p>
      <LogoMarquee logos={marqueeLogos} rows={2} speed={36} labels="beside" />
    </section>
  ),

  "testimonial-wall": () => (
    <div style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <TestimonialWall items={testimonials} columns={2} speed={24} className="[--ui-twc-height:360px]" />
    </div>
  ),

  "agent-team": () => (
    <Card maxWidth={520}>
      <AgentTeam
        prompt="Build a team to work my inbound pipeline"
        members={[
          { role: "Lead Researcher", avatar: initialsAvatar("LH", "#6366F1"), tools: ["linkedin", "hubspot"] },
          { role: "Inbound Qualifier", avatar: initialsAvatar("TB", "#0EA5E9"), tools: ["hubspot", "slack"] },
          { role: "Outbound SDR", avatar: initialsAvatar("NK", "#F97316"), tools: ["gmail", "salesforce"] },
        ]}
      />
    </Card>
  ),

  "cover-flow": () => (
    <div style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <CoverFlow aria-label="New releases" items={covers} itemWidth={170} itemHeight={170} />
    </div>
  ),

  "region-dach": () => (
    <Card maxWidth={400}>
      <RegionDach />
    </Card>
  ),

  "empty-calendar": () => (
    <Card maxWidth={400} title="No time to meet" text="Your calendar is full of gaps nobody books.">
      <EmptyCalendar />
    </Card>
  ),

  "enrichment-orbit": () => (
    <Card maxWidth={400} title="Enrich every record" text="Company, role and contact data, filled in as leads arrive.">
      <EnrichmentOrbit />
    </Card>
  ),

  "frost-cloud": () => (
    <Card maxWidth={300} title="Meet your assistant">
      <FrostCloud />
    </Card>
  ),

  "ghosted-chat": () => (
    <Card maxWidth={400} title="Left on read" text="Follow-ups that never get an answer.">
      <GhostedChat />
    </Card>
  ),

  "glow-cloud": () => (
    <Card maxWidth={300} title="Meet your assistant">
      <GlowCloud />
    </Card>
  ),

  "integration-beam": () => (
    <section style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <IntegrationBeam />
    </section>
  ),

  "integration-grid": () => (
    <Card maxWidth={560} title="Plays well with your stack" text="Connect the tools your team already relies on.">
      <IntegrationGrid columns={7} />
    </Card>
  ),

  "layer-stack": () => (
    <section style={{ width: "100%", maxWidth: 520, margin: "0 auto" }}>
      <LayerStack />
    </section>
  ),

  "lead-sourcing": () => (
    <Card maxWidth={400} title="Source leads on autopilot" text="Your agents search, qualify and draft the first email.">
      <LeadSourcing />
    </Card>
  ),

  "logo-cluster": () => (
    <Card maxWidth={300} title="Connects with everything">
      <LogoCluster />
    </Card>
  ),

  "model-orbit": () => (
    <section style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <ModelOrbit />
    </section>
  ),

  "model-wheel": () => (
    <Card maxWidth={340} title="Every model, one workspace" text="Switch models per task without switching tools.">
      <ModelWheel />
    </Card>
  ),

  "side-folder": () => (
    <Card maxWidth={400} title="All your docs in one place" text="Specs, contracts and notes your agents can read.">
      <SideFolder />
    </Card>
  ),

  "tab-overload": () => (
    <Card maxWidth={400} title="Too many tabs" text="Research scattered across a dozen windows.">
      <TabOverload />
    </Card>
  ),

  "team-invite": () => (
    <Card maxWidth={400} title="Invite your team" text="Bring everyone into the same workspace in seconds.">
      <TeamInvite
        avatars={[
          { src: initialsAvatar("MA", "#6366F1"), name: "Maya" },
          { src: initialsAvatar("FI", "#14B8A6"), name: "Finn" },
          { src: initialsAvatar("LE", "#F43F5E"), name: "Lea" },
        ]}
      />
    </Card>
  ),

  "grid-background": () => (
    <div style={{ width: "100%", maxWidth: 560, height: 340, margin: "0 auto", borderRadius: 16, overflow: "hidden" }}>
      <GridBackground size={40} direction="diagonal">
        <section style={{ display: "grid", placeItems: "center", alignContent: "center", gap: 8, height: 340, textAlign: "center", padding: 24 }}>
          <p style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px", opacity: 0.5 }}>AiStack</p>
          <h1 style={{ fontSize: 32, fontWeight: 600, lineHeight: "38px", letterSpacing: "-0.6px" }}>Build on a steady grid</h1>
          <p style={{ fontSize: 14, opacity: 0.6 }}>A quiet, drifting backdrop for your hero section.</p>
        </section>
      </GridBackground>
    </div>
  ),

  "number-ticker": () => <NumberTickerDemo />,

  "shimmer-loader": () => <ShimmerDemo />,

  "text-reveal": () => (
    <div style={{ width: "100%", maxWidth: 480, margin: "0 auto", display: "grid", gap: 12, textAlign: "center" }}>
      <TextReveal as="h2" text="Ship agents your customers trust" className="text-3xl font-semibold tracking-tight" />
      <TextReveal text="Prompts, evals and traces in one workspace, so every release is a little better than the last." delay={400} stagger={25} className="text-sm opacity-60" />
    </div>
  ),
};
