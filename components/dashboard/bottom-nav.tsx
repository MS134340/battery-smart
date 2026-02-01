"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, History, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const tabs = [
    { name: "Home", href: "/dashboard/home", icon: Home },
    { name: "Map", href: "/dashboard/map", icon: Map },
    { name: "History", href: "/dashboard/history", icon: History },
    { name: "Subscription", href: "/dashboard/profile", icon: User },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t border-border pb-safe">
            <nav className="flex items-center justify-around h-16">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            className={cn(
                                "relative flex flex-col items-center justify-center flex-1 h-full gap-1 text-xs font-medium transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-tab"
                                    className="absolute -top-[1px] left-0 right-0 h-[2px] bg-primary mx-4 rounded-full"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <tab.icon className="w-5 h-5" />
                            <span>{tab.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
