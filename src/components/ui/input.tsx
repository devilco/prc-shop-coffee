import { cn } from "@/src/lib/utils";
import * as React from "react";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-xl border border-stone-800 bg-stone-900/50 px-4 py-2 text-sm text-stone-100 shadow-sm transition-shadow placeholder:text-stone-500 focus-visible:border-amber-500/50 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-amber-500/10 disabled:cursor-not-allowed disabled:opacity-50",
          type === "search" &&
            "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
          type === "file" &&
            "p-0 pr-3 italic text-stone-500 file:me-3 file:h-full file:border-0 file:border-r file:border-solid file:border-stone-800 file:bg-transparent file:px-3 file:text-sm file:font-medium file:not-italic file:text-stone-100",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
