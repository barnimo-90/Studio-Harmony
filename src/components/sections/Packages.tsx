"use client";

import { SquishyPricing } from "@/components/ui/squishy-pricing";

const packages = [
  {
    label: "Vocal Recording",
    monthlyPrice: "₹999",
    description: "Perfect for artists needing high-quality vocal tracking with a professional sound engineer.",
    cta: "Book Session",
    background: "bg-indigo-500 dark:bg-indigo-600",
    bgType: 1 as const,
  },
  {
    label: "Song Production",
    monthlyPrice: "₹2999",
    description: "Full beat production, vocal recording, mixing, mastering, and full commercial rights.",
    cta: "Start Project",
    background: "bg-purple-500 dark:bg-purple-600",
    bgType: 2 as const,
  },
  {
    label: "Podcast Starter",
    monthlyPrice: "₹4999",
    description: "4 episode bundle with 3-camera setup, Shure SM7B mics, basic editing, and audio mastering.",
    cta: "Book Studio",
    background: "bg-emerald-500 dark:bg-emerald-600",
    bgType: 1 as const,
  },
  {
    label: "Music Video",
    monthlyPrice: "₹9999",
    description: "4K cinematic filming, concept storyboard, professional color grading, and VFX.",
    cta: "Consultation",
    background: "bg-pink-500 dark:bg-pink-600",
    bgType: 3 as const,
  },
];

export default function Packages() {
  return (
    <div id="pricing">
      <SquishyPricing cards={packages} />
    </div>
  );
}
