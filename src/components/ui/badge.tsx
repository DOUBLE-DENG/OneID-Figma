import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-pill px-2.5 py-1 text-[12px] font-normal tracking-[-0.12px] transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        // Apple 风：蓝底白字 pill
        default:
          "border border-transparent bg-action-blue text-white hover:bg-[#0058b0]",
        // Apple 中性 pill：parchment 底
        secondary:
          "border border-transparent bg-parchment text-ink hover:bg-[#ececef]",
        destructive:
          "border border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        // Apple 主流: 白底 + hairline
        outline: "border border-hairline text-muted-foreground bg-white",
        // 警告（橙）— Apple 不喜欢但保留
        warning:
          "border border-transparent bg-orange-100 text-orange-700 hover:bg-orange-100/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
