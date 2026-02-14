"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useSpring, useMotionTemplate } from "framer-motion";
import { cn } from "@/lib/utils";

export const Spotlight = ({
    children,
    className = "",
    fill = "white",
    ...props
}: {
    children: React.ReactNode;
    className?: string;
    fill?: string;
} & React.HTMLAttributes<HTMLDivElement>) => {
    const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
    const style = { maskImage, WebkitMaskImage: maskImage };

    return (
        <div
            onMouseMove={onMouseMove}
            className={cn(
                "group relative overflow-hidden rounded-xl border border-white/10 bg-white/5",
                className
            )}
            {...props}
        >
            <div className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    style={style}
                    suppressHydrationWarning
                />
            </div>
            {children}
        </div>
    );
};
