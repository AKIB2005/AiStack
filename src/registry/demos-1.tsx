"use client";

import { useState, type ReactNode } from "react";
import {
  Archive01Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  Delete02Icon,
  FileAddIcon,
  FilterHorizontalIcon,
  Folder01Icon,
  GitBranchIcon,
  Home01Icon,
  Link01Icon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
  PinIcon,
  PlusSignIcon,
  RepeatIcon,
  Settings01Icon,
  Share01Icon,
  SparklesIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons";

import { Avatar, AvatarGroup } from "./aistack/avatar";
import { Badge } from "./aistack/badge";
import { Breadcrumb } from "./aistack/breadcrumb";
import { Button } from "./aistack/button";
import { Card, CardContent, CardFooter, CardHeader } from "./aistack/card";
import { ChangeSummary } from "./aistack/change-summary";
import { Checkbox } from "./aistack/checkbox";
import { CodeBlock } from "./aistack/code-block";
import { ColorPicker } from "./aistack/color-picker";
import { AssistantMark, CommentThread, type ThreadMessage } from "./aistack/comment-thread";
import { ContextMenu } from "./aistack/context-menu";
import { DatePicker } from "./aistack/date-picker";
import { DecisionInbox } from "./aistack/decision-inbox";
import { Dialog } from "./aistack/dialog";
import { DropdownMenu } from "./aistack/dropdown-menu";
import { EmailDraft } from "./aistack/email-draft";
import { EmptyState } from "./aistack/empty-state";
import { FilterMenu, type FilterGroup, type FilterValue } from "./aistack/filter-menu";
import { FormField } from "./aistack/form-field";
import { HoverCard } from "./aistack/hover-card";
import { IconButton } from "./aistack/icon-button";
import { Kbd } from "./aistack/kbd";
import { MessageActions, MessageText } from "./aistack/message-actions";
import { NotificationStack } from "./aistack/notification-stack";
import { NumberInput } from "./aistack/number-input";

/* ---------- small shared bits ---------- */

const col = (gap = 12): React.CSSProperties => ({ display: "flex", flexDirection: "column", gap });
const row = (gap = 8): React.CSSProperties => ({ display: "flex", alignItems: "center", flexWrap: "wrap", gap });
const muted: React.CSSProperties = { fontSize: 12, color: "#8a8f98" };

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const PlusSvg = () => (
  <Svg>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);
const PlaySvg = () => (
  <Svg>
    <path d="M7 5l12 7-12 7V5z" />
  </Svg>
);
const ArrowSvg = () => (
  <Svg>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);
const TrashSvg = () => (
  <Svg>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </Svg>
);

/* ---------- avatar ---------- */

function AvatarDemo() {
  return (
    <div style={col(18)}>
      <div style={row(12)}>
        <Avatar name="Mara Lindqvist" seed="u-mara" size={40} status="online" />
        <Avatar name="Jonas Weber" seed="u-jonas" size={32} status="away" />
        <Avatar name="Priya Nair" seed="u-priya" size={24} status="busy" />
        <Avatar name="Acme Labs" seed="ws-acme" size={32} shape="square" />
        <Avatar kind="agent" seed="triage" name="Triage agent" size={40} color="#0190fe" working />
        <Avatar kind="agent" seed="reviewer" name="Code reviewer" size={32} color="#a651f0" />
      </div>
      <div style={row(10)}>
        <AvatarGroup size={32} max={4} aria-label="7 reviewers">
          <Avatar name="Mara Lindqvist" seed="u-mara" />
          <Avatar name="Jonas Weber" seed="u-jonas" />
          <Avatar name="Priya Nair" seed="u-priya" />
          <Avatar name="Diego Alvarez" seed="u-diego" />
          <Avatar name="Sam Okafor" seed="u-sam" />
          <Avatar name="Lena Hart" seed="u-lena" />
          <Avatar kind="agent" seed="triage" name="Triage agent" />
        </AvatarGroup>
        <span style={muted}>7 reviewers on this pull request</span>
      </div>
    </div>
  );
}

/* ---------- badge ---------- */

function BadgeDemo() {
  const runs: { title: string; badge: ReactNode }[] = [
    { title: "Summarize support tickets", badge: <Badge tone="info" live>Running</Badge> },
    { title: "Refactor billing service", badge: <Badge tone="warning" dot>Needs you</Badge> },
    { title: "Nightly eval suite", badge: <Badge tone="success" icon={CheckmarkCircle02Icon}>Done</Badge> },
    { title: "Migrate auth tokens", badge: <Badge tone="danger">Failed</Badge> },
    { title: "Weekly changelog draft", badge: <Badge>Queued</Badge> },
  ];
  return (
    <div style={{ ...col(10), width: 380 }}>
      {runs.map((r) => (
        <div key={r.title} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13 }}>
          <span style={{ flex: 1, minWidth: 0 }}>{r.title}</span>
          {r.badge}
        </div>
      ))}
      <div style={{ ...row(8), marginTop: 6 }}>
        <Badge tone="purple" size="md">Beta</Badge>
        <Badge tone="info" size="md" icon={Clock01Icon}>Scheduled</Badge>
        <Badge tone="danger" count={3} />
        <Badge tone="neutral" count={128} />
      </div>
    </div>
  );
}

