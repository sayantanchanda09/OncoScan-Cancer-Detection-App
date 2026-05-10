'use client';

import { useState, useCallback } from 'react';

interface UploadAreaProps {
    onFileSelect: (file: File, patientData: { name: string; dob: string }) => void;
    isAnalyzing?: boolean;
}

export default function UploadArea({ onFileSelect, isAnalyzing }: UploadAreaProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [patientName, setPatientName] = useState('');
    const [dob, setDob] = useState('');

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const triggerFileSelect = (file: File) => {
        onFileSelect(file, { name: patientName, dob });
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            triggerFileSelect(e.dataTransfer.files[0]);
        }
    }, [onFileSelect, patientName, dob]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            triggerFileSelect(e.target.files[0]);
        }
    }, [onFileSelect, patientName, dob]);

    return (
        <div className="w-full max-w-2xl space-y-8">
            {/* Patient Information Section */}
            <div className="grid grid-cols-2 gap-6 p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl shadow-sm animate-in slide-in-from-top-4 duration-500">
                <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] px-1">Patient Name</label>
                    <input
                        type="text"
                        placeholder="e.g. John Doe"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors font-medium"
                    />
                </div>
                <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] px-1">Date of Birth</label>
                    <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-orange-500/50 transition-colors font-medium [color-scheme:dark]"
                    />
                </div>
            </div>

            {/* Upload Zone */}
            <div
                className={`relative p-16 border-2 border-dashed rounded-3xl transition-all duration-300 ease-out
        ${isDragging
                        ? 'border-orange-500 bg-orange-500/10 scale-[1.02] shadow-xl shadow-orange-500/10'
                        : 'border-white/10 bg-[#0a0a0a] hover:border-orange-500/30 hover:bg-white/5'
                    }
      `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <div className="flex flex-col items-center justify-center text-center space-y-6">
                    <div className={`p-5 rounded-2xl bg-white/5 ${isDragging ? 'animate-bounce' : ''} border border-white/5`}>
                        <svg className="w-12 h-12 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-white tracking-tight">
                            Diagnostic Series
                        </h3>
                        <p className="text-gray-500 mt-2 font-medium">
                            Drag & drop MRI, CT, or X-Ray series here
                        </p>
                    </div>

                    <div className="relative w-full max-w-xs">
                        <span className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/5"></span>
                        </span>
                        <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                            <span className="bg-[#0a0a0a] px-4 text-gray-600">Institutional Protocols</span>
                        </div>
                    </div>

                    <label className="cursor-pointer inline-flex items-center px-10 py-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition-all shadow-lg shadow-orange-500/20 uppercase text-xs tracking-widest active:scale-95">
                        <input
                            type="file"
                            className="hidden"
                            accept=".dcm,.nii,.nii.gz,image/*"
                            onChange={handleFileInput}
                        />
                        Browse Local Files
                    </label>
                </div>
            </div>
        </div>
    );
}
