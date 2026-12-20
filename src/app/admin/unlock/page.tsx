import { LockKeyhole } from "lucide-react";
import { requireAdminAccount } from "@/lib/admin";
import { PinForm } from "./pin-form";

export const metadata = { title: "Enter PIN" };

export default async function UnlockPage() {
  const admin = await requireAdminAccount();
  return (
    <div className="mx-auto mt-10 max-w-sm rounded-2xl border border-line bg-surface p-8 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <LockKeyhole className="size-6" />
      </span>
      <h1 className="mt-4 text-2xl font-black tracking-tight">Admin PIN</h1>
      <p className="mt-1.5 text-sm text-dim">Signed in as {admin.email}. Enter your PIN to open the admin panel.</p>
      <PinForm />
    </div>
  );
}