/* ---------- breadcrumb ---------- */

function BreadcrumbDemo() {
  const stop = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div style={col(18)}>
      <Breadcrumb
        items={[
          { label: "Agents", href: "#", onClick: stop, icon: Home01Icon },
          { label: "Support triage", href: "#", onClick: stop },
          { label: "Runs", href: "#", onClick: stop },
          { label: "Run #4821" },
        ]}
      />
      <Breadcrumb
        separator="chevron"
        items={[
          { label: "Workspace", href: "#", onClick: stop },
          { label: "Projects", href: "#", onClick: stop },
          { label: "Eval harness", href: "#", onClick: stop },
          { label: "Datasets", href: "#", onClick: stop },
          { label: "Regression set v3", href: "#", onClick: stop },
          { label: "Case 112" },
        ]}
      />
    </div>
  );
}

/* ---------- button ---------- */

function ButtonDemo() {
  const [loading, setLoading] = useState(false);
  const run = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };
  return (
    <div style={col(16)}>
      <div style={row(8)}>
        <Button variant="primary" icon={<PlaySvg />} loading={loading} onClick={run}>
          {loading ? "Running" : "Run agent"}
        </Button>
        <Button variant="secondary" icon={<PlusSvg />}>New prompt</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive" icon={<TrashSvg />}>Delete</Button>
      </div>
      <div style={row(8)}>
        <Button size="sm" variant="secondary">Small</Button>
        <Button size="md" variant="secondary">Medium</Button>
        <Button size="lg" variant="secondary" iconRight={<ArrowSvg />}>
          Large
        </Button>
        <Button variant="secondary" icon={<PlusSvg />} aria-label="Add" />
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}

/* ---------- card ---------- */

