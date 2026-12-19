"use client";

import {
  ImageComparison,
  ImageComparisonImage,
  ImageComparisonSlider,
} from "@/registry/aistack/motion/image-comparison";

function scene(dark: boolean) {
  const bg = dark ? "#0b1020" : "#e0f2fe";
  const sun = dark ? "#f8fafc" : "#fbbf24";
  const hill1 = dark ? "#1e293b" : "#86efac";
  const hill2 = dark ? "#334155" : "#22c55e";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="${bg}"/><circle cx="240" cy="60" r="26" fill="${sun}"/><path d="M0 150 Q80 90 160 140 T320 120 V200 H0Z" fill="${hill1}"/><path d="M0 175 Q100 130 200 170 T320 160 V200 H0Z" fill="${hill2}"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function ImageComparisonDemo() {
  return (
    <ImageComparison className="aspect-16/10 w-full max-w-md rounded-lg border border-border">
      <ImageComparisonImage src={scene(true)} alt="Landscape at night" position="left" />
      <ImageComparisonImage src={scene(false)} alt="Landscape by day" position="right" />
      <ImageComparisonSlider className="bg-white" />
    </ImageComparison>
  );
}
