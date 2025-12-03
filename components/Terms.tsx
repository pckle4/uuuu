import React from 'react';
import { ScrollText, AlertTriangle, CheckCircle, Ban } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-fadeIn">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Terms of Service</h2>
        <p className="text-slate-600">Effective Date: March 2025</p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 leading-relaxed">
                By accessing and using the NOWHILE QR Generator, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200">
               <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
                   <CheckCircle size={20} className="text-emerald-500" /> Permitted Use
               </h3>
               <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
                   <li>Personal and commercial use of generated QR codes.</li>
                   <li>Modification and branding of QR codes using our tools.</li>
                   <li>Distribution of generated QR codes in print or digital media.</li>
               </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200">
               <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
                   <Ban size={20} className="text-red-500" /> Prohibited Use
               </h3>
               <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
                   <li>Generating QR codes for malicious purposes (phishing, malware).</li>
                   <li>Embedding illegal, hateful, or abusive content.</li>
                   <li>Attempting to reverse engineer the platform code.</li>
               </ul>
            </div>
        </div>

        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="flex items-center gap-2 font-bold text-amber-900 mb-3">
                <AlertTriangle size={20} className="text-amber-600" /> Disclaimer of Warranties
            </h3>
            <p className="text-sm text-amber-800 leading-relaxed">
                The service is provided on an "AS IS" and "AS AVAILABLE" basis. NOWHILE makes no representations or warranties of any kind, express or implied, regarding the operation of the service or the accuracy of the generated QR codes. You are solely responsible for verifying the functionality of your QR codes before mass printing or distribution.
            </p>
        </div>

        <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-800">Intellectual Property</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
                The QR Code technology itself is a registered trademark of Denso Wave Incorporated. The generated images created by you using our tool are yours to own and use freely. The underlying software, design, and branding of the NOWHILE platform are the property of NOWHILE Inc.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;