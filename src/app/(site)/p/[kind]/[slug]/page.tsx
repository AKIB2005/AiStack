import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Lock } from "lucide-react";
import { allResources, getCategory, getKind, getResource, listResources, type Kind } from "@/content";
import { Logo } from "@/components/logo";
import { absolute, jsonLd, ORGANIZATION } from "@/lib/seo";

/**
 * Public teaser for one item, served to everyone who is not signed in (people,
 * search engines and link-preview bots alike) in place of the full page.
 * Shows what the item is, never its code or content.
 */
export async function generateStaticParams() {
  return (await allResources()).filter((r) => r.featured).map((r) => ({ kind: r.kind, slug: r.slug }));
}

async function load(params: PageProps<"/p/[kind]/[slug]">["params"]) {
  const { kind, slug } = await params;
  const k = getKind(kind);
  const r = k && (await getResource(kind as Kind, slug));
  return k && r ? { k, r, cat: getCategory(k.id, r.category) } : null;
}

export async function generateMetadata({ params }: PageProps<"/p/[kind]/[slug]">): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { k, r, cat } = found;
  const path = `/${r.kind}/${r.slug}`;
  const title = `${r.title}: ${cat?.name ?? k.singular} ${k.singular.toLowerCase()}`;
  const description = `${r.summary} Free on AiStack, the UI stack for AI agents.`;
  const image = { url: `/og/${r.kind}/${r.slug}`, width: 1200, height: 630, alt: `${r.title} on AiStack` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", siteName: "AiStack", title: `${r.title} · AiStack`, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: `${r.title} · AiStack`, description, images: [image.url] },
  };
}

export default async function TeaserPage({ params }: PageProps<"/p/[kind]/[slug]">) {
  const found = await load(params);
  if (!found) notFound();
  const { k, r, cat } = found;
  const path = `/${r.kind}/${r.slug}`;
  const more = (await listResources(k.id, r.category))
    .filter((x) => x.slug !== r.slug)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, 6);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": r.kind === "components" ? "SoftwareSourceCode" : "CreativeWork",
        name: r.title,
        description: r.summary,
        url: absolute(path),
        image: absolute(`/og/${r.kind}/${r.slug}`),
        keywords: r.tags.join(", "),
        genre: cat?.name,
        isAccessibleForFree: true,
        publisher: ORGANIZATION,
        ...(r.kind === "components" ? { programmingLanguage: "TypeScript", runtimePlatform: "React" } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AiStack", item: absolute("/") },
          { "@type": "ListItem", position: 2, name: k.name, item: absolute(`/${k.id}`) },
          ...(cat ? [{ "@type": "ListItem", position: 3, name: cat.name, item: absolute(`/${k.id}/category/${cat.id}`) }] : []),
          { "@type": "ListItem", position: cat ? 4 : 3, name: r.title, item: absolute(path) },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <header className="border-b border-line bg-surface/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Logo href="/" />
          <Link href={`/login?next=${encodeURIComponent(path)}`} className="inline-flex h-10 items-center rounded-xl bg-fg px-4 text-sm font-semibold text-bg hover:opacity-90">
            Sign in
          </Link>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-subtle">
          <span>{k.name}</span>
          {cat && (
            <>
              <span>/</span>
              <span>{cat.name}</span>
            </>
          )}
        </nav>
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{r.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-dim">{r.summary}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/og/${r.kind}/${r.slug}`}
            alt={`${r.title} on AiStack`}
            width={1200}
            height={630}
            className="w-full rounded-2xl border border-line"
          />
          <div className="flex flex-col justify-center rounded-2xl border border-line bg-surface p-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Lock className="size-5" />
            </span>
            <h2 className="mt-4 text-xl font-bold">Sign in to see the {k.singular.toLowerCase()}</h2>
            <p className="mt-1.5 text-sm text-dim">
              {r.kind === "components"
                ? "Live preview, full source, docs and the one-line install command."
                : "The full content, one-line install, and a copy button."}{" "}
              Free with Google or GitHub.
            </p>
            <Link
              href={`/login?next=${encodeURIComponent(path)}`}
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] px-5 text-sm font-semibold text-white"
            >
              Continue for free <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {more.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold">More {cat?.name ?? k.name}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link href={`/${m.kind}/${m.slug}`} className="block rounded-xl border border-line bg-surface p-4 hover:border-subtle">
                    <span className="font-semibold">{m.title}</span>
                    <span className="mt-0.5 block line-clamp-1 text-sm text-dim">{m.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
