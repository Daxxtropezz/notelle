"use client";

import { Cloud, Flower2, Gift, Heart, Moon, Sparkles, Star, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";
import type { SharedAppearance } from "@/types/settings";

function ButterflyIcon({ size = 24, strokeWidth = 2, ...props }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 11c-2-4-6-7-9-6-3 2-1 7 4 8-4 1-5 5-2 6 3 1 6-2 7-6" />
      <path d="M12 11c2-4 6-7 9-6 3 2 1 7-4 8 4 1 5 5 2 6-3 1-6-2-7-6" />
      <path d="M12 10v7m-2-8 2 2 2-2" />
    </svg>
  );
}

export const DECORATIONS: Record<SharedAppearance["flyingIcon"], ComponentType<LucideProps>> = {
  heart: Heart,
  star: Star,
  flower: Flower2,
  sparkles: Sparkles,
  moon: Moon,
  cloud: Cloud,
  gift: Gift,
  butterfly: ButterflyIcon,
};

const POSITIONS = [
  { left: 6, top: 10, anim: "float-drift-a" },
  { left: 20, top: 24, anim: "float-drift-b" },
  { left: 34, top: 6, anim: "float-drift-c" },
  { left: 47, top: 16, anim: "float-drift-a" },
  { left: 58, top: 31, anim: "float-drift-b" },
  { left: 74, top: 12, anim: "float-drift-c" },
  { left: 87, top: 24, anim: "float-drift-a" },
  { left: 12, top: 47, anim: "float-drift-b" },
  { left: 27, top: 61, anim: "float-drift-c" },
  { left: 44, top: 49, anim: "float-drift-a" },
  { left: 61, top: 56, anim: "float-drift-b" },
  { left: 79, top: 44, anim: "float-drift-c" },
  { left: 90, top: 58, anim: "float-drift-a" },
  { left: 8, top: 78, anim: "float-drift-b" },
  { left: 23, top: 88, anim: "float-drift-c" },
  { left: 39, top: 76, anim: "float-drift-a" },
  { left: 55, top: 86, anim: "float-drift-b" },
  { left: 71, top: 78, anim: "float-drift-c" },
  { left: 85, top: 89, anim: "float-drift-a" },
  { left: 95, top: 72, anim: "float-drift-b" },
];

export default function FlyingBackground({ appearance }: { appearance: SharedAppearance }) {
  const Decoration = DECORATIONS[appearance.flyingIcon] || Heart;
  return (
    <div className="flying-layer" aria-hidden="true">
      {POSITIONS.map((item, index) => (
        <span
          key={index}
          className="flying-object"
          style={{
            color: appearance.flyingColor,
            left: `${item.left}%`,
            top: `${item.top}%`,
            animationName: item.anim,
            animationDuration: `${13 + (index % 7) * 2.2}s`,
            animationDelay: `${-index * 1.8}s`,
            opacity: 0.12 + (index % 4) * 0.08,
          }}
        >
          <Decoration size={12 + (index % 5) * 7} strokeWidth={1.6} fill={appearance.flyingIcon === "heart" ? "currentColor" : "none"} />
        </span>
      ))}
    </div>
  );
}
