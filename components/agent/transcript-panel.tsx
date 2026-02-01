"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const TRANSCRIPT_DATA = [
    { sender: "BOT", text: "Welcome to Battery Smart support. How can I help you today?", time: "10:14:02" },
    { sender: "DRIVER", text: "Hello, I am at Station 42. My battery is not coming out. The latch is stuck.", time: "10:14:15" },
    { sender: "BOT", text: "I understand. I see you just made a payment. Let me try to remotely unlock the latch.", time: "10:14:20" },
    { sender: "BOT", text: "Sending unlock command...", time: "10:14:22" },
    { sender: "BOT", text: "It seems the latch is not responding. Can you hear any clicking sound?", time: "10:14:35" },
    { sender: "DRIVER", text: "No clicking sound. It is totally jammed.", time: "10:14:45" },
    { sender: "BOT", text: "Okay. Since this is a hardware issue, I am connecting you to a support agent immediately.", time: "10:14:50" },
    { sender: "SYSTEM", text: "Call handoff initiated to Agent.", time: "10:14:52" },
];

export function TranscriptPanel() {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, []);

    return (
        <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <h3 className="font-semibold text-slate-900">Live Transcript</h3>
                </div>
                <span className="text-xs font-mono text-slate-400">REC 00:03:42</span>
            </div>

            {/* Transcript Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
                {TRANSCRIPT_DATA.map((msg, idx) => {
                    const isBot = msg.sender === "BOT";
                    const isSystem = msg.sender === "SYSTEM";
                    const isDriver = msg.sender === "DRIVER";

                    if (isSystem) {
                        return (
                            <div key={idx} className="flex justify-center my-4">
                                <span className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full border border-slate-200">
                                    {msg.text}
                                </span>
                            </div>
                        );
                    }

                    return (
                        <div key={idx} className={cn("flex gap-3 max-w-[85%]", isDriver ? "ml-auto flex-row-reverse" : "")}>
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                                isBot ? "bg-slate-200 text-slate-600" : "bg-blue-100 text-blue-600"
                            )}>
                                {isBot ? "AI" : "DR"}
                            </div>
                            <div className={cn(
                                "p-3 rounded-2xl text-sm leading-relaxed",
                                isBot ? "bg-white border border-slate-200 text-slate-800 rounded-tl-none" : "bg-blue-600 text-white rounded-tr-none shadow-sm"
                            )}>
                                <p>{msg.text}</p>
                                <span className={cn("text-[10px] mt-1 block opacity-70", isDriver ? "text-blue-100" : "text-slate-400")}>
                                    {msg.time}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Manual Entry (Optional for Agent notes or override) */}
            <div className="p-3 border-t border-slate-200 bg-white">
                <input
                    type="text"
                    placeholder="Add a private note..."
                    className="w-full text-sm bg-slate-50 border-none rounded-lg px-3 py-2 focus:ring-1 focus:ring-slate-300 outline-none"
                />
            </div>
        </div>
    );
}
