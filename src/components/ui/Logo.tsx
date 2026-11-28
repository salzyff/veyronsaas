import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <svg
      width="36"
      height="32"
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="VAYRON Technologies"
      role="img"
      className={cn("block shrink-0", className)}
    >
      {/* Geometric V monogram — restrained, sophisticated, no clichés */}
      <path
        d="M 2 28 L 10 6 L 18 28 L 26 6 L 34 28 L 34 32 L 26 32 L 26 20 L 18 32 L 10 20 L 2 32 Z"
        fill="#D5B98C"
      />
    </svg>
  );
};

export const Wordmark = ({ className }: { className?: string }) => {
  return (
    <span className={cn("font-heading font-bold tracking-tighter text-ivory", className)}>
      VAYRON
    </span>
  );
};

export const Logomark = () => {
  return (
    <div className="flex items-center gap-3">
      <Logo className="w-7 h-6 md:w-8 md:h-7" />
      <Wordmark className="text-sm md:text-base tracking-[-0.01em]" />
    </div>
  );
};
