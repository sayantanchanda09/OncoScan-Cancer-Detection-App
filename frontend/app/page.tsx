'use client';

import { Download, History, Clock, FileText, ChevronRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, useCallback, useEffect } from 'react';
import UploadArea from '../components/UploadArea';
import ScanVisualizer from '../components/ScanVisualizer';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Workflow from '../components/Workflow';
import Features from '../components/Features';
import Stats from '../components/Stats';
import Partners from '../components/Partners';
import Footer from '../components/Footer';

interface PredictionResult {
  id?: string;
  timestamp?: string;
  filename: string;
  patient_name: string;
  dob: string;
  modality: string;
  data_summary: string;
  prediction: string;
  confidence: number;
  image_preview: string | null;
  note: string;
}

export default function Home() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  const [file, setFile] = useState<File | null>(null);
  const [patientInfo, setPatientInfo] = useState<{ name: string; dob: string } | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [view, setView] = useState<'landing' | 'analysis'>('landing');
  const [history, setHistory] = useState<PredictionResult[]>([]);

  const fetchHistory = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/history`);
      if (response.ok) {
        const data = await response.json();
        setHistory(data);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  }, []);

  useEffect(() => {
    if (view === 'analysis') {
      fetchHistory();
    }
  }, [view, fetchHistory]);

  const startAnalysis = () => {
    setView('analysis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileSelect = useCallback(async (selectedFile: File, patientData: { name: string; dob: string }) => {
    setFile(selectedFile);
    setPatientInfo(patientData);
    setResult(null);
    setError(null);
    setLoading(true);

    // Create preview for image files
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('patient_name', patientData.name || 'Unknown');
    formData.append('dob', patientData.dob || 'Unknown');

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Is the backend running?');
      }

      const data = await response.json();
      // Simulate a slight delay for better UX if response is instant
      await new Promise(resolve => setTimeout(resolve, 1500));
      setResult(data);
      fetchHistory(); // Refresh history after new analysis
    } catch (err: any) {
      setError(err.message || 'An error occurred during analysis');
    } finally {
      setLoading(false);
    }
  }, [fetchHistory]);

  const downloadReport = async () => {
    if (!result) return;

    try {
      const formData = new FormData();
      formData.append('patient_name', result.patient_name);
      formData.append('dob', result.dob);
      formData.append('prediction', result.prediction);
      formData.append('confidence', result.confidence.toString());
      formData.append('image_preview', result.image_preview || '');

      const response = await fetch(`${API_URL}/generate_report`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to generate report');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Report_${result.patient_name.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download error:', err);
      alert('Failed to download report');
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setPatientInfo(null);
    setResult(null);
    setError(null);
    setPreview(null); // Clear preview on reset
  };

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      {view === 'landing' ? (
        <>
          <Navbar onStartAnalysis={startAnalysis} isAnalysisView={false} onGoHome={goHome} />
          <Hero onStart={startAnalysis} />
          <Stats />
          <Features />
          <Workflow />
          <Partners />
          <Footer />
        </>
      ) : (
        <div className="flex h-screen overflow-hidden animate-in fade-in duration-500">
          <Navbar onStartAnalysis={startAnalysis} isAnalysisView={true} onGoHome={goHome} />

          {/* Left Sidebar - Patient Registry */}
          <aside className="w-80 bg-[#0a0a0a] border-r border-white/5 hidden lg:flex flex-col pt-24 pb-6 px-4 z-40">
            <div className="mb-8 px-2">
              <h2 className="text-xl font-bold text-white mb-1 tracking-tight">Patient Registry</h2>
              <p className="text-xs text-gray-500 font-medium">REAL-TIME DATA STREAM</p>
            </div>
            <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar">
              {history.length === 0 ? (
                <div className="p-6 rounded-xl bg-white/5 border border-white/5 text-gray-600 text-[10px] font-black uppercase tracking-widest text-center italic">
                  Registry Empty
                </div>
              ) : (
                history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setResult(item)}
                    className={`w-full text-left p-4 rounded-xl border transition-all group ${result?.id === item.id
                      ? 'border-orange-500/50 bg-orange-500/5'
                      : 'border-white/5 bg-white/5 hover:border-orange-500/50'
                      }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center font-bold text-xs">
                        {item.patient_name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}
                      </div>
                      <div className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-gray-400 font-bold border border-white/5">
                        {new Date(item.timestamp!).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white truncate">{item.patient_name}</p>
                      <p className="text-xs text-gray-500">ID: #{item.id?.substring(0, 8)} • {item.modality}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </aside>

          {/* Main Analysis Content */}
          <div className="flex-1 flex flex-col pt-24 relative z-0">
            <div className="flex-1 overflow-y-scroll pb-20 custom-scrollbar">
              <div className="max-w-6xl mx-auto px-6 lg:px-12 py-8">
                {/* Header */}
                <div className="mb-12 flex justify-between items-end border-b border-white/5 pb-8">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                      <span className="text-orange-500 font-bold text-xs tracking-widest uppercase">System Operational</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                      Diagnostic Centre
                    </h1>
                  </div>
                  <div className="hidden md:block text-right space-y-1">
                    <div className="text-2xl font-mono font-bold text-white">v2.4.0</div>
                    <div className="text-xs text-gray-500 font-bold tracking-widest uppercase">Stable Build</div>
                  </div>
                </div>

                {/* Upload & Analysis Area */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <UploadArea onFileSelect={handleFileSelect} isAnalyzing={loading} />

                    {/* Analysis Tracker */}
                    {loading && (
                      <div className="bg-[#0a0a0a] rounded-2xl border border-white/10 p-6 space-y-4 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
                          <div className="h-full bg-orange-500 animate-progress-indeterminate"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Loader2 className="w-5 h-5 text-orange-500 animate-spin" />
                            <span className="text-white font-bold tracking-wide text-sm">Processing Sequences...</span>
                          </div>
                          <span className="text-orange-500 font-mono text-xs">T-MINUS 12s</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                            <span>SEGMENTATION</span>
                            <span className="text-orange-500">RUNNING</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                            <span>ANOMALY DET</span>
                            <span className="text-gray-600">QUEUED</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                            <span>REPORT GEN</span>
                            <span className="text-gray-600">WAITING</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    {result ? (
                      <div className="animate-in slide-in-from-bottom-8 duration-700">
                        <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-orange-900/10">
                          <div className="p-1 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 opacity-20"></div>
                          <div className="p-8">
                            {/* Visualization */}
                            <div className="mb-8 rounded-2xl overflow-hidden border border-white/5 bg-black/50">
                              <ScanVisualizer
                                imagePreview={result.image_preview}
                                dataSummary={result.data_summary}
                                modality={result.modality}
                              />
                            </div>

                            <div className="flex items-center justify-between mb-8">
                              <div>
                                <h3 className="text-2xl font-bold text-white mb-1">Analysis Complete</h3>
                                <p className="text-gray-400 text-sm">Confidence Score: <span className="text-orange-500 font-bold">{(result.confidence * 100).toFixed(1)}%</span></p>
                              </div>
                              <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center border border-orange-500/20">
                                <CheckCircle className="w-6 h-6" />
                              </div>
                            </div>

                            {/* Result Content */}
                            <div className="prose prose-invert prose-sm max-w-none text-gray-300">
                              <p>{result.prediction}</p>
                               {/* Removed mock note display as requested */}
                            </div>

                            <div className="mt-8 pt-8 border-t border-white/10 flex gap-4">
                              <button
                                className="flex-1 py-3 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition-colors text-xs uppercase tracking-widest shadow-lg"
                                onClick={downloadReport}
                              >
                                Detailed Report
                              </button>
                              <button
                                className="flex-1 py-3 bg-white/5 text-white border border-white/10 rounded-lg font-bold hover:bg-white/10 transition-colors text-xs uppercase tracking-widest"
                                onClick={resetAnalysis}
                              >
                                New Analysis
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full min-h-[400px] rounded-3xl border-2 border-dashed border-white/5 bg-white/5 flex flex-col items-center justify-center text-center p-8">
                        <ScanVisualizer imagePreview={preview} dataSummary="WAITING FOR INPUT" modality="MRI" />
                        <p className="mt-6 text-gray-500 text-sm font-medium max-w-xs">
                          Drag and drop DICOM or NIfTI files to initiate the autonomous diagnostic analysis.
                        </p>
                      </div>
                    )}

                    {/* Error State */}
                    {error && (
                      <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-center gap-4 text-red-400 animate-in fade-in slide-in-from-bottom-2">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <div className="flex-1 text-sm font-medium">{error}</div>
                        <button onClick={() => setError(null)} className="text-xs hover:underline uppercase font-bold tracking-widest">Dismiss</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
