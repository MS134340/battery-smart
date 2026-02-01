"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, History, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
// Removed unused ModeToggle import

const tabs = [
    { name: "Home", href: "/dashboard/home", icon: Home },
    { name: "Map", href: "/dashboard/map", icon: Map },
    { name: "History", href: "/dashboard/history", icon: History },
    { name: "Subscription", href: "/dashboard/profile", icon: User },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const isAgent = user?.role === "AGENT";

    return (
        <div className="hidden md:flex flex-col w-64 border-r border-border h-screen sticky top-0 bg-card">
            <div className="h-16 flex items-center px-6 border-b border-border">
                <div className="flex items-center gap-2 w-full">
                    <img src="/brand-logo.png" alt="Battery Smart" className="h-12 w-auto object-contain max-w-full" />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-3">
                <div className="space-y-1">
                    <p className="px-3 text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Platform</p>
                    {tabs.filter(tab => {
                        // If Agent, hide History and Subscription
                        if (isAgent) {
                            return tab.href !== "/dashboard/history" && tab.href !== "/dashboard/profile";
                        }
                        return true;
                    }).map((tab) => {
                        // If Agent, remap Home to /dashboard/agent
                        const href = (isAgent && tab.name === "Home") ? "/dashboard/agent" : tab.href;
                        const isActive = pathname === href;

                        return (
                            <Link
                                key={tab.name}
                                href={href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                    isActive
                                        ? "bg-secondary text-foreground"
                                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                                )}
                            >
                                <tab.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
                                {tab.name}
                            </Link>
                        );
                    })}
                </div>
            </div>

            <div className="p-4 border-t border-border">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                    onClick={() => {
                        if (confirm("Logout?")) {
                            logout();
                            window.location.href = "/login";
                        }
                    }}
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                </Button>
            </div>
        </div>
    );
}
