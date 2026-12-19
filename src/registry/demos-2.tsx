"use client";

import { useEffect, useState, type ReactNode } from "react";
import { OtpInput, type OtpStatus } from "./aistack/otp-input";
import { Pagination } from "./aistack/pagination";
import { Popover } from "./aistack/popover";
import { ProfileMenu, SettingsIcon, DocsIcon, AppsIcon, LogoutIcon } from "./aistack/profile-menu";
import { ProgressTracker } from "./aistack/progress-tracker";
import { Rating } from "./aistack/rating";
import { ReactionBar } from "./aistack/reaction-bar";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./aistack/resizable";
import { ScrollArea } from "./aistack/scroll-area";
import { SegmentedControl } from "./aistack/segmented-control";
import { Select } from "./aistack/select";
import { Separator } from "./aistack/separator";
import { Loading, Skeleton } from "./aistack/skeleton";
import { SmartRecommendation, type Recommendation } from "./aistack/smart-recommendation";
import { Spinner } from "./aistack/spinner";
import { Switch } from "./aistack/switch";
import { TagInput } from "./aistack/tag-input";
import { TextArea } from "./aistack/text-area";
import { TextField } from "./aistack/text-field";
import { ThinkingLoader } from "./aistack/thinking-loader";
import { TimePicker } from "./aistack/time-picker";
import { Kbd as KbdTips, TipsPanel, type Tip } from "./aistack/tips-panel";
import { ToggleGroup } from "./aistack/toggle-group";
import { ToolCallCard } from "./aistack/tool-call-card";
import { Tooltip } from "./aistack/tooltip";

/* ---------- small helpers ---------- */

const Caption = ({ children }: { children: ReactNode }) => (
  <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{children}</div>
);

const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const ICONS = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35",
  copy: "M8 8h12v12H8zM4 16V4h12",
  play: "M7 4v16l13-8z",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  bold: "M7 5h6a3.5 3.5 0 0 1 0 7H7zm0 7h7a3.5 3.5 0 0 1 0 7H7z",
  italic: "M10 5h8M6 19h8M14 5l-4 14",
  code: "m8 8-4 4 4 4m8-8 4 4-4 4",
  list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z",
  file: "M14 3H6v18h12V7zm0 0v4h4",
  key: "M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM12 12v9m0-4h3m-3 2h2",
  git: "M6 3v12m0 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 0c0 5-6 4-12 6",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zm4 4h4",
};

/* ---------- otp-input ---------- */

function OtpDemo() {
  const [status, setStatus] = useState<OtpStatus>("idle");
  return (
    <div className="flex flex-col items-center gap-3">
      <Caption>Enter the code we sent · try 123456</Caption>
      <OtpInput
        length={6}
        separator
        align="center"
        label="Verification code"
        status={status}
        errorMessage="That code didn't match. Try again."
        clearOnError
        successLabel="Verified"
        resendIn={30}
        onResend={() => setStatus("idle")}
        onChange={() => status === "error" && setStatus("idle")}
        onComplete={(code) => {
          setStatus("verifying");
          setTimeout(() => setStatus(code === "123456" ? "success" : "error"), 900);
        }}
      />
    </div>
  );
}

/* ---------- pagination ---------- */

function PaginationDemo() {
  const [page, setPage] = useState(3);
  const [size, setSize] = useState(20);
  const [small, setSmall] = useState(1);
  return (
    <div className="flex w-full max-w-[540px] flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Caption>Run history</Caption>
        <Pagination page={page} onPageChange={setPage} total={1284} pageSize={size} pageSizes={[10, 20, 50]} onPageSizeChange={setSize} />
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Compact</Caption>
        <Pagination page={small} onPageChange={setSmall} total={42} pageSize={10} compact />
      </div>
    </div>
  );
}

/* ---------- popover ---------- */

