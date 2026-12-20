"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Ban, Download, LogOut, ShieldCheck, ShieldOff, Trash2, Undo2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { banUser, deleteUser, revokeSession, revokeSessions, setUserRole, unbanUser } from "../../actions";
import { Btn, Field, Select, TextInput } from "../../_components/fields";
import { report } from "../../resources/resource-table";

interface Props {
  id: string;
  email: string;
  role: string;
  banned: boolean;
  self: boolean;
}

export function UserActions({ id, email, role, banned, self }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [dialog, setDialog] = useState<"ban" | "delete" | null>(null);
  const [reason, setReason] = useState("");
  const [days, setDays] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");

  const run = (fn: () => Promise<Parameters<typeof report>[0]>, after?: () => void) =>
    start(async () => {
      if (report(await fn())) {
        setDialog(null);
        if (after) after();
        else router.refresh();
      }
    });

  return (
    <>
      <a href={`/admin/export/user?id=${encodeURIComponent(id)}`} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold hover:border-brand hover:text-brand">
        <Download className="size-4" /> Export data
      </a>
      {!self && (
        <>
          {role === "admin" ? (
            <Btn disabled={pending} onClick={() => confirm("Remove admin rights from this user?") && run(() => setUserRole(id, "user"))}>
              <ShieldOff className="size-4" /> Remove admin
            </Btn>
          ) : (
            <Btn disabled={pending} onClick={() => confirm("Give this user full admin access?") && run(() => setUserRole(id, "admin"))}>
              <ShieldCheck className="size-4" /> Make admin
            </Btn>
          )}
          <Btn disabled={pending} onClick={() => run(() => revokeSessions(id))}>
            <LogOut className="size-4" /> Sign out everywhere
          </Btn>
          {banned ? (
            <Btn disabled={pending} onClick={() => run(() => unbanUser(id))}>
              <Undo2 className="size-4" /> Lift ban
            </Btn>
          ) : (
            <Btn disabled={pending} onClick={() => setDialog("ban")} className="text-red-600 hover:border-red-500 hover:text-red-600">
              <Ban className="size-4" /> Ban
            </Btn>
          )}
          <Btn variant="danger" disabled={pending} onClick={() => setDialog("delete")}>
            <Trash2 className="size-4" /> Delete
          </Btn>
        </>
      )}

      <Dialog open={dialog === "ban"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Ban {email}?</DialogTitle>
            <DialogDescription>They are signed out everywhere and can&apos;t sign in until the ban ends or you lift it.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Field label="Reason" hint="Shown to the user when they try to sign in.">
              <TextInput value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Scraping the catalog" maxLength={300} />
            </Field>
            <Field label="Length">
              <Select value={days} onChange={(e) => setDays(e.target.value)}>
                <option value="">Until I lift it</option>
                <option value="1">1 day</option>
                <option value="7">7 days</option>
                <option value="30">30 days</option>
                <option value="365">1 year</option>
              </Select>
            </Field>
            <div className="flex justify-end gap-2">
              <Btn variant="ghost" onClick={() => setDialog(null)}>
                Cancel
              </Btn>
              <Btn variant="danger" disabled={pending} onClick={() => run(() => banUser(id, reason, days ? Number(days) : null))}>
                Ban user
              </Btn>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === "delete"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete this account?</DialogTitle>
            <DialogDescription>
              This deletes the user, their sign-ins, sessions, likes, saves and activity. It can&apos;t be undone. They can sign up again later unless you ban them first.
            </DialogDescription>
          </DialogHeader>
          <Field label={`Type ${email} to confirm`}>
            <TextInput value={confirmEmail} onChange={(e) => setConfirmEmail(e.target.value)} autoComplete="off" />
          </Field>
          <div className="flex justify-end gap-2">
            <Btn variant="ghost" onClick={() => setDialog(null)}>
              Cancel
            </Btn>
            <Btn
              variant="danger"
              disabled={pending || confirmEmail.trim().toLowerCase() !== email.toLowerCase()}
              onClick={() => run(() => deleteUser(id, confirmEmail), () => router.push("/admin/users"))}
            >
              Delete for good
            </Btn>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function EndSessionButton({ userId, sessionId }: { userId: string; sessionId: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <Btn
      variant="ghost"
      className="h-7 px-2 text-xs"
      disabled={pending}
      onClick={() =>
        start(async () => {
          if (report(await revokeSession(userId, sessionId))) router.refresh();
        })
      }
    >
      End session
    </Btn>
  );
}
