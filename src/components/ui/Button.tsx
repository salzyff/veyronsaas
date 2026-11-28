import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";

    const variants: Record<ButtonVariant, string> = {
      primary: "bg-champagne text-midnight hover:bg-[#c9ae7c] active:bg-[#bea168]",
      outline:
        "border border-white/10 text-ivory hover:bg-white/5 active:bg-white/10 hover:border-white/20",
      ghost: "text-slate-300 hover:text-ivory",
    };

    return (
      <Comp
        ref={ref}
        {...props}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none px-5 py-2.5 text-sm font-heading font-semibold tracking-tight transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-champagne disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          className
        )}
      />
    );
  }
);

Button.displayName = "Button";
