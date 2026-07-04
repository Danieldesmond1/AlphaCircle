import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import AppCard from '../components/AppCard';
import { appsMockData } from '../data/appsMockData';
import { ShieldCheck, Zap, Sparkles } from 'lucide-react';

// 1. Accept the onAppClick prop right here
export default function Home({ onAppClick }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Real-time search filtering logic
  const filteredApps = appsMockData.filter((app) =>
    app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.tagline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 pb-24">
      {/* Cinematic Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-12 md:pt-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Next-Gen App Ecosystem</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          Unshackle Your Digital <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Workflow Intelligently.
          </span>
        </h1>
        
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
          Access heavily optimized, community-vetted, and completely pre-activated elite global applications without subscription blockades.
        </p>
      </section>

      {/* Dynamic Search Interface Layer */}
      <section className="px-4">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </section>

      {/* Trust Badges / Stats Banner */}
      <section className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
        <div className="flex items-center gap-4 p-5 bg-[#0F1524]/40 border border-slate-800/40 rounded-2xl">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400"><ShieldCheck /></div>
          <div>
            <h3 className="font-semibold text-white">100% Secure</h3>
            <p className="text-xs text-slate-400">Sandboxed & malware verified</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 bg-[#0F1524]/40 border border-slate-800/40 rounded-2xl">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400"><Zap /></div>
          <div>
            <h3 className="font-semibold text-white">Direct Pulls</h3>
            <p className="text-xs text-slate-400">High-speed mirrored downloads</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 bg-[#0F1524]/40 border border-slate-800/40 rounded-2xl">
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400"><Sparkles /></div>
          <div>
            <h3 className="font-semibold text-white">Fresh Patches</h3>
            <p className="text-xs text-slate-400">Updated daily by verified groups</p>
          </div>
        </div>
      </section>

      {/* App Grid View Showcase */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {searchQuery ? `Search Results (${filteredApps.length})` : 'Featured Direct Downloads'}
          </h2>
        </div>

        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApps.map((app) => (
              // 2. Wrap it with an onClick trigger and cursor utility
              <div 
                key={app.id} 
                onClick={() => onAppClick && onAppClick(app.id)} 
                className="cursor-pointer"
              >
                <AppCard app={app} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-slate-800 rounded-3xl">
            <p className="text-slate-400">No premium assets match your filter parameters.</p>
          </div>
        )}
      </section>
    </div>
  );
}