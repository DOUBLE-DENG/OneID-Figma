"use client";

import type { LucideIcon } from "lucide-react";
import { useId } from "react";

/**
 * ShimmerIcon - 给 lucide stroke 图标加上彩色渐变 stroke + 循环扫光动画
 * 实现：用 SVG <linearGradient> 替换图标 stroke，然后 animate gradient stop 颜色循环
 */
export function ShimmerIcon({
  icon: Icon,
  className,
  size = 14,
  duration = 4,
}: {
  icon: LucideIcon;
  className?: string;
  size?: number;
  duration?: number;
}) {
  const id = useId().replace(/:/g, "");
  const gradId = `shimmer-grad-${id}`;

  return (
    <span className={className} style={{ display: "inline-flex", width: size, height: size }}>
      {/* SVG defs 注入彩色渐变 */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#498FFF">
              <animate
                attributeName="stop-color"
                values="#498FFF;#A855F7;#FF7A7A;#FFBC74;#498FFF"
                dur={`${duration}s`}
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="50%" stopColor="#FF7A7A">
              <animate
                attributeName="stop-color"
                values="#FF7A7A;#FFBC74;#498FFF;#A855F7;#FF7A7A"
                dur={`${duration}s`}
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="#FFBC74">
              <animate
                attributeName="stop-color"
                values="#FFBC74;#498FFF;#A855F7;#FF7A7A;#FFBC74"
                dur={`${duration}s`}
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>
        </defs>
      </svg>
      <Icon
        size={size}
        style={{ stroke: `url(#${gradId})` }}
        strokeWidth={2}
      />
    </span>
  );
}
