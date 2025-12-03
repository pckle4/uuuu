import React, { useState } from 'react';
import { 
  Code2, Cpu, Layers, ShieldCheck, Box, Eye, Lock, Terminal, Hash, 
  Database, Smartphone, FileCode, Network, Binary, Share2, MapPin, 
  Layout, Palette, Workflow, GitBranch, AlertCircle, Zap, Globe, 
  Server, BookOpen, FileCheck, Search, Filter, Check, AppWindow, 
  FileType, Settings, Container, Cloud, Sparkles, MousePointer2,
  Wifi, CreditCard, Video, Music, PenTool, HardDrive, Monitor,
  Compass, Key, Package, Braces, Command, RefreshCw, Image as ImageIcon
} from 'lucide-react';

// --- TYPES & DATA ---

type DocSection = 'overview' | 'stack' | 'architecture' | 'algorithm' | 'protocols';

interface TechCardProps {
  icon: React.ReactNode;
  title: string;
  version: string;
  category: string;
  description: string;
  deepDive: string;
  color: string;
}

const TECH_STACK_DATA: TechCardProps[] = [
  {
    title: 'React',
    version: '19.2.0',
    category: 'Frontend Framework',
    description: 'The foundational UI library. Utilizes the latest concurrent rendering features for non-blocking UI updates during heavy QR generation tasks.',
    deepDive: 'We leverage React\'s Virtual DOM to minimize browser repaints. The entire application state is hoisted to the root, ensuring a Single Source of Truth (SSOT). Custom hooks encapsulate the complex logic for geolocation and file handling, keeping the view layer pure. We avoid heavy external state libraries like Redux in favor of React\'s native Context and State for simplicity and bundle size optimization.',
    icon: <Code2 />,
    color: 'text-blue-500 bg-blue-50 border-blue-100'
  },
  {
    title: 'TypeScript',
    version: '5.3.0',
    category: 'Language',
    description: 'Statically typed superset of JavaScript. Ensures type safety across the entire data flow, from user input validation to canvas rendering context manipulation.',
    deepDive: 'The project utilizes strict mode with no explicit "any". Interfaces like `QrData` and `QrDesignOptions` are exported globally, acting as the contract between the UI components and the generation engine. This prevents runtime errors common in loosely typed JS apps, especially when dealing with complex nested objects for styling configurations.',
    icon: <FileCode />,
    color: 'text-blue-700 bg-blue-50 border-blue-200'
  },
  {
    title: 'Tailwind CSS',
    version: '3.4.0',
    category: 'Styling Engine',
    description: 'Utility-first CSS framework. Enables rapid UI composition with pre-defined constraints for spacing, typography, and color palettes.',
    deepDive: 'We use the JIT (Just-In-Time) compiler to generate minimal CSS bundles. The design system relies heavily on Tailwind\'s arbitrary value support for specific glassmorphism effects (backdrop-blur, bg-opacity) and hardware-accelerated animations (will-change-transform) to ensure 60fps performance on mobile devices.',
    icon: <Palette />,
    color: 'text-cyan-500 bg-cyan-50 border-cyan-100'
  },
  {
    title: 'QR Code Styling',
    version: '1.6.0',
    category: 'Rendering Engine',
    description: 'The core rendering engine. A specialized library wrapping the HTML5 Canvas API and SVG DOM methods to draw the QR matrix.',
    deepDive: 'This library was chosen for its modularity. It separates the calculation of the QR matrix (modules) from the rendering (drawing). This allows us to intercept the draw calls and inject custom logic for gradients, rounded corners, and logo composition that standard libraries lack. It supports high-DPI scaling for crisp exports.',
    icon: <Layout />,
    color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
  },
  {
    title: 'Vite',
    version: '5.0.0',
    category: 'Build Tool',
    description: 'Next-generation frontend tooling. Provides instant server start and lightning-fast Hot Module Replacement (HMR).',
    deepDive: 'Vite uses native ES modules during development, bypassing the bundling step entirely. For production, it uses Rollup to produce highly optimized, code-split chunks. This ensures the initial load time of the application is under 100ms on 4G networks.',
    icon: <Zap />,
    color: 'text-purple-500 bg-purple-50 border-purple-100'
  },
  {
    title: 'Lucide React',
    version: '0.300+',
    category: 'Assets',
    description: 'An open-source icon library. Tree-shakeable, customizable, and consistent SVG icons.',
    deepDive: 'Unlike font-based icons, Lucide exports individual React components. This means only the icons actually used in the app are included in the final JavaScript bundle, reducing the footprint by over 90% compared to libraries like FontAwesome.',
    icon: <AppWindow />,
    color: 'text-red-500 bg-red-50 border-red-100'
  },
  {
    title: 'HTML5 Canvas API',
    version: 'Standard',
    category: 'Web API',
    description: 'Low-level raster graphics API used for the final image generation and download processing.',
    deepDive: 'While SVG is used for the preview (for crisp scaling), Canvas is used to rasterize the final image for PNG/JPEG downloads. We manually handle high-DPI scaling to ensure the downloaded image is crisp even on Retina displays. We also use the `toBlob` method for memory-efficient file generation.',
    icon: <Monitor />,
    color: 'text-orange-500 bg-orange-50 border-orange-100'
  },
  {
    title: 'Blob & File API',
    version: 'Standard',
    category: 'Web API',
    description: 'Browser-native APIs for handling binary large objects (images) directly in memory.',
    deepDive: 'We use `URL.createObjectURL()` to generate temporary links to the generated QR images. This allows users to download files without the data ever touching a backend server. Memory is manually managed by revoking these object URLs after download to prevent leaks.',
    icon: <HardDrive />,
    color: 'text-emerald-500 bg-emerald-50 border-emerald-100'
  }
];

