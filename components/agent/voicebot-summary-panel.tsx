"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, CheckCircle2, AlertTriangle, FileText, Activity } from "lucide-react";

export function VoicebotSummaryPanel() {
    return (
        <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <h3 className="font-semibold text-slate-900">AI Voicebot Summary</h3>
                </div>
                <span className="text-xs font-medium px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full">
                    Analysis Complete
                </span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* 1. Core Issue */}
                <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" /> Reported Issue
                    </h4>
                    <p className="text-lg font-medium text-slate-900 leading-relaxed">
                        "Battery latch failed to release after payment confirmation at Station 42."
                    </p>
                </div>

                {/* 2. Bot Actions Timeline - Summarized */}
                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Bot Actions Taken
                    </h4>
                    <div className="relative pl-4 border-l-2 border-slate-100 space-y-4">
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
                            <p className="text-sm text-slate-700"><span className="font-semibold">Payment Verified:</span> Transaction ID #TXN-998 successful.</p>
                        </div>
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-orange-500 border-2 border-white" />
                            <p className="text-sm text-slate-700"><span className="font-semibold">Remote Unlock Attempt:</span> Command sent, but station returned 'Hardware Timeout'.</p>
                        </div>
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-red-500 border-2 border-white" />
                            <p className="text-sm text-slate-700"><span className="font-semibold">Handoff Triggered:</span> Hardware failure detected. Escalating to human agent.</p>
                        </div>
                    </div>
                </div>

                {/* 3. Customer Sentiment */}
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Customer Context</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-xs text-slate-400 block mb-0.5">Sentiment</span>
                            <span className="text-sm font-semibold text-orange-600 flex items-center gap-1">
                                Frustrated
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-0.5">Language</span>
                            <span className="text-sm font-semibold text-slate-900">Hindi / English Mix</span>
                        </div>
                    </div>
                </div>

                {/* 4. Action Items */}
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
                    <h4 className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <FileText className="w-3 h-3" /> Handover Note
                    </h4>
                    <p className="text-sm text-purple-900 leading-relaxed">
                        Driver is currently waiting at the station. Confirm if the latch is physically jammed or just unresponsive.
                    </p>
                </div>
            </div>
        </div>
    );
}
