"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Slide = {
  avatars: { type: "app" | "user"; src?: string; fallback?: string; color?: string }[];
  title: string;
  subtitle: string;
  cta: string;
};

const SLIDES: Slide[] = [
  {
    avatars: [
      { type: "app", src: "/icons/codebuddy.png" },
      { type: "app", src: "/icons/meeting.png" },
    ],
    title: "您有 2 个应用",
    subtitle: "即将到期，建议您前往查看",
    cta: "去看看",
  },
  {
    avatars: [
      { type: "user", fallback: "W", color: "#BBD3FB" },
      { type: "user", fallback: "L", color: "#E9ECF1" },
      { type: "user", fallback: "Z", color: "#67DBB3" },
    ],
    title: "您有 3 位新加入成员",
    subtitle: "等待审批中，快去审批吧",
    cta: "去审批",
  },
];

const slideVariants = {
  enter: { y: 18, opacity: 0 },
  center: { y: 0, opacity: 1 },
  exit: { y: -18, opacity: 0 },
};

export function AppBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current && !dismissed) {
        setIndex((i) => (i + 1) % SLIDES.length);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  const slide = SLIDES[index];

  return (
    <div className="w-full flex justify-start">
      <div
        className="relative flex w-1/2 items-center rounded-2xl border border-[#F0F3F4] bg-white px-4 py-3 cursor-pointer shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-[#C8CDD5] hover:shadow-[0_6px_20px_rgba(0,0,0,0.09)] hover:scale-[1.016] transition-all duration-200 ease-out"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        {/*
         * 固定 h-8 高度 + overflow-hidden：
         * 防止 AnimatePresence 切换瞬间内容为空导致容器高度塌陷，
         * 塌陷会让卡片高度骤降，触发浏览器 mouseleave，重置 hover 状态。
         * mode="sync" 使 exit/enter 同时进行，不存在空帧。
         */}
        <div className="relative w-full h-8 overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0 flex items-center gap-4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.34, 1.2, 0.64, 1] }}
              style={{ pointerEvents: "none" }}
            >
              {/* 头像堆叠 */}
              <div className="flex items-center -space-x-3 shrink-0">
                {slide.avatars.map((a, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center size-8 shrink-0 rounded-full border-2 border-white overflow-hidden"
                    style={{
                      zIndex: slide.avatars.length - i,
                      backgroundColor: a.type === "app" ? "#F7F8FB" : a.color,
                    }}
                  >
                    {a.type === "app" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={a.src} alt="" width={20} height={20} className="object-contain" />
                    ) : (
                      <span className="text-[11px] font-medium" style={{ color: "#222" }}>
                        {a.fallback}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* 文字 */}
              <div className="flex-1 min-w-0 text-start">
                <p className="text-sm leading-none">
                  <span className="font-bold">{slide.title}</span>
                  <span className="text-muted-foreground ml-1">{slide.subtitle}</span>
                </p>
              </div>

              {/* 按钮 */}
              <div
                className="flex flex-row-reverse items-center gap-2 shrink-0"
                style={{ pointerEvents: "auto" }}
              >
                <button className="inline-flex items-center justify-center text-sm font-medium bg-foreground text-background hover:bg-foreground/80 h-8 px-4 rounded-full transition-colors duration-100 whitespace-nowrap">
                  {slide.cta}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDismissed(true);
                  }}
                  className="inline-flex items-center justify-center text-sm font-medium text-muted-foreground hover:bg-black/[0.06] hover:text-foreground h-8 px-3 rounded-full transition-colors duration-100 whitespace-nowrap"
                >
                  忽略
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
