"use client";

import { useSyncExternalStore } from "react";
import { authClient } from "@/lib/auth-client";

function partOfDay() {
  const h = new Date().getHours();
  return h < 5 ? "Working late" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

const subscribe = () => () => {};

/** "Good morning, Sam": personalised in the browser so the page itself stays cacheable. */
export function Greeting() {
  const { data } = authClient.useSession();
  const hello = useSyncExternalStore(subscribe, partOfDay, () => "Welcome back");
  const first = data?.user.name?.split(" ")[0];
  return (
    <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
      {hello}
      {first ? `, ${first}` : ""}.
    </h1>
  );
}
