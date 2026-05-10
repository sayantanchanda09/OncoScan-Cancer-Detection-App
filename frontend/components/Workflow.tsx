"use client";

import React from "react";
import { Upload, Cpu, FileText, Download } from "lucide-react";

export default function Workflow() {
    const steps = [
        {
            icon: <Upload className="w-8 h-8 text-indigo-600" />,
            title: "Upload Series",
            description: "Securely transmit DICOM or standard imaging series via encrypted channels.",
            color: "from-indigo-100 to-indigo-50/10"
        },
        {
            icon: <Cpu className="w-8 h-8 text-amber-600" />,
            title: "Neural Analysis",
            description: "Apex proprietary networks process the scan to detect abnormalities.",
            color: "from-amber-100 to-amber-50/10"
        },
        {
            icon: <FileText className="w-8 h-8 text-indigo-500" />,
            title: "Precision Results",
            description: "Review detailed findings and high-fidelity visual previews immediately.",
            color: "from-indigo-100 to-indigo-50/10"
        },
        {
            icon: <Download className="w-8 h-8 text-orange-600" />,
            title: "Export Report",
            description: "Download institutional-grade PDF reports for patient medical records.",
            color: "from-orange-100 to-orange-50/10"
        }
    ];

    return (
        <section id="how-it-works" className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mb-16 space-y-4">
                    <div className="w-12 h-1 bg-orange-500" />
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Diagnostic Protocol</h2>
                    <p className="text-lg text-gray-400 font-medium">
                        A streamlined, end-to-end workflow designed for efficiency.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="group relative p-10 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-orange-500/50 transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-2xl hover:shadow-orange-900/10"
                        >
                            {/* Step Number */}
                            <div className="absolute top-8 right-10 text-7xl font-black text-white/5 group-hover:text-orange-500/10 transition-colors">
                                0{index + 1}
                            </div>

                            <div className={`w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-10 border border-white/10 group-hover:bg-orange-500/20 transition-colors`}>
                                {step.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{step.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
