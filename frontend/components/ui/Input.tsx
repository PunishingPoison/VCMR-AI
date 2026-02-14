import { cn } from "@/lib/utils";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, disabled, ...props }, ref) => {
        return (
            <input
                className={cn(
                    "flex h-12 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-white/20 focus:outline-none focus:ring-1 focus:ring-white/20 disabled:cursor-not-allowed disabled:opacity-50",
                    className
                )}
                ref={ref}
                disabled={disabled}
                {...props}
                suppressHydrationWarning
            />
        );
    }
);
Input.displayName = "Input";
