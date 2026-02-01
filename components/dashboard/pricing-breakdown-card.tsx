"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, AlertCircle, Info, Calendar } from "lucide-react";

export function PricingBreakdownCard() {
    return (
        <Card className="col-span-1 md:col-span-2 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
                <Wallet className="w-24 h-24 text-primary" />
            </div>

            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <Wallet className="w-4 h-4" /> Pricing & Penalties
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* 1. Swap Price Breakdown */}
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-3xl font-bold text-slate-900">₹210</span>
                            <span className="text-sm font-medium text-slate-500">/ swap</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Effective rate in <span className="font-semibold text-slate-700">Delhi NCR</span></p>
                    </div>
                    <div className="text-right space-y-1">
                        <div className="text-xs text-slate-500 flex items-center justify-end gap-1">
                            Base: <span className="font-mono">₹170</span>
                        </div>
                        <div className="text-xs text-slate-500 flex items-center justify-end gap-1">
                            Service Charge: <span className="font-mono text-orange-600">+₹40</span>
                        </div>
                    </div>
                </div>

                {/* Separator */}
                <div className="h-px bg-slate-100" />

                {/* 2. Leave Penalty Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Leave Allowance */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700 flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> Monthly Leave Allowance
                            </span>
                            <span className="text-slate-500">2 / 4 Days Used</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[50%]" />
                        </div>
                        <p className="text-[10px] text-slate-400 leading-snug">
                            No penalty for up to 4 days off. <br />
                            <span className="text-red-500 font-medium">₹120 penalty</span> applies if exceeded.
                        </p>
                    </div>

                    {/* Pending Dues */}
                    <div className="space-y-2 bg-red-50/50 p-3 rounded-lg border border-red-100">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-red-700 uppercase tracking-wide">Outstanding Penalties</span>
                            <AlertCircle className="w-3 h-3 text-red-500" />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-lg font-bold text-slate-900">₹60</span>
                                <span className="text-[10px] text-slate-500 block">Pending recovery</span>
                            </div>
                            <div className="text-right">
                                <span className="text-xs font-medium text-red-600 block">Next Deduction</span>
                                <span className="text-sm font-bold text-slate-900">₹60</span>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
