import { requireAdmin } from "@/lib/admin";
import { PageHeader } from "../_components/ui";
import { adminCatalog } from "../resources/data";
import { TrashList } from "./trash-list";

export const metadata = { title: "Recycle bin" };

export default async function TrashPage() {
  await requireAdmin();
  const items = (await adminCatalog())
    .filter((i) => i.deletedAt)
    .sort((a, b) => (b.deletedAt ?? "").localeCompare(a.deletedAt ?? ""));
  return (
    <>
      <PageHeader
        title="Recycle bin"
        count={items.length}
        description="Deleted resources wait here, off the site. Restore one to put it back as it was, or delete it for good."
      />
      <TrashList items={items} />
    </>
  );
}
