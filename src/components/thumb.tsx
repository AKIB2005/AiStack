import { hash, cn } from "@/lib/utils";
import { Icon } from "@/lib/icons";

/**
 * A generated cover for items we cannot screenshot or embed: soft gradient
 * and a dot grid, coloured by the slug so every item looks a little different.
 */
export function Thumb({ seed, icon, className, label }: { seed: string; icon: string; className?: string; label?: string }) {
  const h = hash(seed);
  const hue = h % 360;
  const hue2 = (hue + 40 + (h % 80)) % 360;
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{
        background: `radial-gradient(120% 90% at ${h % 100}% 0%, hsl(${hue} 85% 70% / .55), transparent 60%), radial-gradient(90% 90% at 100% 100%, hsl(${hue2} 85% 65% / .45), transparent 60%), var(--surface-2)`,
      }}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)", backgroundSize: "14px 14px" }}
      />
      <div className="relative flex flex-col items-center gap-2">
        <span className="flex size-11 items-center justify-center rounded-2xl border border-white/40 bg-white/70 shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/40">
          <Icon name={icon} className="size-5 text-fg" />
        </span>
        {label && <span className="font-mono text-[11px] text-muted">{label}</span>}
      </div>
    </div>
  );
}
