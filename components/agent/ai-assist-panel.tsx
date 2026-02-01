"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, RefreshCw, Navigation, ShieldAlert, FileText, MapPin, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

export function AIAssistPanel() {
    return (
        <div className="space-y-4 h-full flex flex-col">
            {/* AI Suggestion Card (Copilot) */}
            <Card className="border-purple-200 bg-purple-50/50 shadow-sm overflow-hidden relative">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Sparkles className="w-24 h-24 text-purple-600" />
                </div>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-purple-700 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> Suggested Response
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 relative z-10">
                    <div className="bg-white p-3 rounded-lg border border-purple-100 text-sm text-slate-800 shadow-sm cursor-pointer hover:border-purple-300 transition-colors">
                        "I can see that the remote unlock failed. I'm going to initiate a manual override signal. Please stay near the station."
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white w-full h-8 text-xs">
                            Use Suggestion
                        </Button>
                        <Button size="sm" variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-100 w-full h-8 text-xs">
                            Edit
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Recommended Actions */}
            <Card>
                <CardHeader className="py-3 border-b border-slate-100">
                    <CardTitle className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                        Recommended Actions
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                        <button className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-blue-100 text-blue-600 rounded">
                                    <RefreshCw className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">Manual Latch Reset</span>
                                    <span className="text-xs text-slate-500">Force open specific slot</span>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                        </button>

                        <button className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-blue-100 text-blue-600 rounded">
                                    <RefreshCw className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">Manual Latch Reset</span>
                                    <span className="text-xs text-slate-500">Force open specific slot</span>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                        </button>

                        {/* New Actions Requested */}
                        <button className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded">
                                    <MapPin className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block text-sm font-medium text-slate-900 group-hover:text-emerald-600 transition-colors">Find Nearby Stations</span>
                                    <span className="text-xs text-slate-500">Based on city (Delhi)</span>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
                        </button>

                        <button className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-purple-100 text-purple-600 rounded">
                                    <CreditCard className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block text-sm font-medium text-slate-900 group-hover:text-purple-600 transition-colors">Issue Refund</span>
                                    <span className="text-xs text-slate-500">Wallet credit for failed swap</span>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-purple-500" />
                        </button>

                        <button className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-orange-100 text-orange-600 rounded">
                                    <Navigation className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block text-sm font-medium text-slate-900 group-hover:text-orange-600 transition-colors">Redirect Driver</span>
                                    <span className="text-xs text-slate-500">Nearest Hub: Sector 18 (2km)</span>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-orange-500" />
                        </button>

                        <button className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-red-100 text-red-600 rounded">
                                    <ShieldAlert className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block text-sm font-medium text-slate-900 group-hover:text-red-600 transition-colors">Escalate Ticket</span>
                                    <span className="text-xs text-slate-500">Assign to Field Ops</span>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-500" />
                        </button>
                    </div>
                </CardContent>
            </Card>

            {/* Policy Hints */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex gap-3 items-start">
                <FileText className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                <div>
                    <h4 className="text-xs font-bold text-yellow-800 uppercase mb-1">Policy Hint</h4>
                    <p className="text-xs text-yellow-800 leading-snug">
                        Drivers on <span className="font-semibold">Pro Plan</span> are eligible for instant battery delivery if station failure is confirmed &gt; 15 mins.
                    </p>
                </div>
            </div>
        </div>
    );
}