function CardDemo() {
  const [picked, setPicked] = useState("triage");
  const agents = [
    { id: "triage", name: "Support triage", text: "Sorts new tickets and drafts the first reply", stat: "142 tickets · 96% resolved", color: "#0190fe" },
    { id: "review", name: "Code reviewer", text: "Reviews pull requests against the style guide", stat: "38 PRs · 4 waiting", color: "#a651f0" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: 540 }}>
      {agents.map((a) => (
        <Card key={a.id} interactive selected={picked === a.id}>
          <CardHeader
            icon={<Avatar kind="agent" seed={a.id} name={a.name} color={a.color} size={32} working={a.id === "triage"} />}
            title={
              <button type="button" aria-pressed={picked === a.id} onClick={() => setPicked(a.id)}>
                {a.name}
              </button>
            }
            description={a.text}
          >
            <div style={{ ...row(6), marginTop: 6 }}>
              {a.id === "triage" ? <Badge tone="info" live>Running</Badge> : <Badge tone="warning" dot>Needs you</Badge>}
            </div>
          </CardHeader>
          <CardContent style={{ fontSize: 13 }}>{a.stat}</CardContent>
          <CardFooter>
            Updated 2 min ago
            <Button size="sm" variant="secondary" style={{ marginInlineStart: "auto" }}>
              Open
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

/* ---------- change-summary ---------- */

function ChangeSummaryDemo() {
  return (
    <div style={{ width: 400 }}>
      <ChangeSummary
        period="This week"
        changes={[
          { label: "Agent runs", change: "Up 18% to 4,210", tone: "good" },
          { label: "Avg. latency", change: "Down to 1.2s from 1.6s", tone: "good", direction: "down" },
          { label: "Failed tool calls", change: "Up 9% to 312", tone: "bad", direction: "up" },
          { label: "Token spend", change: "Flat at $1,840", tone: "neutral" },
        ]}
      />
    </div>
  );
}

/* ---------- checkbox ---------- */

const TOPICS = [
  { id: "mentions", label: "Mentions", text: "Someone tags you in a run or a comment" },
  { id: "approvals", label: "Approvals", text: "An agent waits for your go-ahead" },
  { id: "digest", label: "Weekly digest", text: "Usage, spend and failures every Monday" },
];

function CheckboxDemo() {
  const [picked, setPicked] = useState<string[]>(["approvals"]);
  const [terms, setTerms] = useState(false);
  const [plan, setPlan] = useState(true);
  const all = TOPICS.map((t) => t.id);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: 540 }}>
      <fieldset style={{ ...col(8), border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Email me about</legend>
        <Checkbox
          label="Everything"
          checked={picked.length === all.length}
          indeterminate={picked.length > 0 && picked.length < all.length}
          onChange={() => setPicked(picked.length === all.length ? [] : all)}
        />
        {TOPICS.map((t) => (
          <Checkbox
            key={t.id}
            label={t.label}
            description={t.text}
            checked={picked.includes(t.id)}
            onChange={(e) => setPicked((p) => (e.target.checked ? [...p, t.id] : p.filter((x) => x !== t.id)))}
          />
        ))}
      </fieldset>
      <div style={col(10)}>
        <Checkbox variant="card" label="Share run logs" description="Lets teammates replay runs" checked={plan} onChange={(e) => setPlan(e.target.checked)} />
        <Checkbox
          label="I accept the usage policy"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
          error={terms ? undefined : "Required to deploy agents."}
        />
        <Checkbox label="Auto-merge fixes" disabled />
      </div>
    </div>
  );
}

/* ---------- code-block ---------- */

const AGENT_CODE = `import { defineAgent } from "./agents";

export const reviewer = defineAgent({
  name: "Code reviewer",
  model: "large",
  tools: ["repo", "issues"],
  // Ask before anything leaves the repo
  approval: { required: true, timeout: "2h" },
  maxSteps: 24,
});`;

function CodeBlockDemo() {
  return (
    <div style={{ ...col(10), width: 540 }}>
      <CodeBlock language="ts" filename="agents/reviewer.ts" showLineNumbers highlightLines={[8, 9]} code={AGENT_CODE} maxHeight={220} />
      <CodeBlock language="bash" code={`npx shadcn@latest add https://aistack.dev/r/code-block.json`} />
    </div>
  );
}

/* ---------- color-picker ---------- */

const PRESETS = [
  { value: "#0190fe", label: "Blue" },
  { value: "#13b3a0", label: "Teal" },
  { value: "#e8b000", label: "Amber" },
  { value: "#a651f0", label: "Purple" },
  { value: "#f0436a", label: "Rose" },
];

function ColorPickerDemo() {
  const [color, setColor] = useState("#0190fe");
  const [accent, setAccent] = useState("#13b3a0cc");
  return (
    <div style={col(16)}>
      <div style={row(12)}>
        <Avatar kind="agent" seed="triage" name="Triage agent" color={color.slice(0, 7)} size={40} />
        <div style={col(2)}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Triage agent</span>
          <span style={muted}>Its mark and chart lines use this color</span>
        </div>
      </div>
      <div style={row(16)}>
        <ColorPicker label="Agent color" value={color} onValueChange={setColor} presets={PRESETS} />
        <ColorPicker label="Highlight" value={accent} onValueChange={setAccent} alpha presets={PRESETS} />
        <ColorPicker label="Tag color" defaultValue="#e8b000" showValue={false} size="sm" presets={PRESETS} />
      </div>
    </div>
  );
}

/* ---------- comment-thread ---------- */

const ATLAS = { name: "Atlas", avatar: <AssistantMark />, assistant: true };
const ME = { name: "Mara Lindqvist" };

function CommentThreadDemo() {
  const [messages] = useState<ThreadMessage[]>(() => {
    const t = Date.now();
    return [
      {
        id: "m1",
        author: { name: "Jonas Weber" },
        createdAt: t - 1000 * 60 * 42,
        text: "Latency on the search endpoint doubled after yesterday's deploy. @Atlas can you check?",
      },
      {
        id: "m2",
        author: ATLAS,
        createdAt: t - 1000 * 60 * 40,
        text: "The new reranker runs on every query, even cached ones. Skipping it on cache hits brings p95 back to 210ms.",
        status: "Checked 3 sources",
        details: ["Traces from the last 24h", "Deploy diff #4821", "Cache hit-rate dashboard"],
      },
    ];
  });
  return (
    <div style={{ width: 400 }}>
      <CommentThread
        title="Comment on line 42"
        messages={messages}
        currentUser={ME}
        assistant={ATLAS}
        onReply={(text) =>
          text.includes("@Atlas")
            ? new Promise<ThreadMessage>((resolve) =>
                window.setTimeout(
                  () =>
                    resolve({
                      id: `a-${text.length}-${Math.round(performance.now())}`,
                      author: ATLAS,
                      createdAt: 0,
                      text: "Done – I opened a fix that skips the reranker on cache hits.",
                      status: "Opened 1 pull request",
                    }),
                  1400,
                ),
              )
            : undefined
        }
      />
    </div>
  );
}

/* ---------- context-menu ---------- */

const FILES = [
  { id: "f1", name: "prompts/system.md", meta: "Edited 4 min ago" },
  { id: "f2", name: "agents/reviewer.ts", meta: "Edited 1 h ago" },
  { id: "f3", name: "evals/regression.jsonl", meta: "Edited yesterday" },
];

function ContextMenuDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div style={{ ...col(8), width: 380 }}>
      <span style={muted}>Right-click a file (or press Shift + F10)</span>
      <ContextMenu
        aria-label="File actions"
        onOpenChange={(open, target) => setSelected(open ? (target?.closest<HTMLElement>("[data-file]")?.dataset.file ?? null) : null)}
        items={(target) => {
          const id = target.closest<HTMLElement>("[data-file]")?.dataset.file;
          if (!id) return [{ label: "New file", icon: FileAddIcon, shortcut: "⌘N" }];
          return [
            { label: "Open", icon: ViewIcon, shortcut: "↵" },
            { label: "Copy link", icon: Link01Icon, shortcut: "⌘L" },
            { label: "Duplicate", icon: Copy01Icon },
            {
              label: "Move to",
              icon: Folder01Icon,
              submenu: [{ label: "prompts" }, { label: "agents" }, { label: "evals" }],
            },
            { label: "Delete file", icon: Delete02Icon, danger: true, divider: true },
          ];
        }}
      >
        <ul style={{ listStyle: "none", margin: 0, padding: 6, border: "1px solid rgba(0,0,0,.08)", borderRadius: 10, ...col(2) }}>
          {FILES.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                data-file={f.id}
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "8px 10px",
                  border: 0,
                  borderRadius: 6,
                  font: "inherit",
                  fontSize: 13,
                  textAlign: "start",
                  cursor: "default",
                  background: selected === f.id ? "rgba(0,0,0,.06)" : "transparent",
                  color: "inherit",
                }}
              >
                <span style={{ fontFamily: "ui-monospace, monospace" }}>{f.name}</span>
                <span style={muted}>{f.meta}</span>
              </button>
            </li>
          ))}
        </ul>
      </ContextMenu>
    </div>
  );
}

