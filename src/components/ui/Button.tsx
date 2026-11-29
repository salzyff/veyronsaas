import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "solid" | "accent" | "outline" | "quiet";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asChild?: boolean;
}

/**
 * Button variants are written for the ivory (light) base.
 * On midnight bands, override with the `*-on-dark` tokens via className
 * (tailwind-merge resolves conflicts, the last class wins).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "solid", asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";

    const variants: Record<ButtonVariant, string> = {
      solid: "bg-midnight text-ivory hover:bg-[#1D2833]",
      accent: "bg-champagne text-midnight hover:bg-[#C6AB74]",
      outline:
        "border border-midnight/25 text-midnight hover:bg-midnight hover:text-ivory hover:border-midnight",
      quiet: "text-midnight/65 hover:text-midnight",
    };

    return (
      <Comp
        ref={ref}
        {...props}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none px-6 py-3 text-[13px] font-heading font-semibold tracking-tight transition-all duration-300 focus-visible:ring-2 focus-visible:ring-champagne disabled:opacity-40 disabled:pointer-events-none",
          variants[variant],
          className
        )}
      />
    );
  }
);

Button.displayName = "Button";