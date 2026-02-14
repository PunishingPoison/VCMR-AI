"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const TextReveal = ({ text, className }: { text: string; className?: string }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const words = text.split(" ");

    return (
        <div ref={containerRef} className={`relative z-0 min-h-[200vh] ${className}`}>
            <div className="sticky top-0 flex h-[50vh] items-center justify-center bg-transparent py-20 px-8">
                <p className="flex flex-wrap p-5 text-4xl font-bold md:text-5xl lg:p-10 lg:text-7xl xl:text-8xl">
                    {words.map((word, i) => {
                        const start = i / words.length;
                        const end = start + 1 / words.length;
                        return (
                            <Word key={i} progress={scrollYProgress} range={[start, end]}>
                                {word}
                            </Word>
                        );
                    })}
                </p>
            </div>
        </div>
    );
};

const Word = ({ children, progress, range }: any) => {
    const opacity = useTransform(progress, range, [0, 1]);
    return (
        <span className="relative mx-3 mt-3 lg:mx-2.5 lg:mt-6">
            <span className="absolute opacity-20">{children}</span>
            <motion.span style={{ opacity: opacity }} className="text-white">
                {children}
            </motion.span>
        </span>
    );
};
