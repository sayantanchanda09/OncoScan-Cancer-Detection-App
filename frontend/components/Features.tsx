"use client";

import React from "react";
import { Brain, Activity, Zap, Layers, Lock, ShieldCheck } from "lucide-react";

export default function Features() {
    const features = [
        {
            icon: <Brain className="w-6 h-6 text-indigo-500" />,
            title: "Neural Modality Engine",
            description: "Advanced architectures for cross-sectional CT, MR, and high-frequency X-ray analysis."
        },
        {
            icon: <Activity className="w-6 h-6 text-emerald-500" />,
            title: "Real-time Analytic HUD",
            description: "Synchronized visualization of volumetric slices with real-time detection overlays."
        },
        {
            icon: <Zap className="w-6 h-6 text-amber-500" />,
            title: "Ultra-Low Latency",
            description: "Optimized processing units enable sub-second inference on high-resolution series."
        },
        {
            icon: <Layers className="w-6 h-6 text-[#2D2926]/60" />,
            title: "Automated Segmentation",
            description: "Precise pixel-level masking of suspected tissue for targeted radiological review."
        },
        {
            icon: <Lock className="w-6 h-6 text-indigo-600" />,
            title: "Secure Governance",
            description: "AES-256 end-to-end encryption for all patient metadata and imaging series."
        },
        {
            icon: <ShieldCheck className="w-6 h-6 text-orange-600" />,
            title: "Clinical Validation",
            description: "Peer-reviewed AI models with secondary verification protocols for decision support."
        }
    ];

    return (
        <section id="features" className="py-32 bg-[#050505]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="space-y-6 max-w-2xl">
                        <div className="w-12 h-1 bg-orange-500" />
                        <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                            Clinical Precision. <br />
                            <span className="text-orange-500">Autonomous</span> Insights.
                        </h2>
                        <p className="text-lg text-gray-400 font-medium">
                            Apex Medical AI integrates seamlessly into existing radiological workflows.
                        </p>
                    </div>
                    <button className="px-8 py-4 bg-white/5 border border-white/10 hover:border-orange-500 text-white rounded-lg transition-all font-bold text-[10px] uppercase tracking-widest shadow-sm hover:bg-orange-500/10">
                        Technical Specifications
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-10 bg-[#0a0a0a] border border-white/5 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-900/10 transition-all group rounded-2xl"
                        >
                            <div className="mb-8 p-3 bg-white/5 inline-block rounded-xl group-hover:bg-orange-500/20 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
