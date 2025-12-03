import React, { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { QrData, QrDesignOptions, QrCategory } from '../types';
import { Download, RefreshCw, Sparkles, Image as ImageIcon, Check, Share2, Copy } from 'lucide-react';

interface LivePreviewProps {
  category: QrCategory;
  data: QrData;
  design: QrDesignOptions;
}

const buildQrContent = (category: QrCategory, data: QrData): string => {
  switch (category) {
    case QrCategory.URL: return data.url || 'https://example.com';
    case QrCategory.TEXT: return data.text || 'Hello NOWHILE';
    case QrCategory.EMAIL: return `mailto:${data.email || ''}?subject=${data.subject || ''}&body=${data.body || ''}`;
    case QrCategory.WIFI: return `WIFI:T:${data.encryption || 'WPA'};S:${data.ssid || ''};P:${data.password || ''};H:${data.hidden ? 'true' : 'false'};;`;
    case QrCategory.PHONE: return `tel:${data.countryCode || ''}${data.phone || ''}`;
    case QrCategory.SMS: return `smsto:${data.countryCode || ''}${data.phone || ''}:${data.text || ''}`;
    case QrCategory.WHATSAPP: return `https://wa.me/${(data.countryCode || '').replace('+', '')}${data.phone?.replace(/\+/g, '') || ''}?text=${encodeURIComponent(data.text || '')}`;
    case QrCategory.GEO: return `geo:${data.lat || '0'},${data.lng || '0'}`;
    case QrCategory.EVENT: 
      return `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${data.eventTitle || 'Event'}
DTSTART:${(data.startTime || '').replace(/-|:|\.\d\d\d/g, '')}
DTEND:${(data.endTime || '').replace(/-|:|\.\d\d\d/g, '')}
LOCATION:${data.location || ''}
DESCRIPTION:${data.description || ''}
END:VEVENT
END:VCALENDAR`;
    case QrCategory.VCARD:
      return `BEGIN:VCARD
VERSION:3.0
N:${data.lastName || ''};${data.firstName || ''}
FN:${data.firstName || ''} ${data.lastName || ''}
ORG:${data.organization || ''}
TITLE:${data.position || ''}
TEL:${data.cell || ''}
EMAIL:${data.email || ''}
URL:${data.website || ''}
ADR:;;${data.street || ''};${data.city || ''};;${data.zip || ''};${data.country || ''}
END:VCARD`;
    case QrCategory.CRYPTO: 
      const amount = data.cryptoAmount ? `?amount=${data.cryptoAmount}` : '';
      const label = data.cryptoLabel ? `&label=${data.cryptoLabel}` : '';
      const message = data.cryptoMessage ? `&message=${data.cryptoMessage}` : '';
      return `${data.cryptoType?.toLowerCase() || 'bitcoin'}:${data.cryptoAddress || ''}${amount}${label}${message}`;
    case QrCategory.ZOOM: 
      return data.url || `https://zoom.us/j/${data.meetingId || ''}?pwd=${data.meetingPass || ''}`;
    case QrCategory.SKYPE: return `skype:${data.skypeUser || ''}?${data.skypeType || 'call'}`;
    case QrCategory.PAYPAL: 
      const base = `https://www.paypal.com/cgi-bin/webscr?cmd=`;
      const typeCmd = data.paypalType === 'donate' ? '_donations' : data.paypalType === 'cart' ? '_cart&add=1' : '_xclick';
      let ppUrl = `${base}${typeCmd}&business=${data.paypalEmail}`;
      if(data.paypalCurrency) ppUrl += `&currency_code=${data.paypalCurrency}`;
      if(data.paypalAmount) ppUrl += `&amount=${data.paypalAmount}`;
      return ppUrl;
    case QrCategory.UPI:
      const params = new URLSearchParams();
      if (data.upiVpa) params.append('pa', data.upiVpa);
      if (data.upiName) params.append('pn', data.upiName);
      if (data.upiAmount) params.append('am', data.upiAmount);
      if (data.upiNote) params.append('tn', data.upiNote);
      params.append('cu', 'INR');
      return `upi://pay?${params.toString()}`;
    case QrCategory.APP_STORE:
        if (data.appStoreType === 'google') return `market://details?id=${data.appStoreId || ''}`;
        return `https://apps.apple.com/app/id${data.appStoreId || ''}`;
    case QrCategory.FACEBOOK: return `https://www.facebook.com/${data.facebookUser || ''}`;
    case QrCategory.INSTAGRAM: return `https://www.instagram.com/${data.instagramUser || ''}`;
    case QrCategory.TWITTER: return `https://twitter.com/${data.twitterUser || ''}`;
    case QrCategory.LINKEDIN: return `https://www.linkedin.com/in/${data.linkedinUser || ''}`;
    case QrCategory.YOUTUBE: return `https://www.youtube.com/@${data.youtubeUser || ''}`;
    default: return data.url || 'https://example.com';
  }
};

const LivePreview: React.FC<LivePreviewProps> = ({ category, data, design }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [fileName, setFileName] = useState(`nowhile-qr-${category.toLowerCase()}`);
  const [downloading, setDownloading] = useState<'png' | 'svg' | 'webp' | null>(null);
  const [copying, setCopying] = useState(false);
  
  // Initialize QRCode instance once with a lazy initializer
  const [qrCode] = useState<QRCodeStyling>(() => new QRCodeStyling({
    width: design.width,
    height: design.height,
    type: 'svg', // Use SVG for sharper rendering during preview
    ...design
  } as any));

  // Mount only once
  useEffect(() => {
    if (ref.current) {
       ref.current.innerHTML = ''; // Safety clear
       qrCode.append(ref.current);
    }
  }, [qrCode]);

  // Debounce updates to prevent DOM thrashing
  useEffect(() => {
    const timer = setTimeout(() => {
        qrCode.update({
            data: buildQrContent(category, data),
            width: design.width,
            height: design.height,
            ...design
        } as any);
    }, 100);

    return () => clearTimeout(timer);
  }, [category, data, design, qrCode]);

  const handleDownload = async (ext: 'png' | 'svg' | 'webp') => {
    setDownloading(ext);
    await new Promise(resolve => setTimeout(resolve, 300)); // UI feedback time
    try {
        await qrCode.download({ extension: ext, name: fileName || 'nowhile-qr' });
    } catch (e) {
        console.error("Download failed", e);
    }
    setDownloading(null);
  };

  const handleCopyImage = async () => {
      setCopying(true);
      try {
          const blob = await qrCode.getRawData('png');
          if (blob) {
              await navigator.clipboard.write([
                  new ClipboardItem({ 'image/png': blob })
              ]);
          }
      } catch (e) {
          console.error("Copy failed", e);
          alert("Failed to copy image. Browser may not support this.");
      }
      setTimeout(() => setCopying(false), 2000);
  };

  const handleShare = async () => {
      try {
          const blob = await qrCode.getRawData('png');
          if (blob && navigator.share) {
              const file = new File([blob], 'qr.png', { type: 'image/png' });
              await navigator.share({
                  title: 'My QR Code',
                  text: 'Check out this QR Code created with NOWHILE',
                  files: [file]
              });
          } else {
              alert("Web Share API not supported on this device/browser.");
          }
      } catch (e) {
          console.error("Share failed", e);
      }
  };

  return (
    <div className="relative glass-card rounded-[2.5rem] p-6 shadow-xl shadow-indigo-100 border border-white/60">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
         <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
            <Sparkles size={18} className="text-indigo-500 animate-pulse-soft"/>
            <span>Live Output</span>
         </h3>
         <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Ready</span>
         </div>
      </div>
      
      {/* QR Canvas Container */}
      <div className="w-full flex justify-center py-8 bg-slate-50/50 rounded-3xl border border-slate-100 mb-6 relative group overflow-hidden">
          {/* Animated Background Blob */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors"></div>
         
         <div className="relative z-10 p-4 bg-white rounded-2xl shadow-sm group-hover:shadow-md transition-all duration-500 group-hover:scale-105">
            <div ref={ref} className="overflow-hidden rounded-xl [&>canvas]:max-w-full [&>canvas]:h-auto [&>svg]:max-w-full [&>svg]:h-auto" />
         </div>

         {/* Overlay Actions */}
         <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
                onClick={handleCopyImage}
                className="p-2 bg-white text-slate-600 rounded-lg shadow-sm hover:text-indigo-600 border border-slate-100"
                title="Copy Image to Clipboard"
            >
                {copying ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
            </button>
            <button 
                onClick={handleShare}
                className="p-2 bg-white text-slate-600 rounded-lg shadow-sm hover:text-indigo-600 border border-slate-100"
                title="Share QR"
            >
                <Share2 size={16} />
            </button>
         </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="relative group">
          <input 
            type="text" 
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="w-full px-5 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-slate-300 text-center"
            placeholder="Name your file..."
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
               <span className="text-xs font-bold text-slate-300">EDIT NAME</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => handleDownload('png')}
            disabled={!!downloading}
            className="col-span-2 group flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
          >
            {downloading === 'png' ? (
                <RefreshCw size={18} className="animate-spin" />
            ) : (
                <Download size={18} className="group-hover:animate-bounce" />
            )}
            <span>{downloading === 'png' ? 'Generating PNG...' : 'Download High-Res PNG'}</span>
          </button>

          <button 
            onClick={() => handleDownload('svg')}
            disabled={!!downloading}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-xs hover:bg-slate-50 active:scale-95 transition-all"
          >
             <span>SVG Vector</span>
          </button>
          
           <button 
            onClick={() => handleDownload('webp')}
            disabled={!!downloading}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-xs hover:bg-slate-50 active:scale-95 transition-all"
          >
             <span>WebP Image</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LivePreview;