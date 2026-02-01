"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { PhoneIncoming, Clock, FileText, User, Phone, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CallContextPanel } from "@/components/agent/call-context-panel";
import { VoicebotSummaryPanel } from "@/components/agent/voicebot-summary-panel";
import { AIAssistPanel } from "@/components/agent/ai-assist-panel";
// Removed unused ModeToggle import
import { cn } from "@/lib/utils";

const INCOMING_CALL = {
    id: "call_123",
    driverName: "Ramesh Kumar",
    querySummary: "Unable to unlock battery at Station 42. Payment deduction made but latch strictly stuck.",
    waitTime: "00:45",
    priority: "HIGH",
};

const PREVIOUS_CALLS = [
    {
        id: "call_122",
        driverName: "Suresh P.",
        query: "Subscription renewal failed due to banking error.",
        status: "RESOLVED",
        time: "10:30 AM",
        duration: "5m 12s",
    },
    {
        id: "call_121",
        driverName: "Amit V.",
        query: "Map showing incorrect station status.",
        status: "ESCALATED",
        time: "09:45 AM",
        duration: "3m 45s",
    },
    {
        id: "call_120",
        driverName: "Vikram S.",
        query: "Battery health reporting < 80%. Requested swap.",
        status: "RESOLVED",
        time: "Yesterday",
        duration: "8m 05s",
    },
];

