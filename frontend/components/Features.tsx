"use client";

import { Card } from "@/components/ui/Card";
import { Bot, Cpu, Zap, Lock, Globe, Code } from "lucide-react";

const features = [
    {
        icon: <Bot className="h-6 w-6 text-white" />,
        title: "Advanced AI Models",
        description: "Powered by NVIDIA NIM and Kimi k2.5 for superior reasoning.",
    },
    {
        icon: <Zap className="h-6 w-6 text-white" />,
        title: "Real-time Streaming",
        description: "Experience nearly instant responses with low-latency streaming.",
    },
    {
        icon: <Lock className="h-6 w-6 text-white" />,
        title: "Secure &amp; Private",
        description: "Enterprise-grade security ensuring your data remains yours.",
    },
    {
        icon: <Globe className="h-6 w-6 text-white" />,
        title: "Global Infrastructure",
        description: "Deployed on edge networks for maximum availability.",
    },
    {
        icon: <Code className="h-6 w-6 text-white" />,
        title: "Developer API",
        description: "Integrate our intelligence directly into your applications.",
    },
    {
        icon: <Cpu className="h-6 w-6 text-white" />,
        title: "Scalable Compute",
        description: "Elastic resources that grow with your demands.",
    },
];

export const Features = () => {
    return (
        <section id="features" className="py-24 bg-background">
            <div className="container mx-auto px-6 md:px-20">
                <h2 className="mb-16 text-center text-3xl font-bold tracking-tight md:text-5xl">
                    Designed for the future.
                </h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <Card key={index} className="flex flex-col items-start gap-4 p-8">
                            <div className="rounded-lg bg-white/5 p-3">{feature.icon}</div>
                            <h3 className="text-xl font-semibold">{feature.title}</h3>
                            <p className="text-gray-400">{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