/* ---------- date-picker ---------- */

const weekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;

function DatePickerDemo() {
  const [day, setDay] = useState<Date | null>(null);
  const [min] = useState(() => new Date());
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: 520 }}>
      <DatePicker
        label="First run"
        value={day}
        onChange={setDay}
        min={min}
        isDateDisabled={weekend}
        hint="The research agent only runs on weekdays."
        name="firstRun"
      />
      <DatePicker label="Report due" optional size="sm" placeholder="No due date" />
      <DatePicker label="Key expires" error="Pick a date to rotate the key." />
      <DatePicker label="Archived on" disabled placeholder="Not archived" />
    </div>
  );
}

/* ---------- decision-inbox ---------- */

function DecisionInboxDemo() {
  return (
    <div style={{ width: 440 }}>
      <DecisionInbox
        decisions={[
          {
            id: "deploy",
            title: "Deploy the billing fix to production?",
            detail: "3 files changed · all 214 tests pass · written by Code reviewer",
            primary: "Deploy",
            secondary: "Review diff",
          },
          {
            id: "budget",
            title: "Raise the research agent's budget to $40 per run?",
            detail: "It hit the $25 limit on 6 of the last 10 runs",
            primary: "Raise to $40",
            secondary: "Keep $25",
          },
          {
            id: "email",
            title: "Send the outage summary to 48 customers?",
            detail: "Drafted by Support triage",
            primary: "Send",
            secondary: "Edit first",
            collapsed: true,
          },
        ]}
      />
    </div>
  );
}