function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <span style={{ display: "inline-flex" }}>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-fg/5"
        >
          Invite to workspace
        </button>
        <Popover open={open} onClose={() => setOpen(false)} align="center" width={300} title="Invite a teammate" description="They get an email with a link to join the workspace.">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              setSent(email);
              setEmail("");
              setOpen(false);
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-2 py-1 text-sm outline-none"
            />
            <button type="submit" className="rounded-md bg-fg px-3 py-1 text-sm font-medium text-bg">
              Send
            </button>
          </form>
        </Popover>
      </span>
      <div className="h-4 text-xs text-muted-foreground">{sent ? `Invite sent to ${sent}` : "Click the button to open the popover"}</div>
    </div>
  );
}

/* ---------- profile-menu ---------- */

const profileDemo = () => (
  <ProfileMenu
    name="Maya Chen"
    email="maya@aistack.dev"
    items={[
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
      { id: "integrations", label: "Integrations", icon: <AppsIcon />, badge: "New" },
      { id: "docs", label: "Documentation", icon: <DocsIcon /> },
      { id: "logout", label: "Log out", icon: <LogoutIcon /> },
    ]}
    setup={{ done: 3, total: 5, next: "Add your first API key" }}
  />
);

/* ---------- progress-tracker ---------- */

const progressDemo = () => (
  <ProgressTracker
    title="Set up your agent"
    autoPlay
    interval={1400}
    steps={[
      { id: "repo", label: "Connect a repository", done: true, icon: <Icon d={ICONS.git} /> },
      { id: "key", label: "Add a model API key", icon: <Icon d={ICONS.key} /> },
      { id: "kb", label: "Index your docs", icon: <Icon d={ICONS.db} /> },
      { id: "alerts", label: "Turn on run alerts", icon: <Icon d={ICONS.bell} /> },
    ]}
  />
);

/* ---------- rating ---------- */

function RatingDemo() {
  const [stars, setStars] = useState<number | null>(4);
  const [thumb, setThumb] = useState<"up" | "down" | null>(null);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Caption>Rate this answer</Caption>
        <div className="flex items-center gap-3">
          <Rating value={stars} onValueChange={setStars} size="lg" aria-label="Answer quality" />
          <span className="text-sm text-muted-foreground">{stars ? `${stars} / 5` : "Not rated"}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Was this response helpful?</Caption>
        <div className="flex items-center gap-3">
          <Rating variant="thumbs" value={thumb} onValueChange={setThumb} />
          <span className="text-sm text-muted-foreground">{thumb === "up" ? "Thanks for the feedback" : thumb === "down" ? "We'll use this to improve" : ""}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Read-only · sizes</Caption>
        <div className="flex items-center gap-4">
          <Rating readOnly value={4.5} size="sm" />
          <Rating readOnly value={3.5} size="md" />
          <span className="text-xs text-muted-foreground">4.5 avg · 312 reviews</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- reaction-bar ---------- */

const reactionDemo = () => (
  <div className="w-full max-w-[460px] rounded-xl border border-border p-4">
    <div className="mb-1 flex items-center gap-2">
      <span className="grid size-7 place-items-center rounded-full bg-fg text-[11px] font-semibold text-bg">RK</span>
      <div className="text-sm font-medium">Riya Kapoor</div>
      <div className="text-xs text-muted-foreground">· 2h</div>
    </div>
    <p className="mb-3 text-sm">Shipped streaming tool calls in our agent runner today. Latency on the first token dropped from 1.8s to 420ms.</p>
    <ReactionBar
      reactions={{
        like: { count: 128, active: true },
        comment: { count: 14 },
        repost: { count: 9 },
        share: { count: 3 },
      }}
    />
  </div>
);

/* ---------- resizable ---------- */

const Pane = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="flex h-full flex-col gap-1 overflow-hidden p-3 text-xs">
    <div className="font-medium text-fg">{title}</div>
    <div className="text-muted-foreground">{children}</div>
  </div>
);