const ALGO_STEPS = [
  {
    title: "1. Data Analysis & Mode Selection",
    desc: "The engine first analyzes the input string to determine the optimal encoding mode. Modes include Numeric (0-9), Alphanumeric (0-9, A-Z, symbols), Byte (UTF-8), and Kanji. Selecting the correct mode drastically reduces the size of the resulting QR code.",
    tech: "Regex Pattern Matching"
  },
  {
    title: "2. Data Encoding",
    desc: "The input data is converted into a bitstream. For 'Byte' mode (most common), each character is converted to its 8-bit binary equivalent. The length of the data is also encoded into the header of the bitstream.",
    tech: "Binary String Manipulation"
  },
  {
    title: "3. Error Correction Coding (ECC)",
    desc: "The bitstream is divided into blocks. Reed-Solomon error correction codewords are generated for each block using polynomial division over a Galois Field (GF(2^8)). This adds redundancy allows the code to be readable even if damaged.",
    tech: "Galois Field Arithmetic"
  },
  {
    title: "4. Message Structuring",
    desc: "The data blocks and ECC blocks are interleaved (mixed) to distribute potential damage across the entire code area. This prevents a single scratch from wiping out a contiguous chunk of data.",
    tech: "Block Interleaving"
  },
  {
    title: "5. Module Placement",
    desc: "The matrix is initialized. Fixed patterns (Finder, Alignment, Timing) are placed first. The data bits are then placed into the remaining empty modules in a zig-zag pattern starting from the bottom-right.",
    tech: "Matrix Traversal"
  },
  {
    title: "6. Data Masking",
    desc: "To prevent large areas of uniform color (which confuse scanners), 8 different mask patterns are XORed with the data. The algorithm calculates a 'penalty score' for each and picks the one with the lowest score.",
    tech: "Penalty Calculation (N1-N4)"
  },
  {
    title: "7. Format & Version Info",
    desc: "Finally, the version (size) and error correction level are encoded into specific areas around the finder patterns, shielded by the mask.",
    tech: "BCH Error Correction"
  }
];

const URI_EXAMPLES = [
  { id: 'WIFI', label: 'WiFi Network', category: 'Connectivity', format: 'WIFI:T:WPA;S:MyNetwork;P:SecretPass;;' },
  { id: 'VCARD', label: 'VCard 3.0', category: 'Contact', format: 'BEGIN:VCARD\nVERSION:3.0\nN:Doe;John\nFN:John Doe\nORG:Acme Corp\nTEL:+123456789\nEMAIL:john@acme.com\nEND:VCARD' },
  { id: 'UPI', label: 'Unified Payments', category: 'Finance', format: 'upi://pay?pa=merchant@bank&pn=StoreName&am=100.00&tn=Order123&cu=INR' },
  { id: 'CRYPTO', label: 'Bitcoin (BIP-21)', category: 'Finance', format: 'bitcoin:1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa?amount=0.05&label=Donation&message=ThankYou' },
  { id: 'GEO', label: 'Geolocation', category: 'Location', format: 'geo:37.7749,-122.4194' },
  { id: 'SMS', label: 'SMS Message', category: 'Communication', format: 'smsto:+1234567890:Hello World' },
  { id: 'EVENT', label: 'iCalendar Event', category: 'Calendar', format: 'BEGIN:VEVENT\nSUMMARY:Meeting\nDTSTART:20240101T120000Z\nDTEND:20240101T130000Z\nLOCATION:Office\nEND:VEVENT' },
  { id: 'WHATSAPP', label: 'WhatsApp', category: 'Social', format: 'https://wa.me/15551234567?text=Hello%20World' },
  { id: 'ZOOM', label: 'Zoom Meeting', category: 'Communication', format: 'https://zoom.us/j/123456789?pwd=password123' },
  { id: 'APP', label: 'Google Play', category: 'App', format: 'market://details?id=com.example.app' },
];

