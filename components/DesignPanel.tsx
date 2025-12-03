import React, { useState } from 'react';
import { QrDesignOptions } from '../types';
import { ChevronDown, Palette, Image as ImageIcon, Grid, Layout, Sliders, Maximize, EyeOff, Eye, ShieldCheck, Sparkles, Wand2 } from 'lucide-react';

interface DesignPanelProps {
  design: QrDesignOptions;
  onChange: (design: QrDesignOptions) => void;
}

const PRESET_TEMPLATES = [
    { name: 'Classic', color: '#000000', bg: '#ffffff', type: 'square' },
    { name: 'Neon', color: '#000000', bg: '#ffffff', gradient: { type: 'linear', rotation: 45, colorStops: [{offset: 0, color: '#f472b6'}, {offset: 1, color: '#4f46e5'}] }, type: 'extra-rounded' },
    { name: 'Ocean', color: '#0e7490', bg: '#ecfeff', type: 'dots' },
    { name: 'Forest', color: '#166534', bg: '#f0fdf4', type: 'classy-rounded' },
    { name: 'Midnight', color: '#ffffff', bg: '#0f172a', type: 'square' },
];

// --- HELPER COMPONENTS (Moved outside to prevent re-renders) ---

const AccordionItem = React.memo(({ title, id, icon, isOpen, onToggle, children }: { 
    title: string, 
    id: string, 
    icon: React.ReactNode, 
    isOpen: boolean, 
    onToggle: (id: string) => void, 
    children?: React.ReactNode 
}) => (
    <div className={`mb-4 rounded-2xl overflow-hidden transition-all duration-300 border ${isOpen ? 'bg-white shadow-lg border-indigo-100 scale-[1.01]' : 'bg-white/80 border-slate-200 hover:border-indigo-200'}`}>
      <button
        onClick={() => onToggle(id)}
        className="w-full flex items-center justify-between p-5 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl transition-colors ${isOpen ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
            {React.cloneElement(icon as React.ReactElement, { size: 18 })}
          </div>
          <span className={`font-bold text-sm ${isOpen ? 'text-indigo-900' : 'text-slate-700'}`}>{title}</span>
        </div>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-500' : 'text-slate-400'}`}>
             <ChevronDown size={20} />
        </div>
      </button>
      {isOpen && (
        <div className="p-5 pt-0 border-t border-slate-50 space-y-6 animate-fadeIn">
          <div className="pt-4">{children}</div>
        </div>
      )}
    </div>
));