const resizableDemo = () => (
  <div className="h-[300px] w-full max-w-[540px] overflow-hidden rounded-xl border border-border">
    <ResizablePanelGroup direction="horizontal">
      <ResizablePanel defaultSize={32} minSize={20} maxSize={50} collapsible>
        <Pane title="Runs">
          <div className="flex flex-col gap-1.5 pt-1">
            <span>#482 summarize-tickets</span>
            <span>#481 triage-inbox</span>
            <span>#480 nightly-evals</span>
          </div>
        </Pane>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize the runs list" />
      <ResizablePanel defaultSize={68} minSize={40}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={62}>
            <Pane title="Output">Summarized 214 tickets into 12 themes. Top theme: billing confusion (31%).</Pane>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize the log" />
          <ResizablePanel defaultSize={38} minSize={15} collapsible>
            <Pane title="Log">
              <code className="font-mono">12:04:11 tool fetch_tickets ok 340ms</code>
            </Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
);

/* ---------- scroll-area ---------- */

const LOGS = [
  "boot     agent runtime v2.4.1",
  "load     tools: search_docs, run_sql, send_email",
  "plan     3 steps generated",
  "call     search_docs(query=\"refund policy\")",
  "result   4 passages · 812 tokens",
  "call     run_sql(\"select count(*) from orders\")",
  "result   18,422 rows",
  "think    comparing refund windows",
  "call     send_email(to=\"ops@\")",
  "result   queued",
  "done     2.9s · 3 tool calls · 4,120 tokens",
  "eval     answer graded 0.92",
  "store    trace saved",
];

const MODELS = ["fast-mini", "reasoning-pro", "vision-large", "embed-v3", "code-xl", "audio-rt", "rerank-2", "guard-1"];

const scrollDemo = () => (
  <div className="flex w-full max-w-[520px] flex-col gap-4">
    <div className="flex flex-col gap-2">
      <Caption>Run log · vertical with fades</Caption>
      <ScrollArea maxHeight={170} fade type="always" className="rounded-lg border border-border">
        <div className="flex flex-col gap-1 p-3 font-mono text-xs">
          {LOGS.map((l) => (
            <div key={l} className="whitespace-pre">{l}</div>
          ))}
        </div>
      </ScrollArea>
    </div>
    <div className="flex flex-col gap-2">
      <Caption>Models · horizontal</Caption>
      <ScrollArea orientation="horizontal" fade className="rounded-lg border border-border">
        <div className="flex w-max gap-2 p-3">
          {MODELS.map((m) => (
            <span key={m} className="rounded-md border border-border px-3 py-1.5 font-mono text-xs">{m}</span>
          ))}
        </div>
      </ScrollArea>
    </div>
  </div>
);

/* ---------- segmented-control ---------- */

