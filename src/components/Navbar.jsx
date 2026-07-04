import React, { useState } from 'react';
import { Menu, X, Search, Layers, Download } from 'lucide-react';

export default function Navbar({ currentView, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  // Map display titles to our internal matching state strings
  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'Categories', view: 'categories' },
    { name: 'Request App', view: 'request' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md border-b border-slate-800/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl premium-glow group-hover:scale-105 transition-transform duration-200">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              ALPHA<span className="text-blue-500">CIRCLE</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => onNavigate(link.view)}
                className={`text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  currentView === link.view ? 'text-blue-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/50 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 premium-glow active:scale-95">
              <Download className="w-4 h-4" />
              <span>Premium Pass</span>
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <div className="md:hidden flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-white">
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/30 border border-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-[#0B0F19] border-b border-slate-800 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3 bg-[#0C111D]">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                onNavigate(link.view);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-all cursor-pointer ${
                currentView === link.view ? 'text-blue-400 bg-blue-500/5' : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-800/80">
            <button className="flex items-center justify-center gap-2 w-full px-5 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
              <Download className="w-5 h-5" />
              <span>Premium Pass</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}