/* ---------- dialog ---------- */

function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Support triage");
  const [saved, setSaved] = useState("Support triage");
  return (
    <div style={col(10)}>
      <div style={row(10)}>
        <Avatar kind="agent" seed="triage" name={saved} color="#0190fe" size={32} />
        <span style={{ fontSize: 14, fontWeight: 600 }}>{saved}</span>
        <Dialog
          open={open}
          onOpenChange={(o) => {
            setOpen(o);
            if (o) setName(saved);
          }}
          trigger={<Button variant="secondary" size="sm">Edit agent</Button>}
          title="Edit agent"
          description="Changes apply from its next run."
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setSaved(name.trim() || saved);
                  setOpen(false);
                }}
              >
                Save
              </Button>
            </>
          }
        >
          <FormField label="Name" required counter={`${name.length}/40`}>
            <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
          </FormField>
        </Dialog>
      </div>
      <span style={muted}>Opens a modal with a form; Esc or the backdrop closes it.</span>
    </div>
  );
}

/* ---------- dropdown-menu ---------- */

function DropdownMenuDemo() {
  const [folder, setFolder] = useState("inbox");
  const [cols, setCols] = useState<string[]>(["status", "cost"]);
  const toggleCol = (id: string) => setCols((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const folders = [
    { id: "inbox", label: "Inbox" },
    { id: "nightly", label: "Nightly jobs" },
    { id: "archive", label: "Archive" },
  ];
  return (
    <div style={{ ...row(12), justifyContent: "space-between", width: 420, padding: "10px 12px", border: "1px solid rgba(0,0,0,.08)", borderRadius: 10 }}>
      <div style={col(2)}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Run #4821 · Summarize tickets</span>
        <span style={muted}>In {folders.find((f) => f.id === folder)?.label}</span>
      </div>
      <div style={row(6)}>
        <DropdownMenu
          align="end"
          title="Columns"
          items={[
            { label: "Status", type: "checkbox", checked: cols.includes("status"), keepOpen: true, onSelect: () => toggleCol("status") },
            { label: "Cost", type: "checkbox", checked: cols.includes("cost"), keepOpen: true, onSelect: () => toggleCol("cost") },
            { label: "Duration", type: "checkbox", checked: cols.includes("duration"), keepOpen: true, onSelect: () => toggleCol("duration") },
          ]}
          trigger={({ triggerProps }) => <IconButton {...triggerProps} variant="secondary" icon={Settings01Icon} label="Columns" />}
        />
        <DropdownMenu
          align="end"
          items={[
            { label: "Rerun", icon: RepeatIcon, shortcut: "⌘R" },
            { label: "Duplicate", icon: Copy01Icon },
            { label: "Share", icon: Share01Icon, disabled: true },
            {
              label: "Move to",
              icon: Folder01Icon,
              divider: true,
              submenu: folders.map((f) => ({ label: f.label, checked: f.id === folder, onSelect: () => setFolder(f.id) })),
            },
            { label: "Delete run", icon: Delete02Icon, danger: true, divider: true },
          ]}
          trigger={({ triggerProps }) => <IconButton {...triggerProps} variant="secondary" icon={MoreHorizontalIcon} label="Run actions" />}
        />
      </div>
    </div>
  );
}

/* ---------- email-draft ---------- */

function EmailDraftDemo() {
  return (
    <div style={{ width: 480 }}>
      <EmailDraft
        reference="INV-2041"
        account="Lumen Robotics"
        amount="$12,400"
        status="Overdue 3 days"
        agent="Billing agent"
        contacts={[
          { name: "Jonas Weber", email: "jonas@lumen-robotics.dev" },
          { name: "Priya Nair", email: "priya@lumen-robotics.dev" },
        ]}
        attachment="Invoice-2041.pdf"
        link={{ label: "Pay invoice", href: "#" }}
      />
    </div>
  );
}

/* ---------- empty-state ---------- */

function EmptyStateDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: 540 }}>
      <EmptyState
        icon={Calendar03Icon}
        title="No schedules yet"
        text="Runs you ask an agent to repeat show up here, with their next time."
        action={
          <Button variant="secondary" size="sm" icon={<PlusSvg />}>
            New schedule
          </Button>
        }
      />
      <EmptyState
        icon={Archive01Icon}
        title="Nothing archived"
        text="Finished runs move here after 30 days."
      />
    </div>
  );
}

