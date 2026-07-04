import React from 'react';
import { Layers, Laptop, Gamepad2, Music, CheckCircle2 } from 'lucide-react';

export default function Categories() {
  const categoriesList = [
    { name: "Creative Tools", icon: <Layers className="w-6 h-6 text-blue-400" />, count: "12 Apps" },
    { name: "Development / IDEs", icon: <Laptop className="w-6 h-6 text-purple-400" />, count: "8 Tools" },
    { name: "Audio Production", icon: <Music className="w-6 h-6 text-emerald-400" />, count: "5 Apps" },
    { name: "Gaming Patches", icon: <Gamepad2 className="w-6 h-6 text-amber-400" />, count: "14 Items" },
  ];

  return (
    <div className="pb-24 animate-fadeIn space-y-8">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
          Asset <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Categories</span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base">
          Browse our curated software index broken down by professional deployment pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categoriesList.map((cat, index) => (
          <div 
            key={index} 
            className="p-6 bg-[#0F1524]/40 border border-slate-800/80 rounded-2xl hover:border-slate-700/50 transition-all duration-300 backdrop-blur-sm space-y-4 group cursor-pointer"
          >
            <div className="p-3 bg-slate-800/40 rounded-xl w-fit group-hover:scale-105 transition-transform">
              {cat.icon}
            </div>
            <div>
              <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">{cat.name}</h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">{cat.count}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}