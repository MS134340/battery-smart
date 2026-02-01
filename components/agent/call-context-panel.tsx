"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, MapPin } from "lucide-react";

export function CallContextPanel() {
    return (
        <div className="space-y-4 h-full flex flex-col">
            {/* Driver Profile Card */}
            <Card>
                <CardHeader className="bg-slate-50 border-b border-slate-100 py-3">
                    <CardTitle className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                        <User className="w-4 h-4" /> Driver Profile
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-2xl font-bold text-slate-600">
                            VS
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Vikram Singh</h3>
                            <p className="text-sm text-slate-500 flex items-center gap-1">
                                <span className="font-mono bg-slate-100 px-1 rounded">DRV-889</span>
                                <span>•</span>
                                <span className="text-emerald-600 font-medium">Active</span>
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="text-slate-500 block text-xs mb-1">Vehicle</span>
                            <span className="font-semibold text-slate-900">Hero Electric Photon</span>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="text-slate-500 block text-xs mb-1">City</span>
                            <span className="font-semibold text-slate-900 flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> New Delhi
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