/* ---------- filter-menu ---------- */

const FILTER_GROUPS: FilterGroup[] = [
  {
    id: "status",
    label: "Status",
    options: [
      { id: "running", label: "Running", color: "#0190fe" },
      { id: "waiting", label: "Needs you", color: "#e8b000" },
      { id: "done", label: "Done", color: "#13b3a0" },
      { id: "failed", label: "Failed", color: "#f0436a" },
    ],
  },
  {
    id: "agent",
    label: "Agent",
    options: [
      { id: "triage", label: "Support triage" },
      { id: "review", label: "Code reviewer" },
      { id: "research", label: "Research" },
    ],
  },
  {
    id: "cost",
    label: "Cost",
    chipPrefix: "Cost: ",
    options: [
      { id: "low", label: "Under $1" },
      { id: "mid", label: "$1–$10" },
      { id: "high", label: "Over $10" },
    ],
  },
];

function FilterMenuDemo() {
  const [filters, setFilters] = useState<FilterValue>({ status: ["running", "waiting"] });
  return (
    <div style={{ width: 320 }}>
      <FilterMenu title="Filter runs" groups={FILTER_GROUPS} value={filters} onChange={setFilters} />
    </div>
  );
}

/* ---------- form-field ---------- */

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: 32,
  padding: "0 10px",
  border: "1px solid rgba(0,0,0,.14)",
  borderRadius: 8,
  font: "inherit",
  fontSize: 13,
  background: "transparent",
  color: "inherit",
  boxSizing: "border-box",
};

function FormFieldDemo() {
  const [name, setName] = useState("Release notes writer");
  const [budget, setBudget] = useState("140");
  const over = Number(budget) > 100;
  return (
    <form style={{ ...col(14), width: 360 }} onSubmit={(e) => e.preventDefault()}>
      <FormField label="Agent name" required counter={`${name.length}/40`}>
        <input style={inputStyle} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
      </FormField>
      <FormField
        label="Budget per run"
        hint="In US dollars – the run stops once it's spent."
        error={over ? "Your plan allows up to $100 per run." : undefined}
      >
        <input style={inputStyle} inputMode="decimal" value={budget} onChange={(e) => setBudget(e.target.value)} />
      </FormField>
      <FormField label="Webhook URL" optional hint="Called when a run finishes.">
        <input style={inputStyle} placeholder="https://example.com/hooks/runs" />
      </FormField>
    </form>
  );
}

