import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The rules for using AiStack, including the ban on scraping, redistribution and AI training.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "20 December 2026";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-line bg-surface/80">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo href="/" />
        </div>
      </header>
      <main id="main" className="mx-auto max-w-3xl px-4 py-12 text-[15px] leading-7 text-dim [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-fg [&_li]:mt-1.5 [&_strong]:text-fg [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="text-4xl font-black tracking-tight text-fg">Terms of Use</h1>
        <p className="mt-2 text-sm text-subtle">Last updated {UPDATED}</p>

        <p className="mt-6">
          These terms apply to everyone who uses AiStack at {SITE.url} (the &ldquo;Service&rdquo;), including its website, MCP server, registry and install
          endpoints, and to any software, crawler or AI system acting for them. By using the Service you agree to them.
        </p>

        <h2>1. What you may do</h2>
        <ul>
          <li>Browse the catalog, save and share items, and install individual items into your own projects, including commercial ones.</li>
          <li>Connect a coding agent to the AiStack MCP server so it can find and install individual items for you, within the rate limits.</li>
          <li>Use, modify and ship the code of an item you installed, under that item&rsquo;s license.</li>
        </ul>

        <h2>2. What you may not do</h2>
        <ul>
          <li>
            <strong>No scraping or bulk collection.</strong> Do not crawl, scrape, mirror, cache or download the catalog, its pages, its install files or its API in bulk, by
            any automated means, or bypass rate limits, sign-in or other access controls.
          </li>
          <li>
            <strong>No redistribution of the catalog.</strong> Do not republish, resell or offer the AiStack catalog, its descriptions, documentation, demos, curation,
            categories or collections of its items, in whole or in substantial part, as or within another library, registry, website, dataset or product.
          </li>
          <li>
            <strong>No AI training.</strong> Do not use any content from the Service to train, fine-tune, evaluate or ground machine-learning models, or to build datasets for
            them. Text and data mining rights are expressly reserved under Article 4 of the EU Directive 2019/790 and signalled through robots.txt, ai.txt, TDMRep and
            HTTP headers.
          </li>
          <li>
            <strong>No impersonation.</strong> Do not use the AiStack name or logo, or present copied content as AiStack or as endorsed by AiStack.
          </li>
        </ul>

        <h2>3. Ownership and licenses</h2>
        <p className="mt-3">
          The AiStack name, logo, website design, written content, and the selection, arrangement and curation of the catalog belong to AiStack and are protected by
          copyright and database rights. They are not licensed to you except as these terms allow.
        </p>
        <p className="mt-3">
          The code of each item is licensed as stated in its files. Items AiStack wrote are MIT licensed. Some items are based on open-source projects; their original
          license notices are kept in the files and in the project&rsquo;s third-party notices, and those licenses continue to apply to that code. Nothing in these terms
          limits rights an open-source license grants you for code you installed.
        </p>

        <h2>4. Accounts</h2>
        <p className="mt-3">
          You sign in with Google or GitHub. We store your name, email, avatar and the items you like and save, only to run the Service. You can ask us to delete your
          account at any time.
        </p>

        <h2>5. Enforcement</h2>
        <p className="mt-3">
          We may rate-limit, block or suspend access that breaks these terms, and may take legal action against systematic scraping, redistribution or AI training on
          the Service&rsquo;s content.
        </p>

        <h2>6. No warranty</h2>
        <p className="mt-3">
          The Service and all items are provided &ldquo;as is&rdquo;, without warranty of any kind. Review code before you use it. To the extent the law allows, AiStack is not
          liable for any damages arising from use of the Service or its items.
        </p>

        <h2>7. Changes</h2>
        <p className="mt-3">We may update these terms. The date above shows the latest version; continued use means you accept it.</p>
      </main>
    </div>
  );
}
