import React from 'react';
import { MousePointerClick, PenTool, Download, Zap, Printer, Smartphone, Ban, CheckCircle2 } from 'lucide-react';

const HowTo: React.FC = () => {
  const steps = [
    {
      icon: <MousePointerClick size={28} className="text-blue-600" />,
      title: "1. Select Category",
      desc: "Choose from 15+ data types. Use 'URL' for websites, 'WiFi' for network sharing, or 'UPI' for payments."
    },
    {
      icon: <PenTool size={28} className="text-purple-600" />,
      title: "2. Input Data",
      desc: "Fill out the fields. The preview updates instantly. Ensure all data is accurate before proceeding."
    },
    {
      icon: <Zap size={28} className="text-amber-500" />,
      title: "3. Customize",
      desc: "Add gradients, change corner shapes, and upload your brand logo. Use the 'Advanced' tab for error correction."
    },
    {
      icon: <Download size={28} className="text-emerald-600" />,
      title: "4. Export",
      desc: "Name your file and download in PNG/WebP for web, or SVG/EPS for high-quality print materials."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 animate-fadeIn">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Mastering QR Codes</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A complete guide to creating, customizing, and using QR codes effectively for your business or personal projects.
        </p>
      </div>

      {/* Step by Step */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20 relative">
         {/* Connector Line (Desktop) */}
         <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-10"></div>
         
        {steps.map((step, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center relative">
            <div className="w-16 h-16 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center mb-4 shadow-sm z-10">
              {step.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">{step.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Best Practices Grid */}
      <div className="mb-16">
         <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Pro Tips & Best Practices</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100">
               <h4 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                 <CheckCircle2 size={24} className="text-emerald-600" />
                 Do This
               </h4>
               <ul className="space-y-3">
                 <li className="flex gap-3 text-emerald-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0"></span>
                   <span>Use high contrast. Dark code on light background works best.</span>
                 </li>
                 <li className="flex gap-3 text-emerald-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0"></span>
                   <span>Leave a 'Quiet Zone' (margin) around the QR code so scanners can detect it.</span>
                 </li>
                 <li className="flex gap-3 text-emerald-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0"></span>
                   <span>Test with multiple devices (iOS and Android) before printing.</span>
                 </li>
                 <li className="flex gap-3 text-emerald-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0"></span>
                   <span>Use SVG format for large prints (banners, billboards) to avoid pixelation.</span>
                 </li>
               </ul>
            </div>

            <div className="bg-red-50 rounded-3xl p-8 border border-red-100">
               <h4 className="text-lg font-bold text-red-900 mb-4 flex items-center gap-2">
                 <Ban size={24} className="text-red-600" />
                 Avoid This
               </h4>
               <ul className="space-y-3">
                 <li className="flex gap-3 text-red-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                   <span>Don't invert colors (Light code on dark background) unless you test thoroughly.</span>
                 </li>
                 <li className="flex gap-3 text-red-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                   <span>Don't make the QR code too small. Minimum size should be 2x2 cm (0.8x0.8 in).</span>
                 </li>
                 <li className="flex gap-3 text-red-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                   <span>Don't cover the three corner squares (position markers) with images or logos.</span>
                 </li>
                 <li className="flex gap-3 text-red-800 text-sm font-medium">
                   <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                   <span>Don't use low-contrast color combinations like yellow on white.</span>
                 </li>
               </ul>
            </div>
         </div>
      </div>

      {/* Application Examples */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div>
             <div className="bg-slate-800 p-3 rounded-xl inline-block mb-4"><Printer size={24} className="text-blue-400" /></div>
             <h4 className="font-bold text-lg mb-2">For Print</h4>
             <p className="text-slate-400 text-sm">Perfect for business cards, flyers, menus, and product packaging. Use high error correction (Q or H) if adding logos.</p>
           </div>
           <div>
             <div className="bg-slate-800 p-3 rounded-xl inline-block mb-4"><Smartphone size={24} className="text-purple-400" /></div>
             <h4 className="font-bold text-lg mb-2">For Digital</h4>
             <p className="text-slate-400 text-sm">Share via email, social media, or TV screens. Screen resolution is lower than print, so ensure the code is large enough.</p>
           </div>
           <div>
             <div className="bg-slate-800 p-3 rounded-xl inline-block mb-4"><Zap size={24} className="text-yellow-400" /></div>
             <h4 className="font-bold text-lg mb-2">For Action</h4>
             <p className="text-slate-400 text-sm">Directly connect to WiFi, make UPI payments, or send SMS. Reduces friction for your end users.</p>
           </div>
        </div>
      </div>

    </div>
  );
};

export default HowTo;