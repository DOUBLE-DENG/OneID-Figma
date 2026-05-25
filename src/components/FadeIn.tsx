"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

type Direction = "up" | "down" | "none";

interface FadeInProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  /** 进入方向（up = 从下往上浮，down = 从上往下落） */
  direction?: Direction;
  /** 起始位移距离 px */
  distance?: number;
  /** 延迟（秒） */
  delay?: number;
  /** 时长（秒），默认 0.5 */
  duration?: number;
}

/**
 * 入场动画包装器：透明度 + 位移
 * 用法：<FadeIn direction="up" delay={0.1}>...</FadeIn>
 */
export function FadeIn({
  children,
  direction = "up",
  distance = 16,
  delay = 0,
  duration = 0.5,
  ...rest
}: FadeInProps) {
  const y = direction === "up" ? distance : direction === "down" ? -distance : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // ease-out-expo，进场更利落
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
