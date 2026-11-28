import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "text";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";

    const variants: Record<ButtonVariant, string> = {
      primary:
        "bg-champagne text-midnight hover:bg-[#bda06a] active:bg-[#ae905c]",
      outline:
        "border border-white/10 text-ivory hover:bg-white/5 hover:border-champagne/50",
      ghost: "text-slate-400 hover:text-ivory",
      text: "text-champagne hover:text-ivory",
    };

    return (
      <Comp
        ref={ref}
        {...props}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none px-6 py-3 text-sm font-heading font-medium tracking-tight transition-all duration-300 focus-visible:ring-1 focus-visible:ring-champagne disabled:opacity-40 disabled:pointer-events-none",
          variants[variant],
          className
        )}
      />
    );
  }
);

Button.displayName = "Button";
