import * as React from "react";

type IconNode = readonly (readonly [string, Record<string, string | number>])[];

export interface HugeiconProps extends Omit<
  React.SVGProps<SVGSVGElement>,
  "strokeWidth"
> {
  icon: IconNode;
  size?: number | string;
  strokeWidth?: number;
}

/** Renders an icon object from @hugeicons/core-free-icons as an inline SVG. */
export function HugeiconsIcon({
  icon,
  size = 24,
  strokeWidth = 1.5,
  color = "currentColor",
  ...props
}: HugeiconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      {icon.map(([tag, attrs], i) => {
        const { key: _key, ...rest } = attrs;
        void _key;
        const filled = { ...rest } as Record<string, string | number>;
        if (filled.stroke === "currentColor") filled.stroke = color;
        if (filled.fill === "currentColor") filled.fill = color;
        if ("strokeWidth" in filled) filled.strokeWidth = strokeWidth;
        return React.createElement(tag, { key: i, ...filled });
      })}
    </svg>
  );
}
