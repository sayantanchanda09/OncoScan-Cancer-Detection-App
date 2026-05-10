'use client';

import { useState, useEffect } from 'react';

interface ScanVisualizerProps {
  imagePreview: string | null;
  dataSummary: string;
  modality?: string;
}

export default function ScanVisualizer({ imagePreview, dataSummary, modality = "CT" }: ScanVisualizerProps) {
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsScanning(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const getModalityColor = () => {
    switch (modality?.toUpperCase()) {
      case 'MR':
      case 'MRI': return 'text-indigo-600 border-indigo-100 bg-indigo-50/50';
      case 'XRAY': return 'text-[#2D2926] border-orange-100 bg-orange-50/20';
      default: return 'text-amber-600 border-amber-100 bg-amber-50/50';
    }
  };

  const hudColor = modality?.toUpperCase() === 'MR' ? 'text-indigo-500/70' : modality?.toUpperCase() === 'XRAY' ? 'text-[#2D2926]/40' : 'text-amber-500/70';
  const scanLineColor = modality?.toUpperCase() === 'MR' ? 'bg-indigo-400/50 shadow-[0_0_15px_rgba(79,70,229,0.8)]' : modality?.toUpperCase() === 'XRAY' ? 'bg-[#2D2926]/40 shadow-[0_0_15px_rgba(45,41,38,0.3)]' : 'bg-amber-400/50 shadow-[0_0_15px_rgba(245,158,11,0.8)]';

  return (
    <div className="bg-[#050810] rounded-3xl aspect-square flex items-center justify-center border border-orange-100 relative overflow-hidden group shadow-2xl shadow-indigo-900/10">
      {/* Background Subtle Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-t opacity-30 ${modality?.toUpperCase() === 'MR' ? 'from-indigo-900/10' : 'from-amber-900/10'} to-transparent`}></div>

      {imagePreview ? (
        <div className="relative w-full h-full flex items-center justify-center p-6">
          <img
            src={imagePreview}
            alt="Scan Slice"
            className="max-w-full max-h-full object-contain filter brightness-110 contrast-125 rounded shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          />

          {/* Scanning Line Effect */}
          {isScanning && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className={`absolute w-full h-0.5 ${scanLineColor} top-0 animate-scan z-10`}></div>
              <div className="absolute inset-0 bg-indigo-50/5 animate-pulse-slow"></div>
            </div>
          )}

          {/* HUD Overlay */}
          <div className={`absolute top-6 left-6 font-mono text-[9px] uppercase tracking-widest font-black ${hudColor} space-y-1.5 pointer-events-none text-left`}>
            <p>MODALITY: {modality?.toUpperCase()}</p>
            <p>SLICE_ID: {modality?.toUpperCase() === 'XRAY' ? 'X_POS_01' : 'P_REPR_01'}</p>
            <p className="animate-pulse">STATUS: {isScanning ? 'ANALYTIC_ACTIVE' : 'READY'}</p>
          </div>

          <div className={`absolute bottom-6 right-6 backdrop-blur-md border p-3 rounded-lg font-mono text-[9px] font-black uppercase tracking-widest pointer-events-none ${getModalityColor()}`}>
            {dataSummary}
          </div>
        </div>
      ) : (
        <div className="text-center space-y-3">
          <p className="text-indigo-600 font-mono text-[10px] font-black tracking-widest uppercase">No Visual Signal</p>
          <p className="text-[#2D2926]/30 text-[9px] font-black uppercase tracking-widest">Awaiting DICOM Series</p>
        </div>
      )}

      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

      <style jsx>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}
