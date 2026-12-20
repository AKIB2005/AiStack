import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { themeScript } from "@/components/theme-toggle";
import { SITE } from "@/lib/utils";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: the UI stack for AI agents`, template: `%s · ${SITE.name}` },
  description: `${SITE.tagline} Install anything with one command, or let your agent do it through MCP.`,
  applicationName: SITE.name,
  keywords: ["React components", "shadcn", "AI agents", "Claude skills", "subagents", "Cursor rules", "CLAUDE.md", "prompts", "MCP", "UI library", "Tailwind"],
  authors: [{ name: "AiStack" }],
  creator: "AiStack",
  publisher: "AiStack",
  category: "technology",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  other: { robots: "noai, noimageai", "tdm-reservation": "1" },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    title: `${SITE.name}: the UI stack for AI agents`,
    description: SITE.tagline,
    images: [{ url: "/og", width: 1200, height: 630, alt: "AiStack" }],
  },
  twitter: { card: "summary_large_image", title: `${SITE.name}: the UI stack for AI agents`, description: SITE.tagline, images: ["/og"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
