"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "w-full rounded-md border border-border bg-background/50 px-3 py-2 text-sm outline-none",
          "placeholder:text-foreground/50",
          "focus-visible:ring-2 focus-visible:ring-[var(--accent-green)]/40 focus:border-[var(--accent-green)]/60",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";




