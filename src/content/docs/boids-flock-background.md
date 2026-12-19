### When to use

- A canvas flocking simulation with separation, alignment and cohesion that parts around your cursor like a school of fish.

### Usage

```tsx
import BoidsEcosystem from "@/components/ui/boids-flock-background";

export function Example() {
  return (
    <div className="h-96 w-full [--boid-1:#57534e] [--boid-2:#d97706] [--boid-3:#2563eb] [--boid-4:#e11d48] [--boids-bg:#f4f2ed] dark:[--boid-1:#f5f5f4] dark:[--boid-2:#fde68a] dark:[--boid-3:#93c5fd] dark:[--boid-4:#fca5a5] dark:[--boids-bg:#0b0b12]">
      <BoidsEcosystem
        count={140}
        cursorRadius={110}
        background="var(--boids-bg)"
        palette={[
          "var(--boid-1)",
          "var(--boid-2)",
          "var(--boid-3)",
          "var(--boid-4)",
        ]}
      >
        <h3 className="pointer-events-none text-center text-xl font-semibold tracking-tight text-zinc-800/90 dark:text-white/90">
          Move your cursor — watch the flock part.
        </h3>
      </BoidsEcosystem>
    </div>
  );
}
```