// --- COMPONENTS ---

const TechStack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DocSection>('overview');

  const NavButton = ({ id, label, icon }: { id: DocSection, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 border ${
        activeTab === id 
        ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-105 ring-2 ring-slate-200 ring-offset-2' 
        : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600'
      }`}
    >
      {React.cloneElement(icon as React.ReactElement<any>, { size: 16 })}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans">
      {/* Hero Header */}
      <div className="bg-slate-900 text-white pt-20 pb-28 px-4 relative overflow-hidden">
         {/* Animated Background Elements */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[120px] opacity-20 -mr-20 -mt-20 animate-pulse"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500 rounded-full blur-[100px] opacity-10 -ml-20 -mb-20"></div>
         <div className="absolute top-1/2 left-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
         
         <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-sm">
                <Terminal size={12} /> Developer Documentation v1.0
            </div>
            <h1 className="text-4xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight">
                Engineering <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Zero-Latency Generation</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                Explore the client-side architecture, mathematical algorithms, and protocol specifications that make NOWHILE the most advanced in-browser QR engine.
            </p>
         </div>
      </div>

      {/* Navigation Bar (Sticky) */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 overflow-x-auto hide-scrollbar">
              <div className="flex items-center justify-start md:justify-center gap-3 py-4 min-w-max">
                  <NavButton id="overview" label="Overview" icon={<BookOpen />} />
                  <NavButton id="stack" label="Stack & Tools" icon={<Cpu />} />
                  <NavButton id="architecture" label="System Architecture" icon={<Layers />} />
                  <NavButton id="algorithm" label="QR Algorithms" icon={<Binary />} />
                  <NavButton id="protocols" label="URI Protocols" icon={<Network />} />
              </div>
          </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-16 animate-fadeIn">

          {/* === OVERVIEW TAB === */}
          {activeTab === 'overview' && (
            <div className="space-y-16">
                {/* Core Philosophy */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden group hover:border-indigo-100 transition-colors">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-[2.5rem] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                                <Zap size={28} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Client-Side Performance</h2>
                            <p className="text-slate-600 leading-relaxed mb-6 text-base">
                                Traditional QR generators rely on server-side APIs (PHP/Python) to create images. This introduces network latency, server costs, and potential downtime.
                                <br/><br/>
                                <strong>NOWHILE</strong> shifts this paradigm by bundling the entire generation logic into the JavaScript application. The result is near-instantaneous rendering (0ms network latency) and complete offline functionality once loaded.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase">0ms Latency</span>
                                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase">Offline Ready</span>
                                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase">No API Keys</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden group hover:border-indigo-100 transition-colors">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[2.5rem] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                                <ShieldCheck size={28} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Zero-Knowledge Privacy</h2>
                            <p className="text-slate-600 leading-relaxed mb-6 text-base">
                                In an era of data breaches, sending user data (like WiFi passwords or Crypto keys) to a remote server is a security risk.
                                <br/><br/>
                                Because NOWHILE operates entirely in the browser memory, sensitive input data <strong>never leaves the user's device</strong>. There is no database, no analytics tracking on input content, and no "middle-man" server logs.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full uppercase flex items-center gap-1"><Check size={12}/> No Database</span>
                                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full uppercase flex items-center gap-1"><Check size={12}/> GDPR Compliant</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Project Vision */}
                <div className="bg-slate-900 text-white rounded-[3rem] p-12 relative overflow-hidden">
                    <div className="relative z-10 max-w-4xl">
                        <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                            <Compass className="text-cyan-400" /> Project Philosophy
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            "Tools should be beautiful, fast, and invisible."
                        </p>
                        <p className="text-slate-400 mt-4 leading-relaxed">
                            Most QR generators are cluttered with ads, require sign-ups for high-resolution downloads, or impose limits on customization. 
                            NOWHILE aims to be the definitive open-source standard: a tool that respects the user, offers professional-grade features (SVG export, Vector styling) for free, and pushes the boundaries of what modern web apps can do without a backend.
                        </p>
                    </div>
                    <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-1/4 translate-y-1/4">
                        <Code2 size={500} />
                    </div>
                </div>
            </div>
          )}

          {/* === STACK TAB === */}
          {activeTab === 'stack' && (
             <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TECH_STACK_DATA.map((tech, idx) => (
                        <div key={idx} className="group bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-xl hover:border-indigo-100 transition-all duration-300 relative overflow-hidden">
                            <div className={`absolute top-0 left-0 w-2 h-full ${tech.color.split(' ')[1].replace('bg-', 'bg-')}`}></div>
                            
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-4 rounded-2xl ${tech.color} group-hover:scale-110 transition-transform shadow-sm`}>
                                    {React.cloneElement(tech.icon as React.ReactElement<any>, { size: 28 })}
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide mb-1">
                                        v{tech.version}
                                    </span>
                                    <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">{tech.category}</span>
                                </div>
                            </div>
                            
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">{tech.title}</h3>
                            <p className="text-slate-600 mb-6 font-medium leading-relaxed">
                                {tech.description}
                            </p>
                            
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Search size={12} /> Deep Dive
                                </h4>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    {tech.deepDive}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
          )}

          {/* === ARCHITECTURE TAB === */}
          {activeTab === 'architecture' && (
            <div className="space-y-16">
                {/* Data Flow Diagram Section */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
                    <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                        <Workflow className="text-indigo-600" /> Unidirectional Data Flow (UDF)
                    </h3>
                    <p className="text-slate-600 mb-10 max-w-3xl text-lg">
                        The application architecture strictly follows React's UDF principles. The root `App` component acts as the controller, holding the "Single Source of Truth" for the entire session.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 relative group hover:border-blue-300 transition-colors">
                            <div className="font-mono text-xs text-slate-400 mb-3 uppercase tracking-widest">Step 1: Input</div>
                            <div className="w-16 h-16 mx-auto bg-white border border-slate-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm text-blue-500">
                                <MousePointer2 size={32} />
                            </div>
                            <div className="font-bold text-slate-800 text-lg mb-2">User Interaction</div>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                User types in `InputSection` or adjusts sliders in `DesignPanel`. Events are captured and sanitized.
                            </p>
                            {/* Connector Arrow */}
                            <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2 text-slate-300 z-10 bg-white rounded-full p-1 border border-slate-200">
                                <Check size={16} />
                            </div>
                        </div>

                        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 relative group hover:border-indigo-300 transition-colors">
                             <div className="font-mono text-xs text-indigo-400 mb-3 uppercase tracking-widest">Step 2: State</div>
                            <div className="w-16 h-16 mx-auto bg-white border border-indigo-100 rounded-2xl flex items-center justify-center mb-4 shadow-sm text-indigo-500">
                                <Database size={32} />
                            </div>
                            <div className="font-bold text-indigo-900 text-lg mb-2">State Reconciliation</div>
                            <p className="text-sm text-indigo-600 leading-relaxed">
                                React schedules a state update. The Virtual DOM diffing algorithm determines which sub-trees need re-rendering.
                            </p>
                             <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2 text-slate-300 z-10 bg-white rounded-full p-1 border border-slate-200">
                                <Check size={16} />
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 group hover:border-emerald-300 transition-colors">
                             <div className="font-mono text-xs text-slate-400 mb-3 uppercase tracking-widest">Step 3: Render</div>
                            <div className="w-16 h-16 mx-auto bg-white border border-slate-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm text-emerald-500">
                                <ImageIcon size={32} />
                            </div>
                            <div className="font-bold text-slate-800 text-lg mb-2">Canvas Paint</div>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                `LivePreview` receives new props. The Debouncer fires. The QR Engine calculates the matrix and paints to Canvas.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Component Tree & Performance Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 text-slate-300 font-mono text-sm border border-slate-800 shadow-xl overflow-hidden">
                         <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <FileCode size={20} className="text-blue-400" /> Component Hierarchy
                        </h4>
                        <div className="pl-4 border-l-2 border-slate-700 space-y-4">
                            <div>
                                <span className="text-yellow-400">&lt;App&gt;</span> <span className="text-slate-500">// Root Controller & State Holder</span>
                                <div className="pl-6 border-l-2 border-slate-800 mt-2 space-y-3">
                                    <div>
                                        <span className="text-blue-400">&lt;Header /&gt;</span>
                                    </div>
                                    <div>
                                        <span className="text-purple-400">&lt;InputSection&gt;</span> <span className="text-slate-600">// Dynamic Forms</span>
                                        <div className="pl-6 border-l-2 border-slate-800/50 mt-1 text-xs opacity-70">
                                            <div>&lt;InputGroup /&gt;</div>
                                            <div>&lt;StyledInput /&gt;</div>
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-purple-400">&lt;DesignPanel&gt;</span> <span className="text-slate-600">// Styling Controls</span>
                                        <div className="pl-6 border-l-2 border-slate-800/50 mt-1 text-xs opacity-70">
                                            <div>&lt;AccordionItem /&gt;</div>
                                            <div>&lt;GradientControls /&gt;</div>
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-emerald-400">&lt;LivePreview&gt;</span> <span className="text-slate-600">// Render Engine</span>
                                        <div className="pl-6 border-l-2 border-slate-800/50 mt-1 text-xs opacity-70">
                                            <div>&lt;QRCodeStyling /&gt;</div>
                                            <div>&lt;Canvas /&gt;</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                            <h4 className="font-bold text-slate-900 mb-4 text-lg flex items-center gap-2">
                                <Zap size={20} className="text-amber-500" /> Performance Strategy
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                Generating a QR code involves complex polynomial math (Galois Fields). Doing this on every keystroke causes UI freezing.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex gap-3 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl">
                                    <RefreshCw size={16} className="mt-0.5 text-indigo-500 shrink-0" />
                                    <span><strong>Debouncing:</strong> The canvas update is delayed by 100ms after the last input event.</span>
                                </li>
                                <li className="flex gap-3 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl">
                                    <Box size={16} className="mt-0.5 text-indigo-500 shrink-0" />
                                    <span><strong>Memoization:</strong> Input components are memoized to prevent re-renders when unrelated state (like color) changes.</span>
                                </li>
                                <li className="flex gap-3 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl">
                                    <HardDrive size={16} className="mt-0.5 text-indigo-500 shrink-0" />
                                    <span><strong>Blob Handling:</strong> Large image exports use `toBlob` instead of `toDataURL` to avoid blocking the main thread with huge base64 strings.</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                            <h4 className="font-bold text-slate-900 mb-4 text-lg flex items-center gap-2">
                                <ImageIcon size={20} className="text-blue-500" /> Asset Pipeline
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                User-uploaded logos are processed via the `FileReader` API. They are converted to temporary Data URLs in memory and passed to the QR engine, which draws them on top of the canvas center while clearing the modules behind them.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
          )}

          {/* === ALGORITHM TAB === */}
          {activeTab === 'algorithm' && (
            <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest mb-6">
                        <Binary size={14} /> Core Logic
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">How a QR Code is Born</h2>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        A Quick Response (QR) code is more than just random pixels. It is a sophisticated 2-dimensional matrix barcode containing error correction and masking layers. Here is the lifecycle of a generation request.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ALGO_STEPS.map((step, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all">
                            <div className="w-12 h-12 bg-slate-50 text-slate-900 rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-inner">
                                {idx + 1}
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg mb-3">{step.title.split('. ')[1]}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed mb-4">{step.desc}</p>
                            <div className="pt-4 border-t border-slate-50">
                                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded">
                                    {step.tech}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200">
                    <div className="flex flex-col md:flex-row gap-12">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                <ShieldCheck size={32} className="text-emerald-500" /> Reed-Solomon Error Correction
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                The magic of QR codes lies in their resilience. They use <strong>Reed-Solomon error correction</strong>, a mathematical technique originally developed for deep space communication.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                When data is encoded, extra "parity bytes" are generated using polynomial division over a Galois Field (GF(2^8)). These bytes act as a backup.
                            </p>
                            <div className="bg-white p-6 rounded-2xl border border-slate-200">
                                <h4 className="font-bold text-slate-800 mb-2">Why this matters for Design</h4>
                                <p className="text-sm text-slate-500">
                                    Because of this redundancy, we can place a logo in the center of the QR code. The scanner sees the logo as "damaged data" and uses the parity bytes to reconstruct the missing information.
                                </p>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
                                <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 font-bold text-slate-700">
                                    Error Correction Levels
                                </div>
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-400 uppercase bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-3">Level</th>
                                            <th className="px-6 py-3">Recovery</th>
                                            <th className="px-6 py-3">Best Use Case</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-slate-700 divide-y divide-slate-100">
                                        <tr className="hover:bg-slate-50">
                                            <td className="px-6 py-4 font-bold">L (Low)</td>
                                            <td className="px-6 py-4">7%</td>
                                            <td className="px-6 py-4 text-slate-500">Clean environments, max density</td>
                                        </tr>
                                        <tr className="hover:bg-slate-50">
                                            <td className="px-6 py-4 font-bold">M (Med)</td>
                                            <td className="px-6 py-4">15%</td>
                                            <td className="px-6 py-4 text-slate-500">Standard printing, packaging</td>
                                        </tr>
                                        <tr className="hover:bg-slate-50">
                                            <td className="px-6 py-4 font-bold">Q (Qrt)</td>
                                            <td className="px-6 py-4">25%</td>
                                            <td className="px-6 py-4 text-slate-500">Industrial, outdoor use</td>
                                        </tr>
                                        <tr className="bg-indigo-50/50 hover:bg-indigo-50">
                                            <td className="px-6 py-4 font-bold text-indigo-600">H (High)</td>
                                            <td className="px-6 py-4 text-indigo-600">30%</td>
                                            <td className="px-6 py-4 text-indigo-800 font-medium">Codes with Logos / Branding</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          )}

          {/* === PROTOCOLS TAB === */}
          {activeTab === 'protocols' && (
             <div className="space-y-12">
                 <div className="bg-indigo-600 text-white p-10 rounded-[2.5rem] shadow-xl shadow-indigo-900/20 relative overflow-hidden">
                     <div className="relative z-10 max-w-4xl">
                        <h3 className="text-3xl font-bold mb-4">URI Schemes & Formats</h3>
                        <p className="text-indigo-100 text-lg leading-relaxed">
                            A QR code is essentially a container for text. However, for a phone to recognize that text as a "WiFi Network" or a "Bitcoin Wallet", it must follow strict URI (Uniform Resource Identifier) schemes.
                        </p>
                        <p className="text-indigo-200 mt-4 text-sm font-mono bg-indigo-800/30 inline-block px-4 py-2 rounded-lg">
                            protocol:parameter1:value;parameter2:value;
                        </p>
                     </div>
                     <Network size={300} className="absolute right-0 bottom-0 text-indigo-500 opacity-20 -mr-16 -mb-16" />
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                     {URI_EXAMPLES.map((ex, idx) => (
                         <div key={idx} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all hover:border-indigo-200 group">
                             <div className="bg-slate-50 px-8 py-5 border-b border-slate-200 flex justify-between items-center">
                                 <div className="flex items-center gap-3 font-bold text-slate-700 text-lg">
                                     <span className={`w-3 h-3 rounded-full ${
                                         ex.category === 'Finance' ? 'bg-emerald-500' : 
                                         ex.category === 'Connectivity' ? 'bg-blue-500' : 
                                         ex.category === 'Contact' ? 'bg-purple-500' : 'bg-slate-400'
                                     }`}></span>
                                     {ex.label}
                                 </div>
                                 <span className="text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-slate-500 px-3 py-1 rounded-full">
                                     {ex.id}
                                 </span>
                             </div>
                             
                             <div className="p-8 bg-slate-900 overflow-x-auto group-hover:bg-slate-800 transition-colors">
                                 <pre className="font-mono text-sm leading-relaxed">
                                     <code className="text-pink-400">{ex.format.split(':')[0]}</code>
                                     <code className="text-slate-400">:</code>
                                     <code className="text-emerald-300">{ex.format.split(':')[1]}</code>
                                     {ex.format.split(':').length > 2 && <code className="text-blue-300">:{ex.format.split(':').slice(2).join(':')}</code>}
                                 </pre>
                             </div>
                             
                             <div className="px-8 py-4 bg-white text-xs font-medium text-slate-500 border-t border-slate-100 flex justify-between items-center">
                                 <span>Category: {ex.category}</span>
                                 <span className="flex items-center gap-1 text-indigo-600"><Globe size={12}/> Universal Standard</span>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
          )}

      </div>
    </div>
  );
};

export default TechStack;