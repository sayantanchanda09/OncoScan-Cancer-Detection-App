"use client";

import React from "react";
import { Activity, Mail, Globe, Twitter, Linkedin, Shield, Github } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/5 py-20 text-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-500/20">
                                O
                            </div>
                            <span className="text-xl font-bold tracking-tight">Onco<span className="text-orange-500">Scan</span></span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Pioneering early cancer detection through advanced AI and institutional medical imaging analysis.
                        </p>
                        <div className="flex space-x-4">
                            {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Detection */}
                    <div>
                        <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-orange-500">Detection</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Lung Cancer</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Brain Tumor</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Breast Cancer</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Histopathology</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-400 font-medium">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Success Stories</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Support</h4>
                        <ul className="space-y-4 text-sm text-gray-400 font-medium">
                            <li className="flex items-center space-x-3">
                                <Mail className="w-4 h-4 text-orange-500" />
                                <span>support@takeuforward.org</span>
                            </li>
                            <li className="flex items-center space-x-3 text-[10px] border border-white/10 p-4 rounded-lg bg-white/5 uppercase tracking-widest font-bold leading-tight text-gray-300">
                                <Shield className="w-6 h-6 text-orange-500 flex-shrink-0" />
                                <span>Community Driven & Open Source</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    <p className="mb-4 md:mb-0">
                        © {new Date().getFullYear()} takeUforward. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
