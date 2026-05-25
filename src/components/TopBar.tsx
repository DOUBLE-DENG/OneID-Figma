"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Briefcase, Grid2X2, HelpCircle, RotateCcw, Home, Layers } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

/**
 * Smart hide-on-scroll 顶栏
 * - 通栏样式（保持上一版的全宽 + 毛玻璃感）
 * - 向下滚 → 上滑消失
 * - 向上滚 → 弹性回弹
 * - 接近顶部时强制显示
 */
export function TopBar() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;

        // 顶部 32px 内：始终显示
        if (y < 32) {
          setHidden(false);
        }
        // 向下滚 + 滚出 hero 后：隐藏（阈值 4px 防抖）
        else if (delta > 4 && y > 80) {
          setHidden(true);
        }
        // 向上滚（>4px）：显示
        else if (delta < -4) {
          setHidden(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: hidden ? -56 : 0, opacity: 1 }}
      transition={{
        y: {
          duration: hidden ? 0.3 : 0.45,
          ease: hidden ? [0.4, 0, 1, 1] : [0.34, 1.56, 0.64, 1],
        },
        opacity: { duration: 0.4, ease: "easeOut" },
      }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full",
        "h-14",
        "bg-[#F7F8FB]/60 backdrop-blur-md backdrop-saturate-150",
        "border-b border-[#F0F3F4]",
      )}
    >
      <div className="h-full w-full px-4 sm:px-6 lg:px-5 flex items-center justify-between">
        {/* 左：Logo + 导航 */}
        <div className="flex items-center gap-3 sm:gap-8 min-w-0">
          <a className="flex items-center cursor-pointer flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/oneid-logo.svg"
              alt="OneID"
              className="h-5 w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-1 text-[14px]">
            <NavItem active>
              <Home className="h-3.5 w-3.5" />
              总览
            </NavItem>
            <NavItem>
              <Layers className="h-3.5 w-3.5" />
              应用管理
              <ChevronDown className="h-3.5 w-3.5 ml-0.5" />
            </NavItem>
          </nav>
        </div>

        {/* 右：CTA + 头像 */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[14px] tracking-[-0.224px] text-ink/80 hover:bg-black/[0.04] hover:text-ink transition-colors">
            <RotateCcw className="h-3.5 w-3.5" />
            返回旧版
          </button>
          <div className="w-px h-4 bg-[#E4E7EC] mx-0.5" />
          <button className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[14px] tracking-[-0.224px] text-ink/80 hover:bg-black/[0.04] hover:text-ink transition-colors">
            <Briefcase className="h-3.5 w-3.5" />
            企业管理
          </button>
          <button className="h-8 w-8 rounded-md flex items-center justify-center text-ink/80 hover:bg-black/[0.04] hover:text-ink transition-colors">
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
          <button className="h-8 w-8 rounded-md flex items-center justify-center text-ink/80 hover:bg-black/[0.04] hover:text-ink transition-colors">
            <Grid2X2 className="h-3.5 w-3.5" />
          </button>
          <Avatar className="h-8 w-8 ring-1 ring-[#E9ECF1]">
            <AvatarImage src="/avatars/avatar.png" alt="VickyWu" />
            <AvatarFallback className="bg-orange-200 text-orange-900 text-xs">
              V
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </motion.header>
  );
}

function NavItem({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <a
      className={cn(
        "h-8 px-3 inline-flex items-center gap-1.5 rounded-md cursor-pointer tracking-[-0.224px]",
        "transition-colors duration-200",
        active
          ? "text-ink font-medium"
          : "text-ink/80 hover:text-ink hover:bg-black/[0.04]"
      )}
    >
      {children}
    </a>
  );
}
