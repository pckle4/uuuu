import React, { useState } from 'react';
import { CATEGORIES, DEFAULT_DESIGN } from './constants';
import { QrCategory, QrData, QrDesignOptions, ViewState } from './types';
import InputSection from './components/InputSection';
import DesignPanel from './components/DesignPanel';
import LivePreview from './components/LivePreview';
import Footer from './components/Footer';
import HowTo from './components/HowTo';
import TechStack from './components/TechStack';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import Scanner from './components/Scanner';
import { QrCode, Menu, X, HelpCircle, Cpu, Github, ChevronDown, ChevronUp, ScanLine, Smartphone } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<QrCategory>(QrCategory.URL);
  const [inputData, setInputData] = useState<QrData>({ url: '' });
  const [design, setDesign] = useState<QrDesignOptions>(DEFAULT_DESIGN);
  const [view, setView] = useState<ViewState>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const handleCategoryChange = (id: QrCategory) => {
    setActiveCategory(id);
    setView('home');
  };

  const visibleCategories = showAllCategories ? CATEGORIES : CATEGORIES.slice(0, 11);

  const renderContent = () => {
    switch (view) {
      case 'scanner': return <Scanner />;
      case 'howto': return <HowTo />;
      case 'techstack': return <TechStack />;
      case 'privacy': return <Privacy />;
      case 'terms': return <Terms />;
      default:
        return (
           <div className="animate-fadeIn">
            {/* Categories Grid */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4 px-1">
                 <h2 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   Select Type
                 </h2>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {visibleCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`
                      flex flex-col items-center justify-center gap-3 p-4 rounded-2xl transition-all duration-300 relative overflow-hidden group
                      ${activeCategory === cat.id 
                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/30 scale-105 ring-2 ring-indigo-100 ring-offset-2' 
                        : 'bg-white text-slate-600 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:-translate-y-1'}
                    `}
                  >
                    <div className={`transition-transform duration-300 ${activeCategory === cat.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                      {React.cloneElement(cat.icon as React.ReactElement<any>, { size: 20 })}
                    </div>
                    <span className="text-[10px] font-bold text-center truncate w-full tracking-wide">{cat.label}</span>
                  </button>
                ))}
                
                {/* View All Button */}
                <button
                  onClick={() => setShowAllCategories(!showAllCategories)}
                  className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl transition-all duration-200 border-2 border-dashed border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 group"
                >
                  <div className="p-1.5 bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform text-indigo-500">
                    {showAllCategories ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-indigo-600">
                    {showAllCategories ? 'Show Less' : 'More...'}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Inputs & Customization */}
              <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
                <InputSection 
                  category={activeCategory} 
                  data={inputData} 
                  onChange={setInputData} 
                />
                <div className="glass-card rounded-[2.5rem] p-6 md:p-8">
                    <DesignPanel 
                    design={design} 
                    onChange={setDesign} 
                    />
                </div>
              </div>

              {/* Right Column: Preview */}
              <div className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-28 z-20 mb-8 lg:mb-0">
                <LivePreview 
                  category={activeCategory} 
                  data={inputData} 
                  design={design} 
                />
              </div>
            </div>
           </div>
        );
    }
  };

  return (
    <div className="min-h-screen text-slate-900 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-800 overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-blue-200/20 rounded-full blur-3xl animate-pulse-soft"></div>
      </div>

      {/* Header */}
      <header className="glass sticky top-4 mx-4 md:mx-auto max-w-7xl rounded-2xl z-50 transition-all mt-4 mb-6">
        <div className="px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('home')}>
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform duration-300">
                <QrCode size={20} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                NOWHILE
              </h1>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1.5 rounded-xl border border-slate-200/60 backdrop-blur-sm">
            <button 
              onClick={() => setView('home')}
              className={`px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wide transition-all ${view === 'home' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}
            >
              Create
            </button>
             <button 
              onClick={() => setView('scanner')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wide transition-all ${view === 'scanner' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}
            >
              <ScanLine size={14} /> Scan
            </button>
            <button 
              onClick={() => setView('howto')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wide transition-all ${view === 'howto' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}
            >
              Guide
            </button>
             <button 
              onClick={() => setView('techstack')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wide transition-all ${view === 'techstack' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}
            >
              Docs
            </button>
          </nav>
          
          <div className="hidden md:flex items-center gap-3">
             <a 
               href="#" 
               className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all hover:shadow-md active:scale-95"
             >
               <Github size={16} />
               <span>GitHub</span>
             </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg active:scale-95 transition-transform"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-xl absolute w-full rounded-b-2xl shadow-xl animate-fadeIn z-50">
            <div className="p-4 space-y-2">
              <button 
                onClick={() => { setView('home'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 bg-slate-50 flex items-center gap-3"
              >
                <QrCode size={18} /> QR Generator
              </button>
               <button 
                onClick={() => { setView('scanner'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <ScanLine size={18} /> Scanner
              </button>
              <button 
                onClick={() => { setView('howto'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <HelpCircle size={18} /> How It Works
              </button>
              <button 
                onClick={() => { setView('techstack'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <Cpu size={18} /> Tech Stack
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {renderContent()}
      </main>

      <Footer onNavigate={(v) => { setView(v); window.scrollTo(0,0); }} />
    </div>
  );
};

export default App;