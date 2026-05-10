"use client";

import React from "react";
import { Shield, Globe, Award, Heart } from "lucide-react";

export default function Partners() {
    const partners = [
        { name: "Global Health Alliance", icon: <Globe className="w-5 h-5 text-orange-500" /> },
        { name: "Metropolitan Oncology", icon: <Heart className="w-5 h-5 text-orange-500" /> },
        { name: "FDA Cleared Protocol", icon: <Shield className="w-5 h-5 text-orange-500" /> },
        { name: "Precision Medicine 2024", icon: <Award className="w-5 h-5 text-orange-500" /> }
    ];

    return (
        <section id="partners" className="py-24 bg-black border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-sm font-bold text-orange-500 uppercase tracking-[0.3em]">Institutional Network</h2>
                    <p className="text-3xl md:text-5xl font-bold text-white tracking-tight">Trusted by Leading Medical Centers</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {partners.map((partner, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center space-x-3 p-8 bg-white/5 border border-white/5 rounded-2xl hover:border-orange-500/30 transition-all group grayscale hover:grayscale-0"
                        >
                            <div className="group-hover:scale-110 transition-transform">
                                {partner.icon}
                            </div>
                            <span className="font-bold text-gray-400 group-hover:text-white transition-colors">{partner.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
