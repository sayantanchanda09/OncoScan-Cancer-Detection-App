"use client";

import React, { useState, useEffect } from "react";
import { Activity, Menu, X, Shield, Brain } from "lucide-react";

interface NavbarProps {
    onStartAnalysis: () => void;
    isAnalysisView: boolean;
    onGoHome: () => void;
}

export default function Navbar({ onStartAnalysis, isAnalysisView, onGoHome }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isAnalysisView
                ? "bg-black/80 backdrop-blur-md border-b border-white/5 py-4"
                : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div
                    className="flex items-center space-x-2 cursor-pointer group"
                    onClick={onGoHome}
                >
                    <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                        O
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white group-hover:text-gray-200 transition-colors">
                        Onco<span className="text-orange-500">Scan</span>
                    </span>
                </div>
                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-10">
                    <button onClick={onGoHome} className="text-gray-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-2">
                        Home
                    </button>
                    <a href="#features" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Protocol</a>
                    <a href="#partners" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Partners</a>

                    <button
                        onClick={onStartAnalysis}
                        className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                    >
                        {isAnalysisView ? "Access Workspace" : "Get Started >"}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-b border-white/10 p-6 space-y-4 animate-in slide-in-from-top-4">
                    <button onClick={onGoHome} className="block w-full text-left text-gray-300 hover:text-white py-2 font-medium">Home</button>
                    <a href="#features" className="block w-full text-left text-gray-300 hover:text-white py-2 font-medium">Protocol</a>
                    <a href="#partners" className="block w-full text-left text-gray-300 hover:text-white py-2 font-medium">Partners</a>
                    <button
                        onClick={onStartAnalysis}
                        className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-bold shadow-lg shadow-orange-500/20"
                    >
                        {isAnalysisView ? "Access Workspace" : "Get Started >"}
                    </button>
                </div>
            )}
        </nav>
    );
}
