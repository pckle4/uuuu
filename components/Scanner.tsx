import React, { useState, useRef } from 'react';
import { Upload, Camera, FileText, Wifi, User, Globe, AlertCircle, ScanLine, X, Copy, Check, ArrowRight } from 'lucide-react';
import jsQR from 'jsqr';
import { ScannerData } from '../types';

const Scanner: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [scannedData, setScannedData] = useState<ScannerData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processImage = (file: File) => {
    setScanning(true);
    setError(null);
    setScannedData(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) {
             setError("Could not initialize canvas");
             setScanning(false);
             return;
        }
        
        canvas.width = img.width;
        canvas.height = img.height;
        context.drawImage(img, 0, 0);
        
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });

        if (code) {
          const processed = analyzeQrData(code.data);
          setScannedData(processed);
        } else {
          setError("No QR code found. Please ensure the image is clear and well-lit.");
        }
        setScanning(false);
      };
      img.onerror = () => {
          setError("Failed to load image file.");
          setScanning(false);
      }
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processImage(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processImage(e.target.files[0]);
    }
  };

  const copyToClipboard = () => {
      if(scannedData?.raw) {
          navigator.clipboard.writeText(scannedData.raw);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
      }
  };

  const analyzeQrData = (raw: string): ScannerData => {
    const data: ScannerData = {
        raw,
        type: 'TEXT',
        metadata: {},
        timestamp: Date.now()
    };

    if (raw.startsWith('WIFI:')) {
        data.type = 'WIFI';
        const ssid = raw.match(/S:([^;]+)/)?.[1] || '';
        const pass = raw.match(/P:([^;]+)/)?.[1] || '';
        const type = raw.match(/T:([^;]+)/)?.[1] || '';
        data.metadata = { 'Network Name': ssid, 'Password': pass, 'Security': type };
    } else if (raw.startsWith('BEGIN:VCARD')) {
        data.type = 'VCARD';
        const name = raw.match(/FN:([^\n]+)/)?.[1] || '';
        const email = raw.match(/EMAIL.*:([^\n]+)/)?.[1] || '';
        const tel = raw.match(/TEL.*:([^\n]+)/)?.[1] || '';
        data.metadata = { 'Name': name, 'Email': email, 'Phone': tel };
    } else if (raw.startsWith('http')) {
        data.type = 'URL';
        try {
            data.metadata = { 'Domain': new URL(raw).hostname };
        } catch {
            data.metadata = { 'Domain': 'Invalid URL' };
        }
    }

    return data;
  };

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn pb-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">QR Scanner</h2>
        <p className="text-slate-500 max-w-lg mx-auto">Upload or drag & drop any QR code image. Our intelligent engine extracts hidden metadata like WiFi passwords and vCards instantly.</p>
      </div>

      <div 
        className={`relative glass-card rounded-[2.5rem] p-12 text-center transition-all duration-300 border-2 border-dashed group cursor-pointer
            ${dragActive ? 'border-indigo-500 bg-indigo-50/80 scale-[1.02]' : 'border-slate-300 hover:border-indigo-400 hover:bg-white/90'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !scanning && fileInputRef.current?.click()}
      >
        <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleChange}
        />

        <div className="flex flex-col items-center justify-center gap-6">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg
                ${scanning ? 'bg-indigo-100 text-indigo-600 animate-pulse' : 'bg-white text-indigo-600 group-hover:scale-110'}
            `}>
                {scanning ? <ScanLine size={40} className="animate-spin-slow" /> : <Upload size={40} />}
            </div>
            
            <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-800">
                    {scanning ? 'Analyzing QR...' : 'Drag & Drop QR Image'}
                </h3>
                <p className="text-slate-500 font-medium">or click to browse files</p>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">
               <span className="bg-slate-100 px-3 py-1 rounded-full">PNG</span>
               <span className="bg-slate-100 px-3 py-1 rounded-full">JPG</span>
               <span className="bg-slate-100 px-3 py-1 rounded-full">WEBP</span>
            </div>
        </div>
      </div>

      {error && (
          <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-2xl text-red-600 flex items-center gap-4 animate-fadeIn shadow-sm">
              <div className="p-2 bg-red-100 rounded-full"><AlertCircle size={24} /></div>
              <div>
                  <h4 className="font-bold">Scan Failed</h4>
                  <span className="text-sm opacity-90">{error}</span>
              </div>
          </div>
      )}

      {scannedData && (
          <div className="mt-10 space-y-8 animate-slideInRight">
              <div className="glass-card rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-100">
                  <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-6 flex items-center justify-between text-white">
                      <div className="flex items-center gap-4">
                          <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
                            {scannedData.type === 'WIFI' ? <Wifi size={24} /> : 
                             scannedData.type === 'VCARD' ? <User size={24} /> : 
                             scannedData.type === 'URL' ? <Globe size={24} /> : <FileText size={24} />}
                          </div>
                          <div>
                            <span className="font-bold tracking-wide text-lg block">{scannedData.type} Content</span>
                            <span className="text-xs text-indigo-100 opacity-80">Succesfully decoded</span>
                          </div>
                      </div>
                      <span className="text-xs font-mono bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                          {new Date(scannedData.timestamp).toLocaleTimeString()}
                      </span>
                  </div>
                  
                  <div className="p-8 md:p-10">
                      {/* Metadata Grid */}
                      {Object.keys(scannedData.metadata).length > 0 && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                              {Object.entries(scannedData.metadata).map(([key, value]) => (
                                  <div key={key} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors">
                                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">{key}</span>
                                      <span className="font-bold text-slate-800 break-words text-lg">{value}</span>
                                  </div>
                              ))}
                          </div>
                      )}

                      {/* Raw Data */}
                      <div className="bg-slate-900 rounded-2xl p-6 relative group mb-8">
                          <span className="absolute top-0 left-0 bg-slate-800 text-slate-400 text-[10px] font-bold uppercase px-4 py-1.5 rounded-br-2xl">Raw Payload</span>
                          <p className="text-slate-300 font-mono text-sm break-all pt-6 leading-relaxed">
                              {scannedData.raw}
                          </p>
                          <button 
                            onClick={copyToClipboard}
                            className="absolute top-4 right-4 p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all active:scale-95"
                            title="Copy to clipboard"
                          >
                              {copied ? <Check size={18} className="text-emerald-400"/> : <Copy size={18} />}
                          </button>
                      </div>

                      <div className="flex justify-center">
                          {scannedData.type === 'URL' && (
                              <a href={scannedData.raw} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 transition-all hover:scale-105 active:scale-95">
                                  <Globe size={20} /> Visit Website <ArrowRight size={18} />
                              </a>
                          )}
                          {scannedData.type === 'WIFI' && (
                              <div className="flex flex-col items-center gap-2">
                                  <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-2"><Wifi size={24}/></div>
                                  <p className="text-sm text-slate-500 font-medium max-w-xs text-center">
                                      Use the password above to connect to <strong className="text-slate-800">{scannedData.metadata['Network Name']}</strong>.
                                  </p>
                              </div>
                          )}
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Scanner;