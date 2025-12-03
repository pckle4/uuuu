import React from 'react';
import { ShieldCheck, EyeOff, Database, Server, Globe, Cookie } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-fadeIn">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Privacy Policy</h2>
        <p className="text-slate-600">Last Updated: March 2025</p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Core Privacy Commitment</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            NOWHILE operates on a <strong className="text-slate-900">client-side only</strong> architecture. 
            When you generate a QR code, the data you enter is processed entirely within your browser's memory using JavaScript. 
            It is <strong className="text-slate-900">never transmitted</strong> to our servers, and we do not store, log, or analyze the content of your QR codes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
               <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                 <Database size={18} className="text-blue-500" /> Data Collection
               </h4>
               <p className="text-sm text-slate-600 leading-relaxed">
                 We collect <strong>zero</strong> personal data. We do not require account registration, email addresses, or phone numbers to use the service. The generated images are created locally on your device.
               </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200">
               <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                 <Cookie size={18} className="text-amber-500" /> Cookies & Storage
               </h4>
               <p className="text-sm text-slate-600 leading-relaxed">
                 We do not use tracking cookies. We may use local storage strictly to persist your design preferences (colors, shapes) between sessions for your convenience.
               </p>
            </div>
        </div>

        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Third-Party Services</h3>
          <ul className="space-y-4 text-slate-600 text-sm">
            <li className="flex items-start gap-3">
               <Server size={16} className="mt-1 text-slate-400 shrink-0" />
               <div>
                 <strong className="text-slate-700">IP Detection (Optional):</strong> 
                 The IP address displayed in the footer is fetched via a direct call to <code>api.ipify.org</code> from your browser. This data is ephemeral and not stored by us.
               </div>
            </li>
            <li className="flex items-start gap-3">
               <Globe size={16} className="mt-1 text-slate-400 shrink-0" />
               <div>
                 <strong className="text-slate-700">Hosting:</strong> 
                 This static application is hosted on a Content Delivery Network (CDN). Standard access logs (IP, User Agent) may be processed by the infrastructure provider for security and DDoS protection purposes only.
               </div>
            </li>
          </ul>
        </div>

        <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 text-center">
          <p className="text-indigo-900 font-medium">
            For privacy inquiries, please contact us via our GitHub repository issues page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;