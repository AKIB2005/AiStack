"use client";

import {
  WebPreview,
  WebPreviewBody,
  WebPreviewConsole,
  WebPreviewNavigation,
  WebPreviewNavigationButton,
  WebPreviewUrl,
} from "@/registry/aistack/agent-kit/web-preview";
import { ArrowLeftIcon, ArrowRightIcon, RefreshCcwIcon } from "lucide-react";
import { useState } from "react";

const page = (title: string, body: string) => `<!doctype html><html><body style="margin:0;font-family:system-ui,sans-serif;background:#fafafa;color:#111">
<div style="padding:28px">
<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#888">Generated app</div>
<h1 style="margin:6px 0 10px;font-size:26px">${title}</h1>
<p style="margin:0 0 18px;color:#555;max-width:360px;line-height:1.5">${body}</p>
<a style="display:inline-block;background:#111;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none;font-size:14px">Get started</a>
</div></body></html>`;

const PAGES: Record<string, string> = {
  "localhost:3000/": page("Plan your week in minutes", "A tiny planner the agent just scaffolded. Edit the URL to /pricing to see another route."),
  "localhost:3000/pricing": page("Simple pricing", "Free for personal use. Teams pay $8 per seat, billed monthly."),
};

const notFound = page("404", "This route has not been generated yet.");

const logs = [
  { level: "log" as const, message: "Compiled / in 412ms", timestamp: new Date(2025, 0, 1, 9, 30, 2) },
  { level: "warn" as const, message: "Image is missing an alt attribute", timestamp: new Date(2025, 0, 1, 9, 30, 4) },
  { level: "error" as const, message: "GET /favicon.ico 404", timestamp: new Date(2025, 0, 1, 9, 30, 5) },
];

export default function WebPreviewDemo() {
  const [url, setUrl] = useState("localhost:3000/");
  const [history, setHistory] = useState<string[]>(["localhost:3000/"]);
  const [index, setIndex] = useState(0);
  const [reloads, setReloads] = useState(0);

  const go = (next: string) => {
    setUrl(next);
    setHistory((h) => [...h.slice(0, index + 1), next]);
    setIndex((i) => i + 1);
  };

  return (
    <WebPreview
      className="w-full max-w-xl"
      defaultUrl={url}
      key={`${url}-${index}`}
      onUrlChange={go}
      style={{ height: 360 }}
    >
      <WebPreviewNavigation>
        <WebPreviewNavigationButton
          disabled={index === 0}
          onClick={() => {
            setIndex(index - 1);
            setUrl(history[index - 1]);
          }}
          tooltip="Go back"
        >
          <ArrowLeftIcon className="size-4" />
        </WebPreviewNavigationButton>
        <WebPreviewNavigationButton
          disabled={index >= history.length - 1}
          onClick={() => {
            setIndex(index + 1);
            setUrl(history[index + 1]);
          }}
          tooltip="Go forward"
        >
          <ArrowRightIcon className="size-4" />
        </WebPreviewNavigationButton>
        <WebPreviewNavigationButton onClick={() => setReloads((r) => r + 1)} tooltip="Reload">
          <RefreshCcwIcon className="size-4" />
        </WebPreviewNavigationButton>
        <WebPreviewUrl />
      </WebPreviewNavigation>
      <WebPreviewBody key={reloads} srcDoc={PAGES[url] ?? notFound} />
      <WebPreviewConsole logs={logs} />
    </WebPreview>
  );
}
