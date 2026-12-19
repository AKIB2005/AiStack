"use client";

import ExpenseTracker, {
  spendingTrackerProps,
} from "@/registry/aistack/anim/expense-tracker-widget";

export default function ExpenseTrackerWidgetDemo() {
  return <ExpenseTracker {...spendingTrackerProps} />;
}