/* ---------- hover-card ---------- */

function HoverCardDemo() {
  const linkStyle: React.CSSProperties = { color: "inherit", fontWeight: 600, textDecoration: "underline", textDecorationColor: "rgba(0,0,0,.25)", textUnderlineOffset: 3 };
  return (
    <div style={{ ...col(10), width: 420, fontSize: 14, lineHeight: 1.6 }}>
      <div>
        <HoverCard
          width={288}
          content={
            <div style={col(8)}>
              <div style={row(10)}>
                <Avatar kind="agent" seed="review" name="Code reviewer" color="#a651f0" size={32} />
                <div style={col(0)}>
                  <strong style={{ fontSize: 13 }}>Code reviewer</strong>
                  <span style={muted}>Agent · owned by Platform</span>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 13 }}>Reviews every pull request against the style guide and flags risky migrations.</p>
              <div style={row(6)}>
                <Badge tone="info" live>Reviewing #4821</Badge>
                <Badge>38 PRs this week</Badge>
              </div>
            </div>
          }
        >
          <a href="#" style={linkStyle} onClick={(e) => e.preventDefault()}>
            Code reviewer
          </a>
        </HoverCard>{" "}
        left 3 comments on your pull request.
      </div>
      <div>
        Assigned to{" "}
        <HoverCard
          side="top"
          content={
            <div style={row(10)}>
              <Avatar name="Mara Lindqvist" seed="u-mara" status="online" size={32} />
              <div style={col(0)}>
                <strong style={{ fontSize: 13 }}>Mara Lindqvist</strong>
                <span style={muted}>Staff engineer · Berlin, 16:20</span>
              </div>
            </div>
          }
        >
          <a href="#" style={linkStyle} onClick={(e) => e.preventDefault()}>
            Mara Lindqvist
          </a>
        </HoverCard>
      </div>
      <span style={muted}>Rest the pointer on a name, or tab to it.</span>
    </div>
  );
}

/* ---------- icon-button ---------- */

function IconButtonDemo() {
  const [pinned, setPinned] = useState(false);
  return (
    <div style={col(16)}>
      <div style={row(6)}>
        <IconButton variant="secondary" icon={FilterHorizontalIcon} label="Filter" />
        <IconButton variant="secondary" icon={PinIcon} label="Pinned runs only" pressed={pinned} onClick={() => setPinned((p) => !p)} />
        <IconButton variant="secondary" icon={GitBranchIcon} label="Branch" />
        <IconButton variant="primary" icon={PlusSignIcon} label="New run" />
      </div>
      <div style={row(6)}>
        <IconButton icon={PencilEdit02Icon} label="Edit" />
        <IconButton icon={Copy01Icon} label="Copy" />
        <IconButton icon={SparklesIcon} label="Improve with AI" />
        <IconButton icon={Delete02Icon} label="Delete" disabled />
        <IconButton size="sm" icon={MoreHorizontalIcon} label="More" />
      </div>
    </div>
  );
}

/* ---------- kbd ---------- */

function KbdDemo() {
  const rows: { label: string; keys: string[] }[] = [
    { label: "Search runs and files", keys: ["mod", "K"] },
    { label: "New prompt", keys: ["mod", "shift", "P"] },
    { label: "Send message", keys: ["mod", "enter"] },
    { label: "Stop the agent", keys: ["esc"] },
    { label: "Next result", keys: ["down"] },
  ];
  return (
    <div style={{ ...col(10), width: 320 }}>
      {rows.map((r) => (
        <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
          <span>{r.label}</span>
          <Kbd keys={r.keys} size="md" />
        </div>
      ))}
      <div style={{ ...row(8), ...muted, marginTop: 6 }}>
        Small: <Kbd keys={["mod", "K"]} /> · Windows: <Kbd keys={["mod", "K"]} platform="other" /> · <Kbd>/</Kbd>
      </div>
    </div>
  );
}

/* ---------- message-actions ---------- */

