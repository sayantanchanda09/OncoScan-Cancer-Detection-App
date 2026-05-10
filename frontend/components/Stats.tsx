"use client";

import React from "react";

export default function Stats() {
    const stats = [
        { label: "Analytic Throughput", value: "24.8k", tint: "text-orange-500", detail: "Scans/Month" },
        { label: "Diagnostic Precision", value: "99.2%", tint: "text-white", detail: "Validated Accuracy" },
        { label: "Latency Matrix", value: "< 1.4s", tint: "text-orange-400", detail: "Real-time Processing" },
        { label: "Clinical Network", value: "1.2k+", tint: "text-white", detail: "Global Institutions" }
    ];

    return (
        <section className="py-24 bg-black border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="space-y-3 group border-l border-white/10 pl-8 hover:border-orange-500 transition-colors">
                            <div className={`text-4xl md:text-5xl font-black ${stat.tint} tracking-tighter`}>
                                {stat.value}
                            </div>
                            <div className="space-y-1">
                                <div className="text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                                    {stat.label}
                                </div>
                                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                                    {stat.detail}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
