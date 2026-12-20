import { BackButton } from "@/components/back-button";
import { getKind, KINDS, type Kind } from "@/content";
import { requireAdmin } from "@/lib/admin";
import { PageHeader } from "../../_components/ui";
import { ResourceForm } from "../resource-form";

export const metadata = { title: "Add resource" };

export default async function NewResourcePage({ searchParams }: PageProps<"/admin/resources/new">) {
  await requireAdmin();
  const k = (await searchParams).kind;
  const kind: Kind = KINDS.some((x) => x.id === k) ? (k as Kind) : "prompts";
  return (
    <>
      <BackButton fallbackHref="/admin/resources" label="Resources" />
      <PageHeader title="Add resource" description="Publish a prompt, skill, subagent, rule set or HTML/CSS element without a deploy." />
      <ResourceForm
        mode="create"
        initial={{ kind, slug: "", title: "", summary: "", category: getKind(kind)!.categories[0].id, tags: [], featured: false, published: true, data: {} }}
      />
    </>
  );
}
