import { cn } from "@/lib/utils";

/**
 * Brand mark. Uses currentColor so the same mark reads as ink on ivory
 * and as ivory on midnight, keeping the identity coherent across bands.
 */
export const Logo = ({ className }: { className?: string }) => {
  return (
    <svg
      width="32"
      height="28"
      viewBox="0 0 32 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="VAYRON Technologies"
      role="img"
      className={cn("block shrink-0", className)}
    >
      <path
        d="M 2 26 L 9 2 L 15 26 L 21 2 L 28 26 L 28 27.5 L 22 27.5 L 22 14 L 15 27.5 L 8 14 L 2 27.5 Z"
        fill="currentColor"
      />
    </svg>
  );
};

export const Wordmark = ({ className }: { className?: string }) => {
  return (
    <span
      className={cn(
        "font-heading font-extrabold tracking-[-0.03em] text-midnight",
        className
      )}
    >
      VAYRON
    </span>
  );
};

export const Logomark = () => {
  return (
    <div className="flex items-center gap-3 text-midnight">
      <Logo className="w-6 h-5 md:w-7 md:h-6" />
      <Wordmark className="text-sm md:text-base" />
    </div>
  );
};