const VERSIONS = [
  "The deploy failed because the migration ran before the new column existed. Re-running it after the schema step fixes it.",
  "Root cause: migration 0042 ran before the column was added. Reorder the steps so the schema change goes first, then redeploy.",
];

function MessageActionsDemo() {
  const [versions, setVersions] = useState(VERSIONS);
  const [version, setVersion] = useState(VERSIONS.length - 1);
  const [regenerating, setRegenerating] = useState(false);
  const text = versions[version];
  return (
    <div data-ui-message style={{ ...col(6), width: 460, fontSize: 14, lineHeight: 1.55 }}>
      <MessageText version={version}>{text}</MessageText>
      <MessageActions
        text={text}
        versions={versions}
        version={version}
        onVersionChange={setVersion}
        regenerating={regenerating}
        onRegenerate={() => {
          setRegenerating(true);
          window.setTimeout(() => {
            const next = [...versions, "Short version: run the schema change first, then migration 0042, then redeploy."];
            setVersions(next);
            setVersion(next.length - 1);
            setRegenerating(false);
          }, 1400);
        }}
      />
    </div>
  );
}

/* ---------- notification-stack ---------- */

function NotificationStackDemo() {
  return (
    <div style={{ width: 360 }}>
      <NotificationStack
        notices={[
          {
            id: "model",
            badge: "New",
            title: "Faster reasoning model",
            text: "Agents can now switch to the new model from their settings.",
            action: { label: "Try it", href: "#" },
            pattern: "rays",
          },
          {
            id: "maintenance",
            badge: "Notice",
            title: "Scheduled maintenance",
            text: "Runs pause on Sunday from 02:00 to 03:00 UTC.",
            action: { label: "View status", href: "#" },
            pattern: "grid",
          },
          {
            id: "limits",
            badge: "Usage",
            title: "80% of monthly tokens used",
            text: "Raise the limit or let runs queue until the 1st.",
            pattern: "orbit",
          },
        ]}
      />
    </div>
  );
}

/* ---------- number-input ---------- */

function NumberInputDemo() {
  const [tokens, setTokens] = useState<number | null>(32000);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: 520 }}>
      <NumberInput
        label="Max tokens per run"
        unit="tokens"
        value={tokens}
        onValueChange={setTokens}
        min={1000}
        max={200000}
        step={1000}
        hint="The answer stops here."
      />
      <NumberInput
        label="Budget per run"
        prefix="$"
        defaultValue={25}
        min={0}
        max={100}
        step={5}
        formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
      />
      <NumberInput label="Temperature" defaultValue={0.7} min={0} max={2} step={0.1} size="sm" optional />
      <NumberInput label="Retries" defaultValue={12} min={0} max={5} error="At most 5 retries." />
    </div>
  );
}

/* ---------- registry ---------- */

export const DEMOS_1: Record<string, () => React.ReactNode> = {
  avatar: () => <AvatarDemo />,
  badge: () => <BadgeDemo />,
  breadcrumb: () => <BreadcrumbDemo />,
  button: () => <ButtonDemo />,
  card: () => <CardDemo />,
  "change-summary": () => <ChangeSummaryDemo />,
  checkbox: () => <CheckboxDemo />,
  "code-block": () => <CodeBlockDemo />,
  "color-picker": () => <ColorPickerDemo />,
  "comment-thread": () => <CommentThreadDemo />,
  "context-menu": () => <ContextMenuDemo />,
  "date-picker": () => <DatePickerDemo />,
  "decision-inbox": () => <DecisionInboxDemo />,
  dialog: () => <DialogDemo />,
  "dropdown-menu": () => <DropdownMenuDemo />,
  "email-draft": () => <EmailDraftDemo />,
  "empty-state": () => <EmptyStateDemo />,
  "filter-menu": () => <FilterMenuDemo />,
  "form-field": () => <FormFieldDemo />,
  "hover-card": () => <HoverCardDemo />,
  "icon-button": () => <IconButtonDemo />,
  kbd: () => <KbdDemo />,
  "message-actions": () => <MessageActionsDemo />,
  "notification-stack": () => <NotificationStackDemo />,
  "number-input": () => <NumberInputDemo />,
};
