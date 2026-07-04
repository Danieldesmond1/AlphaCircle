import React, { useState } from 'react';
import { 
  Download, Star, ShieldCheck, ArrowLeft, Calendar, 
  Cpu, HardDrive, CheckCircle2, AlertTriangle, RefreshCw 
} from 'lucide-react';

export default function AppDetails({ app, onBack }) {
  // Fallback fallback mock item if none is passed during development
  const currentApp = app || {
    id: "adobe-photoshop-2026",
    title: "Adobe Photoshop 2026",
    tagline: "Pre-Activated Extended Pro Edition with AI Generative Fill bypass.",
    category: "Creative",
    version: "v27.2.1",
    fileSize: "3.4 GB",
    rating: 4.9,
    downloads: "142K",
    platforms: ["Windows", "macOS"],
    accentColor: "from-blue-500 to-cyan-400",
    status: "Verified Clean"
  };

  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="pb-24 animate-fadeIn">
      {/* Navigation Back Link */}
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-8 transition-colors group cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Marketplace</span>
      </button>

      {/* Hero Header Presentation Screen */}
      <div className="relative p-8 md:p-12 bg-[#0F1524]/40 border border-slate-800 rounded-3xl overflow-hidden mb-12 backdrop-blur-sm">
        <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${currentApp.accentColor} opacity-5 blur-3xl pointer-events-none`} />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                {currentApp.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                {currentApp.status}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              {currentApp.title}
            </h1>
            
            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              {currentApp.tagline}
            </p>

            {/* Quick Metrics */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-white font-semibold">{currentApp.rating}</span> (User Rating)
              </div>
              <div className="w-1.5 h-1.5 bg-slate-800 rounded-full hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span>Updated: June 2026</span>
              </div>
              <div className="w-1.5 h-1.5 bg-slate-800 rounded-full hidden sm:block" />
              <div className="text-slate-300">
                Version: <span className="text-blue-400 font-mono font-bold">{currentApp.version}</span>
              </div>
            </div>
          </div>

          {/* Action Call to Download */}
          <div className="bg-[#141C2F] border border-slate-800 p-6 rounded-2xl w-full md:w-80 flex flex-col gap-4 premium-glow shrink-0">
            <div className="flex justify-between items-center text-sm border-b border-slate-800 pb-3">
              <span className="text-slate-400">File Size:</span>
              <span className="text-white font-bold">{currentApp.fileSize}</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-slate-800 pb-3">
              <span className="text-slate-400">Total Downloads:</span>
              <span className="text-white font-bold">{currentApp.downloads}</span>
            </div>
            
            <button className="w-full flex items-center justify-center gap-3 py-4 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl transition-all duration-200 shadow-lg active:scale-[0.98]">
              <Download className="w-4 h-4" />
              <span>Download Direct Mirror</span>
            </button>
            <p className="text-[10px] text-slate-500 text-center leading-normal">
              By downloading, you acknowledge this is an unlocked community release. Run in sandboxed environments if required.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs & Content Split Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 px-2">
        {/* Left Side: Documentation Details */}
        <div className="lg:col-span-2 space-y-10">
          {/* Tab Navigation links */}
          <div className="flex border-b border-slate-800 gap-6">
            {['overview', 'installation', 'changelog'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                  activeTab === tab 
                    ? 'border-blue-500 text-white' 
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content Panes */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-xl font-bold text-white">About the Application</h3>
              <p className="text-slate-400 leading-relaxed">
                This patch provides full enterprise capabilities completely unlocked. It includes a custom injection block that stops internal background license verification and prevents telemetry callbacks to official verification nodes, guaranteeing complete offline stability.
              </p>
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" /> Pre-Cracked Checklist Notes:
                </h4>
                <ul className="text-xs text-slate-400 space-y-2 list-disc pl-5">
                  <li>AI Neural Filters and Cloud Save functions are bypass-restricted.</li>
                  <li>Inbuilt automated script completely disables anti-cheat/licensing background nodes.</li>
                  <li>Tested perfectly on both vanilla setups and customized workstations.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'installation' && (
            <div className="space-y-4 font-normal text-slate-400 leading-relaxed animate-fadeIn">
              <h3 className="text-xl font-bold text-white mb-2">Step-by-Step Patch Installation</h3>
              <div className="flex gap-4 p-4 bg-[#0F1524]/30 border border-slate-800/60 rounded-xl">
                <div className="text-blue-500 font-mono font-black text-lg">01</div>
                <div>Download the encrypted .zip mirror archive folder using the primary button above.</div>
              </div>
              <div className="flex gap-4 p-4 bg-[#0F1524]/30 border border-slate-800/60 rounded-xl">
                <div className="text-blue-500 font-mono font-black text-lg">02</div>
                <div>Turn off your device connection momentarily or block the program directory in your firewall rules setup.</div>
              </div>
              <div className="flex gap-4 p-4 bg-[#0F1524]/30 border border-slate-800/60 rounded-xl">
                <div className="text-blue-500 font-mono font-black text-lg">03</div>
                <div>Run the custom setup installer file and hit the "Patch Application License Key" checkbox button.</div>
              </div>
            </div>
          )}

          {activeTab === 'changelog' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-xl font-bold text-white">Release Optimization Logs</h3>
              <div className="border-l-2 border-slate-800 pl-6 space-y-4 py-2">
                <div>
                  <span className="text-xs font-bold text-blue-400 font-mono">{currentApp.version} (Latest Release)</span>
                  <p className="text-sm text-slate-300 mt-1">Fixed sporadic engine initialization crashes occurring on specific architecture pipelines. Re-encrypted secondary security hooks.</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 font-mono">v27.1.0</span>
                  <p className="text-sm text-slate-400 mt-1">Initial global pre-activated core platform launch crack. Tested completely secure.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Environment Hardware Telemetry Requirements */}
        <div className="space-y-6">
          <div className="bg-[#0F1524]/40 border border-slate-800 p-6 rounded-2xl space-y-4">
            <h3 className="font-bold text-white text-base tracking-tight flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>System Requirements</span>
            </h3>
            
            <div className="space-y-3 pt-2 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-800/60">
                <span className="text-slate-500 font-medium">OS Platform:</span>
                <span className="text-slate-300 font-semibold">{currentApp.platforms.join(' / ')}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800/60">
                <span className="text-slate-500 font-medium">Processor:</span>
                <span className="text-slate-300 font-semibold">Intel i5 / Apple M1 or greater</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800/60">
                <span className="text-slate-500 font-medium">Memory Allocation:</span>
                <span className="text-slate-300 font-semibold">8 GB RAM Minimum</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500 font-medium flex items-center gap-1">
                  <HardDrive className="w-3.5 h-3.5" /> Disk Storage:
                </span>
                <span className="text-slate-300 font-semibold">At least 5 GB empty space</span>
              </div>
            </div>
          </div>

          {/* Secure Assurance Scanner Block */}
          <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-2xl space-y-3">
            <h3 className="font-bold text-emerald-400 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Alpha Circle Shield Verified</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              This package was passed directly through automated VirusTotal scans and runtime behavior sandbox nodes. Zero signature anomalies discovered. Completely clean execution loop guaranteed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}