"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { Phone, ArrowRight, CheckCircle2, Loader2, Car, Headset } from "lucide-react";
import { OnboardingCarousel } from "@/components/auth/onboarding-carousel";
import { ModeToggle } from "@/components/mode-toggle";

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [step, setStep] = useState<"ROLE" | "PHONE" | "OTP">("ROLE");
    const [role, setRole] = useState<"DRIVER" | "AGENT" | null>(null);
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRoleSelect = (selectedRole: "DRIVER" | "AGENT") => {
        setRole(selectedRole);
        setStep("PHONE");
    };

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (phone.length < 10) return;
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep("OTP");
        }, 1500);
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (otp.length < 4) return;
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            const selectedRole = role || "DRIVER"; // Default to Driver if null (shouldn't happen)
            login(phone, selectedRole);
            setLoading(false);
            if (selectedRole === "AGENT") {
                router.push("/dashboard/agent");
            } else {
                router.push("/dashboard/home");
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 relative overflow-hidden transition-colors duration-500">
            {/* Background - Adaptive Mesh Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-blue-50 dark:bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] dark:from-slate-900 dark:via-[#0f172a] dark:to-black transition-all duration-500" />

            {/* Vivid Orbs for Depth - Adaptive Blend Modes */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-200/40 dark:bg-emerald-600/30 rounded-full blur-[100px] dark:mix-blend-screen animate-pulse transition-all duration-500" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-200/40 dark:bg-indigo-600/30 rounded-full blur-[100px] dark:mix-blend-screen animate-pulse transition-all duration-500" />

            {/* Theme Toggle */}
            <div className="absolute top-6 right-6 z-20">
                <ModeToggle />
            </div>

            <div className="w-full max-w-md z-10 flex flex-col items-center space-y-8">
                {/* 1. Large Logo */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <img
                        src="/brand-logo.png"
                        alt="Battery Smart"
                        className="h-32 w-auto object-contain drop-shadow-2xl"
                    />
                </motion.div>

                {/* 2. Animated Text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-center"
                >
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white drop-shadow-lg pb-1 transition-colors duration-500">
                        CHANGING <span className="text-emerald-500 dark:text-emerald-400">LIVES</span>
                    </h1>
                </motion.div>

                {/* 3. Login Form / Role Selection */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="w-full relative"
                >
                    <div className="relative">
                        {/* High Contrast Card Surface - Adaptive */}
                        <div className="relative z-10 bg-white dark:bg-slate-950/80 dark:backdrop-blur-md shadow-2xl shadow-indigo-500/10 rounded-2xl p-8 border border-slate-100 dark:border-white/10 transition-colors duration-500">

                            <AnimatePresence mode="wait">
                                {step === "ROLE" ? (
                                    <motion.div
                                        key="role-select"
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: -20, opacity: 0 }}
                                        className="space-y-4"
                                    >
                                        <div className="text-center mb-6">
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">Choose Account Type</h2>
                                            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium transition-colors">Select how you want to login</p>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                onClick={() => handleRoleSelect("DRIVER")}
                                                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-transparent hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 transition-all group shadow-sm"
                                            >
                                                <div className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-sm group-hover:bg-emerald-100 dark:group-hover:bg-emerald-500/20 transition-colors mb-3">
                                                    <Car className="w-8 h-8 text-slate-700 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                                                </div>
                                                <span className="font-bold text-lg text-slate-900 dark:text-white transition-colors">Driver</span>
                                            </button>
                                            <button
                                                onClick={() => handleRoleSelect("AGENT")}
                                                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-transparent hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all group shadow-sm"
                                            >
                                                <div className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-sm group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20 transition-colors mb-3">
                                                    <Headset className="w-8 h-8 text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                                </div>
                                                <span className="font-bold text-lg text-slate-900 dark:text-white transition-colors">Agent</span>
                                            </button>
                                        </div>
                                    </motion.div>
                                ) : step === "PHONE" ? (
                                    <motion.form
                                        key="phone-form"
                                        initial={{ x: 20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: -20, opacity: 0 }}
                                        onSubmit={handleSendOtp}
                                        className="space-y-4"
                                    >
                                        <div className="text-center mb-6">
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">
                                                {role === "DRIVER" ? "Driver Login" : "Agent Login"}
                                            </h2>
                                            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium transition-colors">Enter your mobile number to continue</p>
                                        </div>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 z-10" />
                                            <Input
                                                placeholder="98765 43210"
                                                className="pl-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-emerald-500/20 h-12 text-lg font-medium transition-all"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                type="tel"
                                                autoFocus
                                            />
                                        </div>
                                        <Button
                                            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 h-12 font-bold text-lg shadow-lg shadow-slate-900/20 dark:shadow-white/10 transition-all active:scale-[0.98]"
                                            type="submit"
                                            disabled={phone.length < 10 || loading}
                                        >
                                            {loading ? (
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            ) : (
                                                <>
                                                    Continue <ArrowRight className="ml-2 h-5 w-5" />
                                                </>
                                            )}
                                        </Button>
                                        <button
                                            type="button"
                                            onClick={() => setStep("ROLE")}
                                            className="w-full text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors mt-4"
                                        >
                                            Change Role
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.form
                                        key="otp-form"
                                        initial={{ x: 20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: 20, opacity: 0 }}
                                        onSubmit={handleVerifyOtp}
                                        className="space-y-4"
                                    >
                                        <div className="text-center mb-6">
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">Verify Identity</h2>
                                            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium transition-colors">Enter the code sent to {phone}</p>
                                        </div>
                                        <div className="space-y-3">
                                            <Input
                                                placeholder="• • • •"
                                                className="text-center text-3xl tracking-[1em] font-bold bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white h-14 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                                maxLength={4}
                                                autoFocus
                                            />
                                            <p className="text-xs text-center text-slate-500 dark:text-slate-400 font-medium transition-colors">
                                                Enter 4-digit OTP (Mock: Any 4 digits)
                                            </p>
                                        </div>
                                        <Button
                                            className="w-full bg-emerald-600 text-white hover:bg-emerald-700 h-12 font-bold text-lg shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98]"
                                            type="submit"
                                            disabled={otp.length < 4 || loading}
                                        >
                                            {loading ? (
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            ) : (
                                                <>
                                                    Verify & Login <CheckCircle2 className="ml-2 h-5 w-5" />
                                                </>
                                            )}
                                        </Button>
                                        <button
                                            type="button"
                                            onClick={() => setStep("PHONE")}
                                            className="w-full text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors mt-4"
                                        >
                                            Change phone number
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>

                            {/* Onboarding Carousel - moved to bottom */}
                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 transition-colors">
                                <OnboardingCarousel />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