function SegmentedDemo() {
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");
  return (
    <div className="flex w-full max-w-[480px] flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Caption>Tray</Caption>
        <SegmentedControl
          aria-label="Billing period"
          variant="tray"
          value={period}
          onChange={setPeriod}
          options={[
            { value: "monthly", label: "Monthly" },
            { value: "yearly", label: "Yearly", badge: "Save 20%" },
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Buttons · icons</Caption>
        <SegmentedControl
          aria-label="View"
          variant="buttons"
          size="sm"
          defaultValue="list"
          options={[
            { value: "list", label: "List", icon: <Icon d={ICONS.list} size={14} /> },
            { value: "grid", label: "Grid", icon: <Icon d={ICONS.grid} size={14} /> },
            { value: "code", label: "Code", icon: <Icon d={ICONS.code} size={14} /> },
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Underline · counts</Caption>
        <SegmentedControl
          aria-label="Runs"
          variant="underline"
          defaultValue="all"
          options={[
            { value: "all", label: "All runs", count: 128 },
            { value: "failed", label: "Failed", count: 4 },
            { value: "queued", label: "Queued", count: 2 },
            { value: "archived", label: "Archived", disabled: true },
          ]}
        />
      </div>
    </div>
  );
}

/* ---------- select ---------- */

function SelectDemo() {
  const [model, setModel] = useState<string | null>("reasoning-pro");
  return (
    <div className="flex w-full max-w-[320px] flex-col gap-4">
      <Select
        label="Model"
        hint="Used for every new run in this project."
        value={model}
        onChange={setModel}
        options={[
          { value: "fast-mini", label: "Fast Mini", description: "Lowest latency, short answers" },
          { value: "reasoning-pro", label: "Reasoning Pro", description: "Best for multi-step tasks" },
          { value: "vision-large", label: "Vision Large", description: "Reads images and PDFs" },
          { value: "legacy", label: "Legacy v1", description: "Retired in March", disabled: true },
        ]}
      />
      <Select
        label="Region"
        optional
        size="sm"
        placeholder="Pick a region"
        error="Choose where your data is stored."
        options={[
          { value: "us", label: "US East", icon: <Icon d={ICONS.globe} /> },
          { value: "eu", label: "EU Central", icon: <Icon d={ICONS.globe} /> },
          { value: "ap", label: "Asia Pacific", icon: <Icon d={ICONS.globe} /> },
        ]}
      />
    </div>
  );
}

/* ---------- separator ---------- */

const separatorDemo = () => (
  <div className="flex w-full max-w-[420px] flex-col gap-5 text-sm">
    <div className="flex flex-col gap-3">
      <button type="button" className="rounded-md border border-border px-3 py-1.5 font-medium">Continue with SSO</button>
      <Separator label="or" />
      <button type="button" className="rounded-md bg-fg px-3 py-1.5 font-medium text-bg">Continue with email</button>
    </div>
    <div className="flex flex-col gap-2">
      <div>Deployed agent to production</div>
      <Separator label="Earlier" decorative={false} />
      <div className="text-muted-foreground">Rotated API key</div>
    </div>
    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      <span>v2.4.1</span>
      <Separator orientation="vertical" />
      <span>3 tools</span>
      <Separator orientation="vertical" />
      <span>Updated 4m ago</span>
    </div>
  </div>
);

/* ---------- skeleton ---------- */

const RUNS = [
  { id: "482", title: "Summarize support tickets", meta: "2.9s · 4,120 tokens" },
  { id: "481", title: "Triage inbox", meta: "1.2s · 980 tokens" },
  { id: "480", title: "Nightly evals", meta: "41s · 88,200 tokens" },
];

function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, [loading]);
  return (
    <div className="flex w-full max-w-[400px] flex-col gap-3">
      <div className="rounded-xl border border-border p-3">
        {loading ? (
          <Loading label="Loading runs" className="flex flex-col gap-3">
            {[180, 120, 150].map((w, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton width={28} height={28} radius="50%" />
                <div className="flex flex-1 flex-col text-sm">
                  <Skeleton line width={w} height={10} />
                  <span className="text-xs">
                    <Skeleton line width={90} height={8} />
                  </span>
                </div>
              </div>
            ))}
          </Loading>
        ) : (
          <div className="flex flex-col gap-3">
            {RUNS.map((r) => (
              <div key={r.id} className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-fg text-[10px] font-semibold text-bg">#{r.id.slice(1)}</span>
                <div className="flex flex-1 flex-col text-sm">
                  <span>{r.title}</span>
                  <span className="text-xs text-muted-foreground">{r.meta}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <button type="button" onClick={() => setLoading(true)} className="self-start rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:text-fg">
        Reload
      </button>
    </div>
  );
}

/* ---------- smart-recommendation ---------- */

const REC_OPTIONS: Recommendation[] = [
  { id: "incremental", label: "Incremental sync", reason: "Only 4% of rows changed since the last run, so a full rebuild wastes ~40 minutes.", signal: 3 },
  { id: "full", label: "Full refresh", reason: "Rebuilds every table from scratch. Safest after a schema change.", signal: 1 },
  { id: "skip", label: "Skip this run", reason: "No upstream changes in the last hour.", signal: 0 },
];

const recommendationDemo = () => (
  <div className="w-full max-w-[440px]">
    <SmartRecommendation title="Suggested sync mode" options={REC_OPTIONS} defaultOpen />
  </div>
);

/* ---------- spinner ---------- */

const spinnerDemo = () => (
  <div className="flex flex-col gap-5">
    <div className="flex items-end gap-6">
      <Spinner size={12} label="Loading" />
      <Spinner size={16} label="Loading" />
      <Spinner size={24} label="Loading" />
      <Spinner size={32} label="Loading" />
    </div>
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner size={14} />
      Indexing 1,204 documents…
    </div>
    <button type="button" disabled className="inline-flex w-fit items-center gap-2 rounded-md bg-fg px-3 py-1.5 text-sm font-medium text-bg opacity-80">
      <Spinner size={14} />
      Deploying
    </button>
  </div>
);

/* ---------- switch ---------- */

function SwitchDemo() {
  const [stream, setStream] = useState(true);
  return (
    <div className="flex w-full max-w-[400px] flex-col gap-4">
      <Switch
        placement="end"
        label="Stream responses"
        description="Show tokens as they're generated."
        checked={stream}
        onChange={(e) => setStream(e.target.checked)}
      />
      <Switch placement="end" label="Save run traces" description="Keep the last 30 days of tool calls." defaultChecked />
      <Switch placement="end" label="Auto-approve file edits" description="Requires an admin." disabled />
      <div className="flex gap-6 pt-1">
        <Switch size="sm" label="Small" defaultChecked />
        <Switch size="md" label="Medium" />
      </div>
    </div>
  );
}

/* ---------- tag-input ---------- */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function TagInputDemo() {
  const [people, setPeople] = useState(["maya@aistack.dev", "leo@aistack.dev"]);
  return (
    <div className="flex w-full max-w-[420px] flex-col gap-5">
      <TagInput
        label="Share this agent with"
        hint="Press Enter or comma to add. Paste a list to add many."
        placeholder="name@company.com"
        value={people}
        onChange={setPeople}
        avatar
        splitOnSpace
        normalize={(t) => t.trim().toLowerCase()}
        validate={(t) => (EMAIL.test(t) ? true : "Enter a valid email address")}
      />
      <TagInput label="Stop sequences" optional max={4} defaultValue={["###", "</answer>"]} hint="Up to 4." />
    </div>
  );
}

/* ---------- text-area ---------- */

function TextAreaDemo() {
  const [value, setValue] = useState("You are a concise support agent. Answer from the docs only and cite the page you used.");
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex w-full max-w-[440px] flex-col gap-4">
      <TextArea
        label="System prompt"
        hint="⌘/Ctrl + Enter to save"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setSaved(false);
        }}
        maxLength={500}
        counter
        minRows={3}
        maxRows={6}
        expandable
        onSubmitShortcut={() => setSaved(true)}
      />
      {saved && <div className="-mt-2 text-xs text-muted-foreground">Saved</div>}
      <TextArea label="Notes" optional minRows={2} error="Notes can't contain secrets." defaultValue="sk-live-…" />
    </div>
  );
}

/* ---------- text-field ---------- */

const textFieldDemo = () => (
  <div className="grid w-full max-w-[540px] grid-cols-2 gap-4">
    <TextField label="Project name" placeholder="support-agent" maxLength={32} counter defaultValue="support-agent" />
    <TextField label="Search runs" prefix={<Icon d={ICONS.search} size={14} />} placeholder="Search…" clearable defaultValue="timeout" />
    <TextField label="Webhook" prefix="https://" suffix=".aistack.dev" placeholder="hooks" />
    <TextField label="API key" readOnly copyable defaultValue="ak_live_9f2c41e8b7" />
    <TextField label="Monthly budget" suffix="USD" size="sm" type="number" error="Must be at least 5." defaultValue="2" />
    <TextField label="Team" optional size="lg" placeholder="Platform" disabled />
  </div>
);

/* ---------- thinking-loader ---------- */

function ThinkingDemo() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 5200);
    return () => clearTimeout(t);
  }, [run]);
  return (
    <div className="flex flex-col items-start gap-4">
      <ThinkingLoader
        key={run}
        phases={["Reading the codebase", "Planning changes", "Writing tests", "Checking types"]}
        interval={1300}
        done={done}
        doneLabel={(s) => `Thought for ${s}s`}
      />
      <ThinkingLoader size="sm" variant="plain" loop phases={["Searching docs", "Ranking passages", "Drafting answer"]} />
      <button
        type="button"
        onClick={() => {
          setDone(false);
          setRun((r) => r + 1);
        }}
        className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:text-fg"
      >
        Replay
      </button>
    </div>
  );
}

