"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { useAuth } from "@/hooks/use-auth";
import { Bell, LogOut, Settings, User as UserIcon, Megaphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CustomDropdown, DropdownItem } from "@/components/ui/custom-dropdown";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TopNav() {
    const { user } = useAuth();
    const pathname = usePathname(); // Import usePathname

    // Check if we are on the agent dashboard
    const isAgent = pathname?.startsWith("/dashboard/agent");

    return (
        <div className="h-16 border-b border-border bg-background/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-10 transition-colors">
            {/* Left: Branding or Breadcrumbs (Logo is in Sidebar, but added here per request) */}
            <div className="flex items-center gap-6">
                <div className="md:hidden flex items-center mr-2">
                    <img src="/brand-logo.png" alt="Battery Smart" className="h-10 w-auto object-contain" />
                </div>

                <nav className="flex items-center gap-6 hidden md:flex">
                    {!isAgent && ["About Us", "Our Solutions", "Safety Center", "Media", "Tech", "ESG", "Join Our Network"].map((item) => (
                        <Link
                            key={item}
                            href="#"
                            className="text-sm font-medium text-muted-foreground hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-green-500 hover:to-blue-500 transition-all duration-300"
                        >
                            {item}
                        </Link>
                    ))}
                    {isAgent && (
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                                <Megaphone className="w-4 h-4" /> Announcements
                            </Button>
                        </div>
                    )}
                </nav>
            </div>

            <div className="flex items-center gap-4">
                <ModeToggle />

                {/* Notification Bell */}
                <CustomDropdown
                    trigger={
                        <button className="text-muted-foreground hover:text-foreground transition-colors relative p-2 rounded-full hover:bg-slate-100/50">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background animate-pulse"></span>
                        </button>
                    }
                >
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                        <h4 className="font-semibold text-sm text-slate-900">Notifications</h4>
                    </div>
                    <DropdownItem className="hover:bg-red-50">
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-red-600 text-xs uppercase tracking-wider">Penalty Alert</span>
                            <span className="text-slate-700">₹120 charged for late swap return.</span>
                            <span className="text-xs text-slate-400 mt-1">2 hours ago</span>
                        </div>
                    </DropdownItem>
                    <DropdownItem>
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-blue-600 text-xs uppercase tracking-wider">System</span>
                            <span className="text-slate-700">Maintenance scheduled for tonight.</span>
                            <span className="text-xs text-slate-400 mt-1">5 hours ago</span>
                        </div>
                    </DropdownItem>
                </CustomDropdown>

                <div className="h-4 w-px bg-border mx-2" />

                {/* Profile Dropdown */}
                <CustomDropdown
                    trigger={
                        <div className="flex items-center gap-3 cursor-pointer group">
                            <div className="text-right hidden md:block group-hover:opacity-80 transition-opacity">
                                <p className="text-sm font-medium leading-none text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-blue-600 transition-all">
                                    {user?.name || "Driver"}
                                </p>
                                <p className="text-xs text-muted-foreground">Pro Plan</p>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-emerald-200 border-2 border-transparent group-hover:border-primary/20 transition-all shadow-sm" />
                        </div>
                    }
                >
                    <div className="px-4 py-3 border-b border-slate-100">
                        <p className="text-sm font-medium text-slate-900">{user?.name || "Driver User"}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.phone || "+91 98765 43210"}</p>
                    </div>
                    <DropdownItem>Profile Settings</DropdownItem>
                    <DropdownItem>Subscription</DropdownItem>
                    <DropdownItem className="text-red-600 hover:bg-red-50 hover:text-red-700">
                        Log out
                    </DropdownItem>
                </CustomDropdown>
            </div>
        </div>
    );
}
