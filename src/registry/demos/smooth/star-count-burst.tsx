"use client";

import { avatarSrc } from "@/registry/aistack/smooth/scene-art";
import StarCountBurst from "@/registry/aistack/smooth/star-count-burst";
import { useState } from "react";

const stargazers = ["Maya Chen", "Leo Park", "Sara Lind", "Omar Haddad", "Nina Rossi"].map(
  (name) => ({ avatar_url: avatarSrc(name), html_url: "#", login: name.split(" ")[0].toLowerCase() })
);

export default function StarCountBurstDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <StarCountBurst key={run} maxAvatars={5} showAvatars starCount={12480} stargazers={stargazers} />
      <button
        className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent"
        onClick={() => setRun((r) => r + 1)}
        type="button"
      >
        Replay
      </button>
    </div>
  );
}
