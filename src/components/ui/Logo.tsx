import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <svg
      width="36"
      height="30"
      viewBox="0 0 36 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="VAYRON Technologies"
      role="img"
      className={cn("block shrink-0", className)}
    >
      {/* Refined geometric V monogram — thin, architectural, elegant */}
      <path
        d="M 2 27 L 9 3 L 16 27 L 23 3 L 30 27 L 30 30 L 23 30 L 23 15 L 16 30 L 9 15 L 2 30 Z"
        fill="none"
        stroke="#C9AE7C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const Wordmark = ({ className }: { className?: string }) => {
  return (
    <span className={cn("font-heading font-bold tracking-tight text-ivory", className)}>
      VAYRON
    </span>
  );
};

export const Logomark = () => {
  return (
    <div className="flex items-center gap-3">
      <Logo className="w-7 h-6 md:w-8 md:h-7" />
      <Wordmark className="text-sm md:text-base tracking-[-0.02em]" />
    </div>
  );
};