/* ---------- time-picker ---------- */

function TimePickerDemo() {
  const [time, setTime] = useState<string | null>("09:30");
  return (
    <div className="flex w-full max-w-[280px] flex-col gap-4">
      <TimePicker label="Run the nightly eval at" value={time} onChange={setTime} step={30} hourCycle={24} hint={time ? `Next run at ${time} UTC` : "Not scheduled"} />
      <TimePicker label="Quiet hours start" optional size="sm" hourCycle={12} step={15} min="18:00" max="23:45" />
    </div>
  );
}

/* ---------- tips-panel ---------- */

const TIPS: Tip[] = [
  { id: "search", title: "Quick search", description: <>Press <KbdTips>⌘K</KbdTips> to jump to any run or agent.</>, action: "Try it" },
  { id: "traces", title: "Save run traces", description: "Replay any tool call step by step.", action: "Enable", doneLabel: "Enabled" },
  { id: "pro", title: "Ready for Pro?", description: "Unlimited agents and priority support.", action: "See plans", primary: true },
];

function TipsDemo() {
  const [open, setOpen] = useState(true);
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="rounded-md border border-border px-3 py-1.5 text-sm">
        Show tips
      </button>
    );
  return (
    <div className="w-full max-w-[380px]">
      <TipsPanel title="Tips for your workspace" tips={TIPS} onClose={() => setOpen(false)} />
    </div>
  );
}

