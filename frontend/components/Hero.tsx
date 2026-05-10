"use client";
import React, { useState, useEffect } from "react";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

interface HeroProps {
    onStart: () => void;
}

const ANALYS_LOGS = [
    "[SYS] INITIALIZING_NEURAL_WEIGHTS...",
    "[SCAN] VOXEL_GRID_3D_GENERATED",
    "[DETECTION] CELL_MALIGNANCY_SCAN: 14%",
    "[PROC] SYNAPTIC_MAP_V2_ACTIVE",
    "[DATA] RETRIEVING_LIDC_METADATA...",
    "[DETECTION] ANOMALY_VECTOR_LUNG_LOBE: OK",
    "[SYS] CORE_TEMPERATURE_STABLE",
    "[PROC] TENSOR_CORES_SPINNING_UP",
    "[DETECTION] PHENOTYPE_MATCH_92%_CONFIRMED",
];

export default function Hero({ onStart }: HeroProps) {
    const [logIndex, setLogIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setLogIndex((prev) => (prev + 1) % ANALYS_LOGS.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden bg-black grid-pattern">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Content */}
                    <div className="space-y-8 animate-in slide-in-from-left duration-700">
                        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
                            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                            <span className="text-white text-xs font-bold tracking-widest uppercase">Clinical Precision AI</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                            Early Detection <br />
                            Saves <span className="text-orange-500">Lives</span>
                        </h1>

                        <p className="text-lg text-gray-400 font-medium max-w-xl leading-relaxed">
                            OncoScan utilizes state-of-the-art neural networks to detect molecular anomalies and tumors with 99.2% verified accuracy.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={onStart}
                                className="px-8 py-4 bg-white hover:bg-gray-100 text-black rounded-lg font-bold text-sm transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                            >
                                <span>Start Diagnostic</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-bold text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center">
                                View Protocols
                            </button>
                        </div>

                        <div className="pt-8 flex items-center gap-8 border-t border-white/10">
                            {[
                                { val: "99.2%", label: "Accuracy" },
                                { val: "< 2s", label: "Latency" },
                                { val: "HIPAA", label: "Compliant" }
                            ].map((stat, i) => (
                                <div key={i}>
                                    <div className="text-xl font-bold text-white">{stat.val}</div>
                                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Visual Element */}
                    <div className="relative animate-in fade-in zoom-in duration-1000 delay-200 perspective-1000">
                        <div className="relative transform rotate-y-12 rotate-x-6 scale-90 opacity-90 hover:scale-100 hover:rotate-0 transition-all duration-700 ease-out">
                            <div className="absolute -inset-1 bg-gradient-to-tr from-orange-500/20 to-transparent rounded-2xl blur-xl" />

                            <div className="relative bg-[#0a0a0a] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
                                <div className="p-6 border-b border-white/5 flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                    <div className="ml-4 h-2 w-32 bg-white/10 rounded-full" />
                                </div>
                                <div className="p-8 space-y-6 relative">
                                    {/* Scanning Beam */}
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500/30 to-transparent blur-sm z-10 animate-scan" style={{ top: '25%' }} />

                                    <div className="space-y-2">
                                        <div className="h-6 w-3/4 bg-white/10 rounded" />
                                        <div className="h-4 w-1/2 bg-white/5 rounded" />
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-24 w-full bg-black/50 rounded border border-white/5 flex flex-col p-4 font-mono text-xs overflow-hidden">
                                            <div className="text-orange-500/40 mb-2">// LIVE ANALYSIS OUTPUT</div>
                                            <div className="space-y-1">
                                                <div className="text-gray-400 opacity-50">{ANALYS_LOGS[(logIndex + ANALYS_LOGS.length - 2) % ANALYS_LOGS.length]}</div>
                                                <div className="text-gray-300 opacity-70">{ANALYS_LOGS[(logIndex + ANALYS_LOGS.length - 1) % ANALYS_LOGS.length]}</div>
                                                <div className="text-white animate-in slide-in-from-bottom-1 duration-300">{ANALYS_LOGS[logIndex]}</div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <div className="h-2 w-full bg-white/5 rounded relative overflow-hidden">
                                                <div className="absolute inset-y-0 left-0 bg-orange-500/40 w-1/3 animate-progress-indeterminate rounded" />
                                            </div>
                                            <div className="h-2 w-2/3 bg-white/5 rounded" />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
