/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableFoot,
  TableHead,
  TableHeaderCell,
  TableRoot,
  TableRow,
} from "@/registry/aistack/dash/dashboard-table";

const rows = [
  { region: "North America", status: "Live", orders: 1840, revenue: 92400 },
  { region: "Europe", status: "Live", orders: 1325, revenue: 71250 },
  { region: "Asia Pacific", status: "Live", orders: 988, revenue: 48900 },
  { region: "Latin America", status: "Paused", orders: 312, revenue: 14320 },
];
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function DashboardTableDemo() {
  return (
    <TableRoot className="w-full max-w-lg">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Region</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell className="text-right">Orders</TableHeaderCell>
            <TableHeaderCell className="text-right">Revenue</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.region}>
              <TableCell className="font-medium text-gray-900 dark:text-gray-50">{r.region}</TableCell>
              <TableCell>
                <span
                  className={
                    "inline-flex rounded-md px-2 py-0.5 text-xs font-medium " +
                    (r.status === "Live"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400")
                  }
                >
                  {r.status}
                </span>
              </TableCell>
              <TableCell className="text-right tabular-nums">{r.orders.toLocaleString("en-US")}</TableCell>
              <TableCell className="text-right tabular-nums">{usd(r.revenue)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFoot>
          <TableRow>
            <TableHeaderCell colSpan={2} scope="row">Total</TableHeaderCell>
            <TableHeaderCell className="text-right">4,465</TableHeaderCell>
            <TableHeaderCell className="text-right">{usd(226870)}</TableHeaderCell>
          </TableRow>
        </TableFoot>
      </Table>
    </TableRoot>
  );
}
