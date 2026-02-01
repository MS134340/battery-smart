"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Check, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
    const { user, logout } = useAuth();

    return (
        <div className="p-4 space-y-6 pb-20 md:pb-8">
            <h1 className="text-2xl font-bold">Plan & Subscription</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Current Plan Card - spans col 1 */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                >
                    <Card className="h-full bg-gradient-to-br from-indigo-900 to-purple-900 border-indigo-500/30 overflow-hidden relative flex flex-col">
                        <div className="absolute top-0 right-0 p-3 opacity-20">
                            <Crown className="w-32 h-32" />
                        </div>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-white">
                                <Crown className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                Pro Driver Plan
                            </CardTitle>
                            <CardDescription className="text-indigo-200">
                                Active until Feb 28, 2026
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 flex-1">
                            <div className="flex items-baseline gap-1 text-white">
                                <span className="text-4xl font-bold">₹0</span>
                                <span className="text-indigo-200">/ swap</span>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-indigo-100">
                                    <Check className="w-4 h-4 text-green-400" /> Unlimited Battery Swaps
                                </div>
                                <div className="flex items-center gap-2 text-sm text-indigo-100">
                                    <Check className="w-4 h-4 text-green-400" /> 24/7 Priority Support
                                </div>
                                <div className="flex items-center gap-2 text-sm text-indigo-100">
                                    <Check className="w-4 h-4 text-green-400" /> Free Roadside Assistance
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="secondary" className="w-full">
                                Manage Subscription
                            </Button>
                        </CardFooter>
                    </Card>
                </motion.div>

                {/* Other Info - spans col 2 */}
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: Shield, label: "Insurance", value: "Active" },
                            { icon: Zap, label: "Efficiency", value: "98%" },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.2 + (i * 0.1) }}
                            >
                                <Card>
                                    <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                                        <div className="p-2 bg-secondary rounded-full">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div className="text-sm text-muted-foreground">{item.label}</div>
                                        <div className="font-bold">{item.value}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="pt-8">
                <Button variant="destructive" className="w-full" onClick={() => {
                    if (confirm("Logout?")) {
                        logout();
                        window.location.href = "/login";
                    }
                }}>
                    Logout {user?.name}
                </Button>
            </div>
        </div>
    );
}
