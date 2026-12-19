/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import Marquee from "@/registry/aistack/anim/marquee";
import { cn } from "@/lib/utils";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const images: { src: string; alt: string; className?: string }[] = [
  {
    src: scene(0),
    alt: "Image 1",
  },
  {
    src: scene(1),
    alt: "Image 3",
  },
  {
    src: scene(2),
    alt: "Image 2",
  },
  {
    src: scene(3),
    alt: "Image 4",
  },
  {
    src: scene(4),
    alt: "Image 5",
  },
];

const placeholderChildren = (
  /* Marquee is optional and can be replaced with a different component like video. */
  <Marquee className="absolute inset-0 [--gap:2px]" applyMask={false} pauseOnHover>
    {images.map((image, index) => (
      /* Use `next/image` and remove the line below. */
      /* eslint-disable-next-line @next/next/no-img-element */
      <img key={`image_${index}`} {...image} alt={image.alt ?? ""} />
    ))}
  </Marquee>
);

export default function ShapeShifter({
  prefix = "Shape",
  suffix = "Shifter",
  className,
  containerClassName,
  children,
}: {
  className?: string;
  containerClassName?: string;
  children?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group/shifter flex min-h-96 w-full min-w-fit flex-col items-center justify-center gap-3 text-[22px] font-semibold tracking-tight text-foreground transition-all sm:flex-row",
        containerClassName,
      )}
    >
      <div>{prefix}</div>
      <div
        className={cn(
          "relative animate-[shape-shift] overflow-hidden bg-foreground p-0 transition-all ease-in-out direction-alternate repeat-infinite group-hover/shifter:[animation-play-state:paused]",
          className,
        )}
        // Magic number based on length of images.
        style={{ animationDuration: "8s" }}
      >
        {children ?? placeholderChildren}
      </div>
      <div>{suffix}</div>
    </div>
  );
}
