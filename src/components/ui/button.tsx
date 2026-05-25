import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97] active:transition-transform",
  {
    variants: {
      variant: {
        // Apple 主蓝 pill CTA
        default:
          "rounded-pill bg-action-blue text-white hover:bg-[#0058b0]",
        destructive:
          "rounded-pill bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // Apple secondary pill：透明底 + 蓝色边
        outline:
          "rounded-pill border border-action-blue text-action-blue bg-transparent hover:bg-action-blue/5",
        // Pearl 胶囊
        secondary:
          "rounded-md bg-pearl text-[#333] border border-[rgba(0,0,0,0.04)] hover:bg-[#f0f0f3]",
        // 深色实用按钮
        dark: "rounded-sm bg-ink text-white hover:bg-[#000]",
        // Ghost - hover 浅灰
        ghost: "rounded-md hover:bg-muted hover:text-foreground",
        link: "text-action-blue underline-offset-4 hover:underline rounded-none",
      },
      size: {
        default: "h-11 px-[22px] text-[14px]", // Apple body 17px 太大，按钮用 caption 14px
        sm: "h-8 px-3 text-[14px] rounded-sm",
        lg: "h-12 px-7 text-[18px] font-light", // button-large 18/300
        icon: "h-9 w-9 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