/* ---------- toggle-group ---------- */

function ToggleGroupDemo() {
  const [marks, setMarks] = useState<("bold" | "italic" | "code")[]>(["bold"]);
  const [align, setAlign] = useState<"list" | "grid" | null>("list");
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Caption>Multiple · formatting</Caption>
        <ToggleGroup
          aria-label="Formatting"
          variant="tray"
          value={marks}
          onChange={setMarks}
          items={[
            { value: "bold", icon: <Icon d={ICONS.bold} size={14} />, ariaLabel: "Bold" },
            { value: "italic", icon: <Icon d={ICONS.italic} size={14} />, ariaLabel: "Italic" },
            { value: "code", icon: <Icon d={ICONS.code} size={14} />, ariaLabel: "Code" },
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Single · layout</Caption>
        <ToggleGroup
          type="single"
          aria-label="Layout"
          value={align}
          onChange={setAlign}
          items={[
            { value: "list", label: "List", icon: <Icon d={ICONS.list} size={14} /> },
            { value: "grid", label: "Grid", icon: <Icon d={ICONS.grid} size={14} /> },
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Filters · small</Caption>
        <ToggleGroup
          aria-label="Tools"
          size="sm"
          defaultValue={["web", "sql"]}
          items={[
            { value: "web", label: "Web search" },
            { value: "sql", label: "SQL" },
            { value: "files", label: "Files" },
            { value: "email", label: "Email", disabled: true },
          ]}
        />
      </div>
    </div>
  );
}

/* ---------- tool-call-card ---------- */

function ToolCallDemo() {
  const [startedAt] = useState(() => Date.now());
  const [retrying, setRetrying] = useState(false);
  const [retryStart, setRetryStart] = useState<number | undefined>(undefined);
  useEffect(() => {
    if (!retrying) return;
    const t = setTimeout(() => setRetrying(false), 1800);
    return () => clearTimeout(t);
  }, [retrying]);
  return (
    <div className="flex w-full max-w-[540px] flex-col gap-2">
      <ToolCallCard
        name="search_docs"
        summary="Searching the docs for “refund policy”"
        icon={<Icon d={ICONS.search} />}
        status="running"
        startedAt={startedAt}
        args={{ query: "refund policy", top_k: 4 }}
      />
      <ToolCallCard
        name="run_sql"
        summary="Counted orders from the last 30 days"
        icon={<Icon d={ICONS.db} />}
        status="success"
        duration={340}
        args={{ query: "select count(*) from orders where created_at > now() - interval '30 days'" }}
        result={{ count: 18422 }}
      />
      <ToolCallCard
        name="fetch_url"
        summary="Fetch the pricing page"
        icon={<Icon d={ICONS.globe} />}
        status={retrying ? "running" : "error"}
        startedAt={retrying ? retryStart : undefined}
        duration={retrying ? undefined : 5000}
        args={{ url: "https://example.com/pricing", timeout_ms: 5000 }}
        error="Request timed out after 5000 ms"
        onRetry={() => {
          setRetryStart(Date.now());
          setRetrying(true);
        }}
      />
    </div>
  );
}

/* ---------- tooltip ---------- */

const tipBtn = "grid size-8 place-items-center rounded-md border border-border text-fg hover:bg-fg/5";

const tooltipDemo = () => (
  <div className="flex flex-col items-center gap-4">
    <div className="flex items-center gap-2">
      <Tooltip content="Search runs" shortcut="⌘K" side="bottom">
        <button type="button" aria-label="Search runs" className={tipBtn}>
          <Icon d={ICONS.search} />
        </button>
      </Tooltip>
      <Tooltip content="Run agent" shortcut="⌘↵" side="bottom">
        <button type="button" aria-label="Run agent" className={tipBtn}>
          <Icon d={ICONS.play} />
        </button>
      </Tooltip>
      <Tooltip content="Copy run ID" side="bottom">
        <button type="button" aria-label="Copy run ID" className={tipBtn}>
          <Icon d={ICONS.copy} />
        </button>
      </Tooltip>
      <Tooltip content="Delete run – this can't be undone" side="right">
        <button type="button" aria-label="Delete run" className={tipBtn}>
          <Icon d={ICONS.trash} />
        </button>
      </Tooltip>
    </div>
    <div className="text-xs text-muted-foreground">Hover or focus a button</div>
  </div>
);

/* ---------- registry ---------- */

export const DEMOS_2: Record<string, () => React.ReactNode> = {
  "otp-input": () => <OtpDemo />,
  pagination: () => <PaginationDemo />,
  popover: () => <PopoverDemo />,
  "profile-menu": profileDemo,
  "progress-tracker": progressDemo,
  rating: () => <RatingDemo />,
  "reaction-bar": reactionDemo,
  resizable: resizableDemo,
  "scroll-area": scrollDemo,
  "segmented-control": () => <SegmentedDemo />,
  select: () => <SelectDemo />,
  separator: separatorDemo,
  skeleton: () => <SkeletonDemo />,
  "smart-recommendation": recommendationDemo,
  spinner: spinnerDemo,
  switch: () => <SwitchDemo />,
  "tag-input": () => <TagInputDemo />,
  "text-area": () => <TextAreaDemo />,
  "text-field": textFieldDemo,
  "thinking-loader": () => <ThinkingDemo />,
  "time-picker": () => <TimePickerDemo />,
  "tips-panel": () => <TipsDemo />,
  "toggle-group": () => <ToggleGroupDemo />,
  "tool-call-card": () => <ToolCallDemo />,
  tooltip: tooltipDemo,
};
