"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, Clock, Wallet, Zap } from "lucide-react";
import dynamic from "next/dynamic";
import { PricingBreakdownCard } from "@/components/dashboard/pricing-breakdown-card";

const ThreeDMapFooter = dynamic(
    () => import("@/components/dashboard/3d-map-footer").then((mod) => mod.ThreeDMapFooter),
    { ssr: false }
);

// Mock Data
const RECENT_CALLS = [
    {
        id: "1",
        timestamp: "10 min ago",
        duration: "2m 15s",
        intent: "Battery Swap Inquiry",
        resolution: "RESOLVED",
        sentiment: "POSITIVE",
        summary: "Driver asked about station availability in Sector 29. Bot provided directions and availability (3 batteries). Driver confirmed.",
        confidence: 98,
    },
    {
        id: "2",
        timestamp: "2 hours ago",
        duration: "45s",
        intent: "Plan Renewal",
        resolution: "PENDING",
        sentiment: "NEUTRAL",
        summary: "Inquired about renewal pricing. Bot explained Pro plan benefits. Driver said they will think about it.",
        confidence: 85,
    },
    {
        id: "3",
        timestamp: "Yesterday",
        duration: "5m 12s",
        intent: "Breakdown Support",
        resolution: "ESCALATED",
        sentiment: "NEGATIVE",
        summary: "Driver reported battery failure. Bot attempted troubleshooting but issue persisted. Escalated to human agent.",
        confidence: 92,
    },
];

export default function DashboardHome() {
    const { user } = useAuth();

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-8">
            {/* Overview Section */}
            <div>
                <h2 className="text-lg font-medium tracking-tight mb-4">Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Pricing & Wallet - Spans 2 cols */}
                    <PricingBreakdownCard />

                    <Card className="shadow-sm hover:shadow-lg transition-all duration-300 border-slate-200/60 hover:border-emerald-500/20 group cursor-pointer hover:-translate-y-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Efficiency Score</CardTitle>
                            <div className="p-2 rounded-full bg-emerald-100/50 group-hover:bg-emerald-100 transition-colors">
                                <CheckCircle className="h-4 w-4 text-emerald-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">98%</div>
                            <p className="text-xs text-muted-foreground mt-1">Top 5% of drivers</p>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm hover:shadow-lg transition-all duration-300 border-slate-200/60 hover:border-blue-500/20 group cursor-pointer hover:-translate-y-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Monthly Savings</CardTitle>
                            <div className="p-2 rounded-full bg-blue-100/50 group-hover:bg-blue-100 transition-colors">
                                <Wallet className="h-4 w-4 text-blue-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">₹4,500</div>
                            <p className="text-xs text-muted-foreground mt-1">+20.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card className="shadow-sm hover:shadow-lg transition-all duration-300 border-slate-200/60 hover:border-amber-500/20 group cursor-pointer hover:-translate-y-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Batteries Swapped</CardTitle>
                            <div className="p-2 rounded-full bg-amber-100/50 group-hover:bg-amber-100 transition-colors">
                                <Zap className="h-4 w-4 text-amber-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">24</div>
                            <p className="text-xs text-muted-foreground mt-1">+12 this week</p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Recent Activity Section */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-medium tracking-tight">Recent Calls</h2>
                    <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold transition-colors">View all</button>
                </div>

                <div className="space-y-3">
                    {RECENT_CALLS.map((call) => (
                        <div key={call.id} className="group flex items-center justify-between p-5 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-emerald-500/20 transition-all duration-200 cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-full bg-secondary text-muted-foreground group-hover:bg-background group-hover:text-foreground transition-colors`}>
                                    {call.resolution === 'RESOLVED' ? <CheckCircle className="w-4 h-4 text-emerald-600" /> :
                                        call.resolution === 'ESCALATED' ? <AlertTriangle className="w-4 h-4 text-amber-500" /> :
                                            <Clock className="w-4 h-4 text-blue-500" />}
                                </div>
                                <div>
                                    <p className="text-sm font-medium leading-none">{call.intent}</p>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1 max-w-[300px] md:max-w-md">{call.summary}</p>
                                </div>
                            </div>
                            <div className="text-right hidden md:block">
                                <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ring-1 ring-inset ${call.sentiment === 'POSITIVE' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/10 dark:text-emerald-400 dark:ring-emerald-500/20' :
                                    call.sentiment === 'NEGATIVE' ? 'bg-red-50 text-red-700 ring-red-600/10 dark:bg-red-900/10 dark:text-red-400 dark:ring-red-500/20' :
                                        'bg-slate-50 text-slate-600 ring-slate-500/10 dark:bg-slate-900/10 dark:text-slate-400 dark:ring-slate-500/20'
                                    }`}>
                                    {call.sentiment}
                                </span>
                                <p className="text-xs text-muted-foreground mt-1">{call.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ThreeDMapFooter />
        </div>
    );
}
