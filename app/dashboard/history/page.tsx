"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Battery, Calendar, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const SWAPS = [
    { id: "1", date: "Jan 30, 2026", time: "10:30 AM", station: "Cyber City", energy: "2.4 kWh", cost: 0, status: "COMPLETED" },
    { id: "2", date: "Jan 28, 2026", time: "08:15 PM", station: "Sector 29", energy: "2.1 kWh", cost: 0, status: "COMPLETED" },
    { id: "3", date: "Jan 25, 2026", time: "09:00 AM", station: "MG Road", energy: "2.3 kWh", cost: 0, status: "COMPLETED" },
    { id: "4", date: "Jan 22, 2026", time: "02:45 PM", station: "Cyber City", energy: "2.5 kWh", cost: 0, status: "COMPLETED" },
];

export default function HistoryPage() {
    const [selectedSwap, setSelectedSwap] = useState<typeof SWAPS[0] | null>(null);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { x: -20, opacity: 0 },
        show: { x: 0, opacity: 1 }
    };

    return (
        <div className="p-4 relative min-h-full">
            <h1 className="text-2xl font-bold mb-6">Swap History</h1>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-4"
            >
                {SWAPS.map((swap) => (
                    <motion.div key={swap.id} variants={item}>
                        <Card
                            className="cursor-pointer hover:bg-secondary/50 transition-colors"
                            onClick={() => setSelectedSwap(swap)}
                        >
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-full bg-green-500/10 text-green-500">
                                        <Battery className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{swap.station}</h3>
                                        <p className="text-xs text-muted-foreground">{swap.date} • {swap.time}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-green-400">Free</div>
                                    <div className="text-xs text-muted-foreground">{swap.energy}</div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Invoice Modal Simulation */}
            <AnimatePresence>
                {selectedSwap && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setSelectedSwap(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="w-full max-w-sm"
                            onClick={e => e.stopPropagation()}
                        >
                            <Card>
                                <CardHeader className="text-center pb-2">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 text-primary">
                                        <FileText />
                                    </div>
                                    <CardTitle>Swap Receipt</CardTitle>
                                    <CardDescription>ID: #{selectedSwap.id}88392</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="bg-secondary/50 p-4 rounded-lg space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Station</span>
                                            <span>{selectedSwap.station}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Date</span>
                                            <span>{selectedSwap.date}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Energy</span>
                                            <span>{selectedSwap.energy}</span>
                                        </div>
                                        <div className="h-[1px] bg-border my-2" />
                                        <div className="flex justify-between font-bold">
                                            <span>Total Cost</span>
                                            <span className="text-green-400">₹0.00</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-1 text-center">(Included in Subscription)</p>
                                    </div>
                                    <Button className="w-full" variant="outline">
                                        <Download className="w-4 h-4 mr-2" /> Download Invoice
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
