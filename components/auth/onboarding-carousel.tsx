"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Map, Shield, Smartphone } from "lucide-react";

const SLIDES = [
    {
        id: 1,
        title: "Swap in Minutes",
        description: "Get back on the road instantly with our rapid battery swapping network.",
        icon: Zap,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10"
    },
    {
        id: 2,
        title: "Extensive Network",
        description: "Find a station near you smoothly with our real-time coverage map.",
        icon: Map,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    {
        id: 3,
        title: "Safety First",
        description: "24/7 support and advanced battery monitoring for your peace of mind.",
        icon: Shield,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
    },
    {
        id: 4,
        title: "Digital Companion",
        description: "Track earnings, manage subscriptions, and get support all in one app.",
        icon: Smartphone,
        color: "text-primary",
        bg: "bg-primary/10"
    }
];

export function OnboardingCarousel() {
    const [current, setCurrent] = React.useState(0);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % SLIDES.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="w-full">
            <div className="relative h-40 overflow-hidden text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center h-full justify-center gap-2"
                    >
                        <div className={`p-4 rounded-full ${SLIDES[current].bg} mb-2`}>
                            {React.createElement(SLIDES[current].icon, {
                                className: `w-8 h-8 ${SLIDES[current].color}`
                            })}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-1 transition-colors">{SLIDES[current].title}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed max-w-[280px] mx-auto transition-colors">
                                {SLIDES[current].description}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Progress Dots */}
                <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-2">
                    {SLIDES.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrent(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? "w-6 bg-emerald-600 dark:bg-emerald-500" : "w-1.5 bg-slate-200 dark:bg-slate-700"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
