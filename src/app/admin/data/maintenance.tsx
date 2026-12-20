"use client";

import { useState, useTransition } from "react";
import { purgeEvents, purgeExpiredSessions, refreshCatalog } from "../actions";
import { Btn, Select } from "../_components/fields";
import { report } from "../resources/resource-table";
import { useRouter } from "next/navigation";

export function Maintenance() {
  const router = useRouter();
  const [days, setDays] = useState("180");
  const [pending, start] = useTransition();
  const run = (fn: () => ReturnType<typeof refreshCatalog>) =>
    start(async () => {
      if (report(await fn())) router.refresh();
    });

  return (
    <ul className="divide-y divide-line">
      <li className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-sm font-semibold">Refresh the catalog</p>
          <p className="text-xs text-dim">Re-read hidden, edited and added items on every page. Only needed after editing the tables by hand.</p>
        </div>
        <Btn disabled={pending} onClick={() => run(refreshCatalog)}>
          Refresh
        </Btn>
      </li>
      <li className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-sm font-semibold">Delete old activity</p>
          <p className="text-xs text-dim">Removes view and copy events older than the period you pick. Likes and saves are kept.</p>
        </div>
        <div className="flex items-center gap-2">
          <Select aria-label="Older than" value={days} onChange={(e) => setDays(e.target.value)} className="w-auto">
            <option value="30">Older than 30 days</option>
            <option value="90">Older than 90 days</option>
            <option value="180">Older than 6 months</option>
            <option value="365">Older than 1 year</option>
          </Select>
          <Btn
            variant="danger"
            disabled={pending}
            onClick={() => confirm(`Delete activity events older than ${days} days?`) && run(() => purgeEvents(Number(days)))}
          >
            Delete
          </Btn>
        </div>
      </li>
      <li className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-sm font-semibold">Clean up expired sessions</p>
          <p className="text-xs text-dim">Deletes sign-in sessions that have already expired. Nobody gets signed out.</p>
        </div>
        <Btn disabled={pending} onClick={() => run(purgeExpiredSessions)}>
          Clean up
        </Btn>
      </li>
    </ul>
  );
}
