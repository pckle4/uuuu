import React, { useEffect, useState } from 'react';
import { QrCode, Github, Twitter, Globe, Heart, Shield, Terminal, Copyright, Zap, Clock, Server, Activity } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'howto' | 'techstack' | 'privacy' | 'terms') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [ip, setIp] = useState<string>('Detecting...');
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then(res => res.json())
      .then(data => setIp(data.ip))
      .catch(() => setIp('Unknown'));

    const timer = setInterval(() => {
        const now = new Date();
        setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + now.toLocaleDateString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 mt-auto border-t border-slate-900 overflow-hidden relative">
      {/* Background Animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
         <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600 rounded-full blur-3xl animate-float"></div>
         <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-600 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-900 pb-12 mb-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white group cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-2 rounded-xl shadow-lg shadow-indigo-900/20 group-hover:rotate-6 transition-transform duration-500">
                <QrCode size={24} className="text-white" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight block">NOWHILE</span>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">QR in NOWHILE</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              The next-generation QR code platform. 
              Beautiful, performant, and privacy-focused by design.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-slate-500 hover:text-white hover:bg-indigo-600 transition-all bg-slate-900 p-2 rounded-xl hover:scale-110"><Github size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-white hover:bg-blue-500 transition-all bg-slate-900 p-2 rounded-xl hover:scale-110"><Twitter size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-white hover:bg-emerald-500 transition-all bg-slate-900 p-2 rounded-xl hover:scale-110"><Globe size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold mb-6 text-sm uppercase tracking-wider flex items-center gap-2">
                <Zap size={14} className="text-yellow-500" /> Platform
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><button onClick={() => onNavigate('home')} className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">Generator Suite</button></li>
              <li><button onClick={() => onNavigate('techstack')} className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">Tech Stack</button></li>
              <li><button onClick={() => onNavigate('howto')} className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">User Guide</button></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">Enterprise Solutions</a></li>
            </ul>
          </div>

          {/* System Status & IP - Moved to 1st Floor Grid */}
          <div>
            <h4 className="text-slate-200 font-bold mb-6 text-sm uppercase tracking-wider flex items-center gap-2">
               <Activity size={14} className="text-emerald-500" /> System Status
            </h4>
            <div className="space-y-4">
               <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
                   <div className="p-2 bg-slate-800 rounded-lg text-indigo-400">
                       <Terminal size={16} />
                   </div>
                   <div>
                       <span className="block text-[10px] font-bold text-slate-500 uppercase">Your IP Address</span>
                       <span className="text-xs font-mono text-slate-200">{ip}</span>
                   </div>
               </div>
               <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
                   <div className="p-2 bg-slate-800 rounded-lg text-emerald-400">
                       <Server size={16} />
                   </div>
                   <div>
                       <span className="block text-[10px] font-bold text-slate-500 uppercase">Server Status</span>
                       <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                         <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Operational
                       </span>
                   </div>
               </div>
            </div>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold mb-6 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">Terms of Service</button></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block">Cookie Policy</a></li>
              <li className="flex items-center gap-2 text-emerald-500 pt-2">
                <Shield size={14} />
                <span className="text-xs font-bold uppercase">Secure & Encrypted</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4">
          <div className="flex flex-col gap-2 text-xs font-medium text-slate-600 md:max-w-lg">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Copyright size={12} />
              <span>{new Date().getFullYear()} NOWHILE Inc. All rights reserved.</span>
            </span>
            <span className="flex items-center gap-1 mt-1">
              Crafted with <Heart size={10} className="text-rose-600 fill-current animate-pulse" /> globally
            </span>
          </div>
          
          {/* Date & Time in Bottom Bar */}
          <div className="flex items-center gap-4 self-end md:self-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-full border border-slate-800 text-slate-400 font-mono text-xs shadow-inner group hover:border-indigo-900 transition-colors">
              <Clock size={14} className="text-indigo-500" />
              <span>{currentTime || 'Loading...'}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;