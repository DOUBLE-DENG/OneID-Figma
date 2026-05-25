import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

/**
 * 应用图标 - 三种渲染模式：
 *   1. <AppIcon icon={Smile} />        lucide-react 图标组件
 *   2. <AppIcon src="/icons/x.png" />  真实 logo 文件
 *   3. <AppIcon glyph="🤖" />          emoji 文本 fallback
 *
 * variant:
 *   - "muted"（默认）灰底无阴影，统计/推荐区
 *   - "tile"（白底 + 投影）"我的应用" 网格风格
 */
export function AppIcon({
  icon: Icon,
  src,
  glyph,
  size = 36,
  variant = "muted",
  className,
  iconPadding,
}: {
  icon?: LucideIcon;
  src?: string;
  glyph?: string;
  size?: 32 | 36 | 40 | 44 | 56 | 64;
  variant?: "muted" | "tile";
  className?: string;
  iconPadding?: number;
}) {
  const fontSize =
    size === 32 ? 14 : size === 36 ? 16 : size === 40 ? 18 : size === 44 ? 20 : size === 56 ? 24 : 28;
  // tile 模式默认更紧的内边距，让 logo 更突出
  const pad = iconPadding ?? (variant === "tile" ? 4 : 6);
  const innerSize = size - pad * 2;

  const variantStyle =
    variant === "tile"
      ? "rounded-[8px] bg-white text-foreground"
      : "rounded-lg bg-muted text-muted-foreground";

  return (
    <div
      className={cn(
        "flex items-center justify-center flex-shrink-0 overflow-hidden border border-[#F0F3F4]",
        variantStyle,
        className
      )}
      style={{ width: size, height: size, fontSize }}
    >
      {Icon ? (
        <Icon size={innerSize} strokeWidth={1.75} />
      ) : src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{glyph}</span>
      )}
    </div>
  );
}
