"use client";

import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";

export function Pricing() {
    const handleCheckout = (planId: string) => {
        // UI Starter protection: Alert the user this is just a template.
        alert(`[UI STARTER] You clicked '${planId}'. \n\nIn a real app, this would redirect to Stripe Checkout.\nConnect your backend payment logic here.`);
    };

    return (
        <section className="py-20 px-6 lg:px-40" id="pricing">
            <div className="layout-content-container max-w-[1200px] mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-black mb-4 dark:text-white text-neutral-900">Simple, Transparent Pricing</h2>
                <p className="text-lg text-neutral-500 mb-16 max-w-[600px] mx-auto">One-time payment. Lifetime access. Updates included.</p>

                <div className="grid md:grid-cols-3 gap-8 items-start">
                    {PRICING_PLANS.map((plan) => (
                        <div
                            key={plan.id}
                            className={`relative p-8 rounded-3xl flex flex-col gap-6 text-left transition-all duration-300 
                ${plan.isPopular
                                    ? "border-2 border-primary bg-[#062e1e] shadow-[0_0_40px_rgba(16,185,129,0.15)] md:scale-105 z-10 dark:shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)] shadow-emerald-100 ring-1 ring-primary/50"
                                    : "border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-neutral-50 dark:hover:bg-white/10"
                                }`}
                        >
                            {plan.isPopular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <div>
                                <h3 className={`text-xl font-bold ${plan.isPopular ? "text-primary" : "dark:text-white text-neutral-900"}`}>
                                    {plan.name}
                                </h3>
                                <div className="mt-2 flex items-baseline gap-1">
                                    <span className={`text-4xl font-black ${plan.isPopular ? "text-white" : "dark:text-white text-neutral-900"}`}>
                                        ${plan.price}
                                    </span>
                                    <span className={plan.isPopular ? "text-neutral-400" : "text-neutral-500"}>/one-time</span>
                                </div>
                            </div>

                            <p className={`text-sm h-10 ${plan.isPopular ? "text-neutral-300" : "text-neutral-400"}`}>
                                {plan.description}
                            </p>

                            <button
                                onClick={() => handleCheckout(plan.id)}
                                className={`w-full py-3 rounded-xl font-bold transition-colors 
                    ${plan.isPopular
                                        ? "bg-primary hover:bg-[#00cc6d] text-black shadow-lg shadow-primary/20"
                                        : "border border-neutral-200 dark:border-white/20 hover:bg-neutral-100 dark:hover:bg-white/10 dark:text-white text-neutral-900"
                                    }`}
                            >
                                {plan.buttonText}
                            </button>

                            <ul className="space-y-3 text-sm font-medium">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className={`flex gap-2 ${plan.isPopular ? "text-white" : "text-neutral-600 dark:text-neutral-300"}`}>
                                        <Check className="text-primary h-5 w-5 shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
