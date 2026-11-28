import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  narrow?: boolean;
}

export const Container = ({ narrow = false, className, children, ...props }: ContainerProps) => {
  return (
    <div
      {...props}
      className={cn(
        "mx-auto px-6",
        narrow ? "max-w-4xl" : "max-w-7xl",
        className
      )}
    >
      {children}
    </div>
  );
};
