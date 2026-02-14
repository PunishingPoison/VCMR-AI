"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-white/5 bg-background/80 px-6 backdrop-blur-md md:px-20"
        >
            <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-white" />
                <span className="text-lg font-bold tracking-tight">AI SaaS</span>
            </div>

            <div className="hidden items-center gap-8 md:flex">
                <Link href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Features
                </Link>
                <Link href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Pricing
                </Link>
                <Link href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">
                    About
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block">
                    Log in
                </Link>
                <Link href="/chat">
                    <Button variant="primary" className="h-9 px-4 text-xs">
                        Try AI
                    </Button>
                </Link>
            </div>
        </motion.nav>
    );
};
