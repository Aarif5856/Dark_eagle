"use client";

import Link from "next/link";
import { Zap, Activity, Infinity, Mountain } from "lucide-react";

export function Hero() {
    return (
        <section className="relative px-6 py-12 lg:px-40 lg:py-20 overflow-hidden">
            {/* Background Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

            <div className="layout-content-container max-w-[1200px] mx-auto flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 mb-8 backdrop-blur-sm">
                    <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">v2.0 Now Available</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight mb-6 max-w-[900px] dark:text-white text-neutral-900">
                    Build your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Fitness App</span> in Days
                </h1>

                <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed max-w-[640px] mb-10 text-balance">
                    The ultimate Next.js and Tailwind CSS <span className="text-primary font-bold">UI Starter Kit</span> for fitness entrepreneurs. Ship your SaaS frontend in record time.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-16 w-full">
                    <Link
                        href="/dashboard"
                        className="flex items-center justify-center h-12 px-8 rounded-full bg-primary hover:bg-emerald-400 text-[#003322] text-base font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    >
                        View UI Demo
                    </Link>
                    <button className="flex items-center justify-center h-12 px-8 rounded-full border border-neutral-200 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-neutral-900 dark:text-white text-base font-bold transition-all backdrop-blur-sm">
                        Documentation
                    </button>
                </div>

                {/* Dashboard Preview */}
                <div className="relative w-full max-w-[1000px] group perspective-[2000px]">
                    <div className="relative w-full aspect-[16/9] bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 transform transition-all duration-700 hover:rotate-x-2 rotate-x-6 shadow-2xl dark:shadow-[0_20px_50px_rgba(16,185,129,0.15)] shadow-neutral-200">
                        <div className="absolute inset-0 bg-[#0a0a0a] p-6 flex flex-col gap-4">
                            <div className="h-8 w-full flex justify-between items-center border-b border-white/5 pb-4">
                                <div className="flex gap-2">
                                    <div className="size-3 rounded-full bg-[#ff5f57]"></div>
                                    <div className="size-3 rounded-full bg-[#febc2e]"></div>
                                    <div className="size-3 rounded-full bg-[#28c840]"></div>
                                </div>
                                <div className="w-1/3 h-2 bg-white/10 rounded-full"></div>
                            </div>
                            <div className="flex-1 grid grid-cols-12 gap-4 mt-2">
                                <div className="hidden sm:flex col-span-2 flex-col gap-3">
                                    <div className="h-8 w-full bg-white/5 rounded-lg"></div>
                                    <div className="h-8 w-3/4 bg-white/5 rounded-lg"></div>
                                    <div className="h-8 w-full bg-white/5 rounded-lg"></div>
                                </div>
                                <div className="col-span-12 sm:col-span-7 flex flex-col gap-4">
                                    <div className="h-40 w-full bg-gradient-to-br from-white/5 to-transparent rounded-xl border border-white/5 p-4 relative overflow-hidden group-hover:border-primary/20 transition-colors">
                                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary/10 to-transparent clip-path-polygon"></div>
                                        <svg className="absolute bottom-0 left-0 right-0 w-full h-full text-primary opacity-20" preserveAspectRatio="none" viewBox="0 0 100 50">
                                            <path d="M0,50 Q25,10 50,30 T100,10 V50 H0 Z" fill="currentColor"></path>
                                        </svg>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="h-32 flex-1 bg-white/5 rounded-xl border border-white/5"></div>
                                        <div className="h-32 flex-1 bg-white/5 rounded-xl border border-white/5"></div>
                                    </div>
                                </div>
                                <div className="hidden sm:block col-span-3 flex-col gap-3">
                                    <div className="h-full w-full bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col gap-2">
                                        <div className="size-10 rounded-full bg-primary/20 mb-2"></div>
                                        <div className="h-2 w-1/2 bg-white/20 rounded-full"></div>
                                        <div className="h-2 w-3/4 bg-white/10 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -inset-4 bg-primary/20 blur-[50px] -z-10 rounded-[3rem] opacity-50 dark:opacity-100 transition-opacity"></div>
                </div>
            </div>

            {/* Social Proof */}
            <div className="mt-20 py-10 border-y border-white/5 bg-white/50 dark:bg-black/20">
                <div className="max-w-[1200px] mx-auto px-6 text-center">
                    <p className="text-sm font-medium text-neutral-500 mb-8 uppercase tracking-widest">Trusted by modern teams</p>
                    <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="flex items-center gap-2 group">
                            <Zap className="text-3xl group-hover:text-primary transition-colors h-8 w-8" />
                            <span className="text-xl font-bold dark:text-white text-neutral-900">VoltGym</span>
                        </div>
                        <div className="flex items-center gap-2 group">
                            <Activity className="text-3xl group-hover:text-primary transition-colors h-8 w-8" />
                            <span className="text-xl font-bold dark:text-white text-neutral-900">PulseAI</span>
                        </div>
                        <div className="flex items-center gap-2 group">
                            <Infinity className="text-3xl group-hover:text-primary transition-colors h-8 w-8" />
                            <span className="text-xl font-bold dark:text-white text-neutral-900">FitLoop</span>
                        </div>
                        <div className="flex items-center gap-2 group">
                            <Mountain className="text-3xl group-hover:text-primary transition-colors h-8 w-8" />
                            <span className="text-xl font-bold dark:text-white text-neutral-900">Apex</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
