import React from 'react';
import { Download, Star, ShieldCheck, Monitor, Apple, Terminal } from 'lucide-react';

export default function AppCard({ app }) {
  // Map raw text names to sleek Lucide React components dynamically
  const renderPlatformIcon = (platform) => {
    switch (platform.toLowerCase()) {
      case 'windows':
        return <Monitor className="w-3.5 h-3.5" title="Windows" />;
      case 'macos':
        return <Apple className="w-3.5 h-3.5" title="macOS" />;
      default:
        return <Terminal className="w-3.5 h-3.5" title="Linux" />;
    }
  };

  return (
    <div className="group relative bg-[#0F1524]/40 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700/50 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm flex flex-col justify-between overflow-hidden">
      
      {/* Premium Dynamic Background Accent Glow */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${app.accentColor} opacity-5 blur-2xl group-hover:opacity-15 transition-opacity duration-300 pointer-events-none`} />

      <div>
        {/* Header Telemetry Layer (Badges & Metrics) */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
            <ShieldCheck className="w-3.5 h-3.5" />
            {app.status}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/30 px-2.5 py-1 rounded-md border border-slate-800/50">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-slate-200 font-medium">{app.rating}</span>
          </div>
        </div>

        {/* Core Info Metadata */}
        <div className="space-y-1 mb-4">
          <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors duration-200">
            {app.title}
          </h3>
          <p className="text-xs text-blue-400/90 font-medium tracking-wide uppercase">{app.category}</p>
          <p className="text-slate-400 text-sm line-clamp-2 pt-1 font-normal leading-relaxed">
            {app.tagline}
          </p>
        </div>

        {/* Operating Systems Availability Badges */}
        <div className="flex items-center gap-1.5 mb-6">
          {app.platforms.map((platform) => (
            <div 
              key={platform} 
              className="p-1.5 bg-slate-800/40 text-slate-400 border border-slate-800 rounded-md flex items-center justify-center"
            >
              {renderPlatformIcon(platform)}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Interface: File Metrics & Direct CTA Action */}
      <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between gap-4 mt-auto">
        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Size</span>
            <span className="text-xs font-semibold text-slate-300">{app.fileSize}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">DLs</span>
            <span className="text-xs font-semibold text-slate-300">{app.downloads}</span>
          </div>
        </div>

        <button className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 rounded-xl border border-slate-700/60 hover:border-transparent transition-all duration-300 shadow-sm active:scale-95 group/btn">
          <span>Get Patch</span>
          <Download className="w-3.5 h-3.5 text-slate-400 group-hover/btn:text-white group-hover/btn:translate-y-0.5 transition-all" />
        </button>
      </div>
    </div>
  );
}