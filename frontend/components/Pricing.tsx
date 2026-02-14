"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section id="pricing" className="py-24 bg-black relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl text-white mb-4">
                        Simple, transparent pricing.
                    </h2>
                    <p className="text-gray-400 text-lg mb-8">
                        Choose the perfect plan for your needs. No hidden fees.
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <span className={cn("text-sm", !isAnnual ? "text-white" : "text-gray-500")}>Monthly</span>
                        <button
                            onClick={() => setIsAnnual(!isAnnual)}
                            className="relative h-6 w-11 rounded-full bg-white/10 transition-colors hover:bg-white/20"
                        >
                            <div
                                className={cn(
                                    "absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform",
                                    isAnnual ? "translate-x-5" : "translate-x-0"
                                )}
                            />
                        </button>
                        <span className={cn("text-sm", isAnnual ? "text-white" : "text-gray-500")}>
                            Yearly <span className="text-green-400 text-xs ml-1">(Save 20%)</span>
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Starter Plan */}
                    <PricingCard
                        title="Starter"
                        price={isAnnual ? "$0" : "$0"}
                        description="Perfect for exploring the platform."
                        features={[
                            "Access to Kimi k2.5 (Limited)",
                            "10k tokens / month",
                            "Community Support",
                            "1 User",
                        ]}
                    />

                    {/* Pro Plan */}
                    <PricingCard
                        title="Pro"
                        price={isAnnual ? "$29" : "$39"}
                        period={isAnnual ? "/mo billed yearly" : "/month"}
                        description="For professionals building AI apps."
                        features={[
                            "Unlimited Kimi k2.5 Access",
                            "1M tokens / month",
                            "Priority Support",
                            "5 Users",
                            "API Access",
                        ]}
                        highlight
                    />

                    {/* Enterprise Plan */}
                    <PricingCard
                        title="Enterprise"
                        price="Custom"
                        description="Scalable solutions for large teams."
                        features={[
                            "Dedicated Infrastructure",
                            "Unlimited tokens",
                            "24/7 Dedicated Support",
                            "SSO & Custom Security",
                            "SLA Guarantee",
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

const PricingCard = ({
    title,
    price,
    period,
    description,
    features,
    highlight = false,
}: {
    title: string;
    price: string;
    period?: string;
    description: string;
    features: string[];
    highlight?: boolean;
}) => {
    return (
        <div
            className={cn(
                "rounded-2xl p-8 border flex flex-col",
                highlight
                    ? "bg-white/5 border-white/20 shadow-glow"
                    : "bg-black border-white/10"
            )}
        >
            <div className="mb-4">
                <h3 className="text-lg font-medium text-white">{title}</h3>
                <p className="text-sm text-gray-400 mt-2">{description}</p>
            </div>
            <div className="mb-8">
                <span className="text-4xl font-bold text-white">{price}</span>
                {period && <span className="text-gray-500 text-sm ml-2">{period}</span>}
            </div>
            <div className="flex-1">
                <ul className="space-y-4 mb-8">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                            <Check className="h-4 w-4 text-white" />
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>
            <Button
                variant={highlight ? "primary" : "outline"}
                className="w-full"
            >
                {price === "Custom" ? "Contact Sales" : "Get Started"}
            </Button>
        </div>
    );
};
