"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";

export const Hero = () => {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center md:px-20">
            <div className="absolute inset-0 z-0">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-5 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 max-w-4xl"
            >
                <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
                    Intelligence, <br />
                    <span className="bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
                        Amplified.
                    </span>
                </h1>
                <p className="mb-10 text-lg text-gray-400 md:text-xl">
                    Enterprise-grade AI powered by NVIDIA NIM. <br className="hidden md:block" />
                    Experience the next generation of conversational intelligence.
                </p>
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <Link href="/chat">
                        <Button className="h-12 w-40 text-base">Try AI</Button>
                    </Link>
                    <Button variant="outline" className="h-12 w-40 text-base">
                        View Demo
                    </Button>
                </div>
            </motion.div>
        </section>
    );
};