export default function AgentDashboard() {
    const { user } = useAuth();
    const timeOfDay = new Date().getHours() < 12 ? "Morning" : new Date().getHours() < 18 ? "Afternoon" : "Evening";
    const [viewState, setViewState] = useState<"INCOMING" | "ACTIVE">("INCOMING");
    const [isOnline, setIsOnline] = useState(true);

    return (
        <div className="p-6 space-y-6 h-[calc(100vh-4rem)] flex flex-col">
            {/* Header - Simplified in Active Mode */}
            <motion.div
                layout
                className="flex flex-col md:flex-row justify-between md:items-center gap-4 shrink-0 transition-all"
            >
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-foreground">
                        {viewState === "INCOMING" ? `Good ${timeOfDay}, ${user?.name?.split(" ")[0] || "Agent"}` : "Active Call: Vikram Singh (DRV-889)"}
                    </h1>
                    {viewState === "INCOMING" && (
                        <p className="text-muted-foreground mt-1 text-sm">
                            {isOnline ? "Here's what's happening on the floor today." : "You are currently offline. Incoming calls are paused."}
                        </p>
                    )}
                </div>
                <div className="flex items-center gap-3">
                    {/* Alerts & Announcements (Only visible in Incoming mode for cleaner UI in active) */}

                    {/* Toggle handled in global TopNav */}

                    {viewState === "ACTIVE" ? (
                        <Button
                            variant="destructive"
                            className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200"
                            onClick={() => setViewState("INCOMING")}
                        >
                            <PhoneOff className="w-4 h-4 mr-2" /> End Interaction
                        </Button>
                    ) : (
                        <Button
                            variant="outline"
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all",
                                isOnline
                                    ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800"
                                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                            )}
                            onClick={() => setIsOnline(!isOnline)}
                        >
                            <div className={cn("w-2 h-2 rounded-full transition-colors", isOnline ? "bg-green-500 animate-pulse" : "bg-slate-400")} />
                            {isOnline ? "Online & Available" : "Offline / Away"}
                        </Button>
                    )}
                </div>
            </motion.div>

            {/* Main Content Area */}
            <AnimatePresence mode="wait">
                {viewState === "INCOMING" ? (
                    <motion.div
                        key="incoming"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6 max-w-5xl mx-auto w-full"
                    >
                        {/* Incoming Call Card - Only show if Online */}
                        {isOnline ? (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold flex items-center gap-2">
                                        <PhoneIncoming className="w-5 h-5 text-red-500 animate-pulse" />
                                        Incoming Handoff Request
                                    </h2>
                                    <span className="text-xs font-medium px-2 py-1 bg-red-100 text-red-600 rounded">
                                        High Priority
                                    </span>
                                </div>

                                <Card className="border-l-4 border-l-red-500 shadow-xl bg-red-50/50 dark:bg-red-950/20">
                                    <CardContent className="p-6">
                                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                                            <div className="space-y-4 flex-1">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center border-4 border-white shadow-sm">
                                                        <User className="w-7 h-7 text-slate-500" />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-bold text-xl text-slate-900 dark:text-slate-100">{INCOMING_CALL.driverName}</h3>
                                                        <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                                                            <span className="flex items-center gap-1 font-medium bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                                                                <Clock className="w-3 h-3 text-red-500" />
                                                                Wait: <span className="text-red-600">{INCOMING_CALL.waitTime}</span>
                                                            </span>
                                                            <span>•</span>
                                                            <span>Hero Electric Photon</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden">
                                                    <div className="absolute top-0 left-0 w-1 h-full bg-slate-300" />
                                                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Bot Context</h4>
                                                    <p className="text-slate-900 dark:text-slate-200 text-base leading-relaxed font-medium">
                                                        "{INCOMING_CALL.querySummary}"
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-3 w-full md:w-auto min-w-[180px]">
                                                <Button
                                                    size="lg"
                                                    onClick={() => setViewState("ACTIVE")}
                                                    className="w-full h-12 bg-green-600 hover:bg-green-700 shadow-xl shadow-green-200 dark:shadow-none text-white font-semibold text-lg"
                                                >
                                                    <Phone className="w-5 h-5 mr-2 animate-bounce" /> Accept Call
                                                </Button>
                                                <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50">
                                                    Decline
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                                <div className="p-4 bg-slate-100 rounded-full">
                                    <PhoneOff className="w-8 h-8 text-slate-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-slate-900">You are currently Offline</h3>
                                    <p className="text-slate-500 max-w-sm mx-auto mt-1">
                                        Incoming calls not assigned to you. Toggle status to 'Online' to start receiving handoffs.
                                    </p>
                                </div>
                                <Button onClick={() => setIsOnline(true)} className="mt-4">
                                    Go Online
                                </Button>
                            </div>
                        )}

                        {/* Recent Interactions */}
                        <div className="space-y-4 pt-4">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-slate-500" />
                                    Recent Interactions
                                </h2>
                                <Button variant="ghost" size="sm" className="text-slate-500">View All</Button>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {PREVIOUS_CALLS.map((call) => (
                                    <Card key={call.id} className="hover:shadow-md transition-all cursor-pointer group">
                                        <CardHeader className="py-4 pb-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                        {call.driverName.split(" ")[0][0]}
                                                    </div>
                                                    <div>
                                                        <CardTitle className="text-sm font-medium">{call.driverName}</CardTitle>
                                                        <CardDescription className="text-xs">{call.time}</CardDescription>
                                                    </div>
                                                </div>
                                                <div className={`px-2 py-0.5 rounded text-[10px] font-bold border ${call.status === "RESOLVED"
                                                    ? "bg-green-50 text-green-700 border-green-200"
                                                    : "bg-yellow-50 text-yellow-700 border-yellow-200"
                                                    }`}>
                                                    {call.status}
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="py-2">
                                            <p className="text-xs text-slate-600 line-clamp-2">{call.query}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="active"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-0"
                    >
                        {/* Left: Call Context (3 cols) */}
                        <div className="lg:col-span-3 h-full overflow-hidden">
                            <CallContextPanel />
                        </div>

                        {/* Middle: Summary (5 cols) */}
                        <div className="lg:col-span-5 h-full overflow-hidden">
                            <VoicebotSummaryPanel />
                        </div>

                        {/* Right: AI Assist (4 cols) */}
                        <div className="lg:col-span-4 h-full overflow-hidden">
                            <AIAssistPanel />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
