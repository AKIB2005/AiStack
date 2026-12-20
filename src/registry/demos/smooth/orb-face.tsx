"use client";

import AIOrbFace, {
  useOrbFaceTurn,
} from "@/registry/aistack/smooth/orb-face";

export default function AIOrbFaceDemo() {
  const turn = useOrbFaceTurn();
  const pose = turn.pose ?? "idle";

  return (
    <div className="grid min-h-56 w-full place-items-center">
      <button
        aria-label={turn.playing ? "Stop agent turn" : "Play agent turn"}
        className="focus-visible:ring-[3px] focus-visible:ring-ring/80 grid cursor-pointer place-items-center rounded-full outline-none"
        onClick={turn.playing ? turn.stop : turn.play}
        type="button"
      >
        <AIOrbFace gaze pose={pose} />
      </button>
      <span className="sr-only" role="status">
        Agent is {pose}
      </span>
    </div>
  );
}
