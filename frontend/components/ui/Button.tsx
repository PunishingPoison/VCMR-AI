"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "outline" | "ghost";
    size?: "default" | "sm" | "lg" | "icon";
    isLoading?: boolean;
}

export const Button = ({
    className,
    variant = "primary",
    size = "default",
    isLoading,
    children,
    ...props
}: ButtonProps) => {
    const variants = {
        primary: "bg-white text-black hover:bg-gray-200 border-transparent",
        outline: "bg-transparent border border-gray-700 text-white hover:border-white",
        ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/10",
    };

    const sizes = {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:pointer-events-none",
                variants[variant],
                sizes[size as keyof typeof sizes],
                className
            )}
            disabled={isLoading}
            {...props}
            suppressHydrationWarning
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children as React.ReactNode}
        </motion.button>
    );
};
