import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="w-full max-w-2xl mx-auto relative group">
      {/* Background glow animation effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-md opacity-20 group-focus-within:opacity-40 transition duration-300"></div>
      
      <div className="relative flex items-center">
        <Search className="absolute left-5 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for premium cracked apps, IDEs, games..."
          className="w-full pl-14 pr-6 py-4 bg-[#0F1524]/90 text-white placeholder-slate-400 rounded-2xl border border-slate-800/80 focus:outline-none focus:border-blue-500/50 text-base md:text-lg backdrop-blur-md transition-all"
        />
      </div>
    </div>
  );
}