const GradientControls = React.memo(({ pathPrefix, design, onUpdate }: { pathPrefix: string, design: QrDesignOptions, onUpdate: (path: string, value: any) => void }) => {
    // Helper to safely get nested values
    const getNestedValue = (obj: any, path: string) => {
        const parts = path.split('.');
        let current = obj;
        for(const part of parts) {
            if(current === undefined) return undefined;
            current = current[part];
        }
        return current;
    };

    // Extract gradient relative to the prefix
    // e.g. if pathPrefix is 'dotsOptions', we look for design.dotsOptions.gradient
    const gradient = getNestedValue(design, `${pathPrefix}.gradient`);
    const hasGradient = !!gradient;

    const toggleGradient = (enabled: boolean) => {
        if(enabled) {
            onUpdate(`${pathPrefix}.gradient`, {
                type: 'linear',
                rotation: 0,
                colorStops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#000000' }]
            });
        } else {
            onUpdate(`${pathPrefix}.gradient`, undefined);
        }
    }

    return (
      <div className="mt-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
               <Sparkles size={14} className="text-amber-500" />
               <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Gradient Effect</label>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={hasGradient} onChange={(e) => toggleGradient(e.target.checked)} className="sr-only peer" />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
        </div>
        
        {hasGradient && gradient && (
            <div className="space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase">Type</label>
                        <select 
                            value={gradient.type} 
                            onChange={(e) => onUpdate(`${pathPrefix}.gradient.type`, e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500 font-bold text-slate-700"
                        >
                            <option value="linear">Linear</option>
                            <option value="radial">Radial</option>
                        </select>
                    </div>
                     <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase">Rotation</label>
                        <input 
                            type="number" 
                            min="0" max="360"
                            value={gradient.rotation} 
                            onChange={(e) => onUpdate(`${pathPrefix}.gradient.rotation`, Number(e.target.value))}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500 font-bold text-slate-700"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                         <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase">Start Color</label>
                         <div className="flex items-center gap-2">
                            <input 
                                type="color" 
                                value={gradient.colorStops?.[0]?.color || '#000000'}
                                onChange={(e) => {
                                    const newStops = [...(gradient.colorStops || [])];
                                    newStops[0] = { offset: 0, color: e.target.value };
                                    if(!newStops[1]) newStops[1] = { offset: 1, color: '#000000'};
                                    onUpdate(`${pathPrefix}.gradient.colorStops`, newStops);
                                }}
                                className="w-full h-8 rounded cursor-pointer border border-slate-200 p-0.5"
                            />
                         </div>
                    </div>
                    <div className="flex-1">
                         <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase">End Color</label>
                         <div className="flex items-center gap-2">
                            <input 
                                type="color" 
                                value={gradient.colorStops?.[1]?.color || '#000000'}
                                onChange={(e) => {
                                    const newStops = [...(gradient.colorStops || [])];
                                    newStops[1] = { offset: 1, color: e.target.value };
                                    if(!newStops[0]) newStops[0] = { offset: 0, color: '#000000'};
                                    onUpdate(`${pathPrefix}.gradient.colorStops`, newStops);
                                }}
                                className="w-full h-8 rounded cursor-pointer border border-slate-200 p-0.5"
                            />
                         </div>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
});

const DesignPanel: React.FC<DesignPanelProps> = ({ design, onChange }) => {
  const [openSection, setOpenSection] = useState<string | null>('templates');
  const [recentColors, setRecentColors] = useState<string[]>(['#000000', '#ffffff', '#4f46e5', '#ef4444']);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const updateDesign = (path: string, value: any) => {
    const newDesign = { ...design };
    const parts = path.split('.');
    
    let current: any = newDesign;
    for(let i=0; i<parts.length - 1; i++){
        if(!current[parts[i]]) current[parts[i]] = {};
        current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = value;
    onChange(newDesign);

    // Track colors
    if(typeof value === 'string' && value.startsWith('#')) {
        if(!recentColors.includes(value)) {
            setRecentColors(prev => [value, ...prev].slice(0, 8));
        }
    }
  };

  const applyTemplate = (tpl: any) => {
    const newDesign = { ...design };
    newDesign.dotsOptions.color = tpl.color;
    newDesign.backgroundOptions.color = tpl.bg;
    newDesign.dotsOptions.type = tpl.type as any;
    
    if(tpl.gradient) {
        newDesign.dotsOptions.gradient = tpl.gradient;
    } else {
        delete newDesign.dotsOptions.gradient;
    }
    onChange(newDesign);
  };

  const hasCustomCorners = !!design.cornersSquareOptions || !!design.cornersDotOptions;
  const isInnerDotHidden = design.cornersDotOptions?.color === 'transparent';

  return (
    <div className="mt-8 animate-fadeIn">
      <h3 className="text-xl font-extrabold text-slate-800 mb-6 px-1 flex items-center gap-3">
        <Sliders size={22} className="text-indigo-600" /> 
        <span>Design Studio</span>
      </h3>
      
      <AccordionItem title="Templates" id="templates" icon={<Wand2 />} isOpen={openSection === 'templates'} onToggle={toggleSection}>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {PRESET_TEMPLATES.map((tpl) => (
                <button
                    key={tpl.name}
                    onClick={() => applyTemplate(tpl)}
                    className="flex flex-col items-center gap-2 group"
                >
                    <div className="w-12 h-12 rounded-xl border border-slate-200 shadow-sm transition-transform group-hover:scale-110 relative overflow-hidden" style={{ background: tpl.bg }}>
                        <div className="absolute inset-2 rounded-lg" style={{ background: tpl.gradient ? `linear-gradient(45deg, ${tpl.gradient.colorStops[0].color}, ${tpl.gradient.colorStops[1].color})` : tpl.color }}></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500">{tpl.name}</span>
                </button>
            ))}
        </div>
      </AccordionItem>

      <AccordionItem title="Dots & Patterns" id="dots" icon={<Grid />} isOpen={openSection === 'dots'} onToggle={toggleSection}>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Base Color</label>
          <div className="flex items-center gap-3 mb-4">
            <input 
              type="color" 
              value={design.dotsOptions.color}
              onChange={(e) => updateDesign('dotsOptions.color', e.target.value)}
              className="w-12 h-12 rounded-xl cursor-pointer border-4 border-white shadow-md hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
                 <span className="text-sm text-slate-700 font-bold font-mono">{design.dotsOptions.color.toUpperCase()}</span>
                 <span className="text-[10px] text-slate-400 font-bold uppercase">Hex Code</span>
            </div>
          </div>
          
          {/* Recent Colors */}
          <div className="flex flex-wrap gap-2 mb-4">
            {recentColors.map(c => (
                <button 
                    key={c} 
                    onClick={() => updateDesign('dotsOptions.color', c)}
                    className="w-6 h-6 rounded-full border border-slate-200 hover:scale-110 transition-transform"
                    style={{ background: c }}
                />
            ))}
          </div>

          <GradientControls pathPrefix="dotsOptions" design={design} onUpdate={updateDesign} />
        </div>
        <div className="mt-6">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Module Shape</label>
          <div className="grid grid-cols-3 gap-3">
            {['square', 'dots', 'rounded', 'classy', 'classy-rounded', 'extra-rounded'].map(type => (
              <button
                key={type}
                onClick={() => updateDesign('dotsOptions.type', type)}
                className={`py-3 px-2 text-[10px] font-bold uppercase rounded-xl border-2 transition-all ${
                  design.dotsOptions.type === type 
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'
                }`}
              >
                {type.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </AccordionItem>

      <AccordionItem title="Marker Customization" id="corners" icon={<Layout />} isOpen={openSection === 'corners'} onToggle={toggleSection}>
        <div className="space-y-6">
            <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Enable Custom Markers</label>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={hasCustomCorners} onChange={(e) => {
                       if (hasCustomCorners) {
                          const { cornersSquareOptions, cornersDotOptions, ...rest } = design;
                          onChange(rest);
                       } else {
                          onChange({
                             ...design,
                             cornersSquareOptions: { type: 'square', color: design.dotsOptions.color },
                             cornersDotOptions: { type: 'square', color: design.dotsOptions.color }
                          });
                       }
                    }} className="sr-only peer" />
                    <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
            </div>

            {hasCustomCorners ? (
              <div className="space-y-6 animate-fadeIn">
                <div>
                    <label className="text-xs font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                        Outer Frame
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Color</label>
                             <input 
                                type="color" 
                                value={design.cornersSquareOptions?.color || '#000000'}
                                onChange={(e) => updateDesign('cornersSquareOptions.color', e.target.value)}
                                className="w-full h-10 rounded-lg cursor-pointer border border-slate-200 p-0.5"
                             />
                        </div>
                        <div>
                             <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Style</label>
                             <select 
                                value={design.cornersSquareOptions?.type || 'square'} 
                                onChange={(e) => updateDesign('cornersSquareOptions.type', e.target.value)}
                                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 outline-none"
                             >
                                <option value="square">Square</option>
                                <option value="dot">Dot</option>
                                <option value="extra-rounded">Rounded</option>
                             </select>
                        </div>
                    </div>
                </div>

                 <div>
                    <div className="flex items-center justify-between mb-3">
                        <label className="text-xs font-bold text-slate-800 flex items-center gap-2">
                             <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                             Inner Eye
                        </label>
                        <button 
                             onClick={() => updateDesign('cornersDotOptions.color', isInnerDotHidden ? '#000000' : 'transparent')}
                             className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-md transition-colors ${isInnerDotHidden ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500 hover:text-slate-700'}`}
                        >
                            {isInnerDotHidden ? <Eye size={12} /> : <EyeOff size={12} />} {isInnerDotHidden ? 'Show' : 'Hide'}
                        </button>
                    </div>
                    
                    <div className={`grid grid-cols-2 gap-4 transition-all duration-300 ${isInnerDotHidden ? 'opacity-40 grayscale pointer-events-none' : 'opacity-100'}`}>
                        <div>
                             <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Color</label>
                             <input 
                                type="color" 
                                value={design.cornersDotOptions?.color === 'transparent' ? '#000000' : (design.cornersDotOptions?.color || '#000000')}
                                onChange={(e) => updateDesign('cornersDotOptions.color', e.target.value)}
                                className="w-full h-10 rounded-lg cursor-pointer border border-slate-200 p-0.5"
                             />
                        </div>
                        <div>
                             <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Style</label>
                             <select 
                                value={design.cornersDotOptions?.type || 'square'} 
                                onChange={(e) => updateDesign('cornersDotOptions.type', e.target.value)}
                                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 outline-none"
                             >
                                <option value="square">Square</option>
                                <option value="dot">Dot</option>
                             </select>
                        </div>
                    </div>
                </div>
              </div>
            ) : (
                <div className="p-4 text-center bg-white rounded-xl border border-dashed border-slate-300">
                    <p className="text-xs font-bold text-slate-400">Default markers active</p>
                </div>
            )}
        </div>
      </AccordionItem>

      <AccordionItem title="Colors & Frame" id="bg" icon={<Palette />} isOpen={openSection === 'bg'} onToggle={toggleSection}>
         <div className="space-y-6">
             <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Background</label>
                <div className="flex items-center gap-3">
                    <input 
                    type="color" 
                    value={design.backgroundOptions.color}
                    onChange={(e) => updateDesign('backgroundOptions.color', e.target.value)}
                    className="w-12 h-12 rounded-xl cursor-pointer border-4 border-white shadow-md hover:scale-105 transition-transform"
                    />
                    <div className="flex flex-col">
                        <span className="text-sm text-slate-700 font-bold font-mono">{design.backgroundOptions.color.toUpperCase()}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Hex Code</span>
                    </div>
                </div>
                <GradientControls pathPrefix="backgroundOptions" design={design} onUpdate={updateDesign} />
            </div>
            
            <div className="pt-4 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Quiet Zone (Margin)
                </label>
                <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl">
                  <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      step="1"
                      value={design.margin}
                      onChange={(e) => updateDesign('margin', Number(e.target.value))}
                      className="flex-1"
                  />
                  <div className="w-12 text-right font-mono font-bold text-indigo-600 text-sm">
                    {design.margin}px
                  </div>
                </div>
            </div>
         </div>
      </AccordionItem>

      <AccordionItem title="Logo Integration" id="image" icon={<ImageIcon />} isOpen={openSection === 'image'} onToggle={toggleSection}>
        <div>
           <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Brand Logo</label>
           <div className="flex items-center gap-4">
                <label className="flex-1 cursor-pointer group">
                    <input 
                        type="file" 
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                            const reader = new FileReader();
                            reader.onload = (ev) => updateDesign('image', ev.target?.result);
                            reader.readAsDataURL(file);
                        }
                        }}
                    />
                    <div className="flex flex-col items-center justify-center gap-2 py-6 px-4 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 group-hover:bg-indigo-50 group-hover:border-indigo-300 transition-all">
                        <div className="p-2 bg-white rounded-full shadow-sm text-slate-400 group-hover:text-indigo-500 transition-colors">
                            <ImageIcon size={20} />
                        </div>
                        <span className="text-xs font-bold text-slate-500 group-hover:text-indigo-600">Upload Image</span>
                    </div>
                </label>
                {design.image && (
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-20 h-20 rounded-xl border border-slate-200 p-2 bg-white flex items-center justify-center relative shadow-md">
                            <img src={design.image} alt="Logo" className="max-w-full max-h-full object-contain" />
                            <button 
                                onClick={() => updateDesign('image', undefined)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors hover:scale-110"
                            >
                                <ShieldCheck size={12} className="rotate-45" />
                            </button>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">Active Logo</span>
                    </div>
                )}
           </div>
        </div>
        
        {design.image && (
            <div className="pt-6 space-y-6 animate-fadeIn">
                <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Scale</label>
                        <input 
                            type="range" 
                            min="0.1" 
                            max="0.5" 
                            step="0.01"
                            value={design.imageOptions.imageSize}
                            onChange={(e) => updateDesign('imageOptions.imageSize', parseFloat(e.target.value))}
                            className="w-full"
                        />
                </div>
                <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Margin</label>
                        <input 
                            type="range" 
                            min="0" 
                            max="20" 
                            step="1"
                            value={design.imageOptions.margin}
                            onChange={(e) => updateDesign('imageOptions.margin', Number(e.target.value))}
                            className="w-full"
                        />
                </div>
                <label className="flex items-center gap-3 cursor-pointer bg-white p-3 rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors">
                        <input 
                            type="checkbox"
                            checked={design.imageOptions.hideBackgroundDots}
                            onChange={(e) => updateDesign('imageOptions.hideBackgroundDots', e.target.checked)}
                            className="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                        />
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Clean Background</span>
                </label>
            </div>
        )}
      </AccordionItem>

      <AccordionItem title="Export Settings" id="advanced" icon={<Maximize />} isOpen={openSection === 'advanced'} onToggle={toggleSection}>
        <div className="space-y-6">
           {/* Size Control */}
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Output Resolution</label>
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-4 mb-2">
                    <input 
                    type="range" 
                    min="200" 
                    max="2000" 
                    step="100"
                    value={design.width} 
                    onChange={(e) => {
                        const val = Number(e.target.value);
                        onChange({ ...design, width: val, height: val });
                    }}
                    className="flex-1"
                    />
                    <div className="w-16 px-2 py-1 bg-white border border-slate-200 rounded text-xs font-mono font-bold text-center text-indigo-600">
                    {design.width}px
                    </div>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">Higher resolutions take longer to generate.</p>
             </div>
           </div>

           <div className="pt-4 border-t border-slate-100">
             <div className="flex items-center gap-2 mb-3">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Error Correction</label>
                  <div className="group relative">
                      <div className="cursor-help text-slate-400"><ShieldCheck size={14}/></div>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                          Higher levels allow the QR to be scanned even if partially damaged or covered by a logo.
                      </div>
                  </div>
             </div>
             <div className="grid grid-cols-4 gap-2">
              {[
                  { val: 'L', label: 'Low 7%' },
                  { val: 'M', label: 'Med 15%' },
                  { val: 'Q', label: 'Qrt 25%' },
                  { val: 'H', label: 'High 30%' }
              ].map((level) => (
                <button
                  key={level.val}
                  onClick={() => updateDesign('qrOptions.errorCorrectionLevel', level.val)}
                  className={`py-2 px-1 text-[10px] font-bold rounded-lg border-2 transition-all ${
                    design.qrOptions?.errorCorrectionLevel === level.val
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700' 
                      : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {level.val}
                </button>
              ))}
             </div>
           </div>
        </div>
      </AccordionItem>
    </div>
  );
};

export default DesignPanel;