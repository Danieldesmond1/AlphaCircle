import React, { useState } from 'react';
import { Send, Layers, ThumbsUp, HelpCircle, CheckCircle2, Clock, Flame } from 'lucide-react';

export default function RequestApp() {
  const [formData, setFormData] = useState({
    appName: '',
    platform: 'Windows',
    details: ''
  });

  // Mock live community request board data
  const [communityRequests, setCommunityRequests] = useState([
    {
      id: 1,
      name: "Figma Desktop Enterprise",
      platform: "macOS",
      votes: 342,
      status: "Patching",
      time: "2 hrs ago"
    },
    {
      id: 2,
      name: "Unreal Engine 5.5 Pro Shader Pack",
      platform: "Windows",
      votes: 189,
      status: "Searching",
      time: "5 hrs ago"
    },
    {
      id: 3,
      name: "DaVinci Resolve Studio 19",
      platform: "Windows",
      votes: 512,
      status: "Released",
      time: "1 day ago"
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.appName) return;
    
    // Simulate adding to the board
    const newRequest = {
      id: Date.now(),
      name: formData.appName,
      platform: formData.platform,
      votes: 1,
      status: "Searching",
      time: "Just now"
    };

    setCommunityRequests([newRequest, ...communityRequests]);
    setFormData({ appName: '', platform: 'Windows', details: '' });
  };

  const handleVote = (id) => {
    setCommunityRequests(communityRequests.map(req => 
      req.id === id ? { ...req, votes: req.votes + 1 } : req
    ));
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Released':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20"><CheckCircle2 className="w-3 h-3" /> Released</span>;
      case 'Patching':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20"><Flame className="w-3 h-3 animate-pulse" /> Patching</span>;
      default:
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20"><Clock className="w-3 h-3" /> Searching</span>;
    }
  };

  return (
    <div className="pb-24 animate-fadeIn space-y-12">
      {/* Page Header */}
      <section className="max-w-3xl space-y-3">
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
          Community <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Request Terminal</span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base">
          Can't find a specific tool or patch? Drop the details below. Our global verification network and reverse engineers look at the most upvoted items daily.
        </p>
      </section>

      {/* Main Grid Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        
        {/* Left Side: Submission Panel Container */}
        <div className="lg:col-span-2 bg-[#0F1524]/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />
          
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-400" />
            <span>Launch Request</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Application Name</label>
              <input
                type="text"
                value={formData.appName}
                onChange={(e) => setFormData({ ...formData, appName: e.target.value })}
                placeholder="e.g., Ableton Live 12 suite"
                className="w-full px-4 py-3 bg-[#0B0F19] text-white placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 text-sm transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target OS Platform</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                className="w-full px-4 py-3 bg-[#0B0F19] text-white rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 text-sm transition-colors cursor-pointer"
              >
                <option value="Windows">Windows Systems</option>
                <option value="macOS">macOS Systems</option>
                <option value="Linux / Other">Linux Distributions</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Additional Metadata / Requirements</label>
              <textarea
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                placeholder="Specify versions, custom sound banks, or external plug-ins required..."
                rows="4"
                className="w-full px-4 py-3 bg-[#0B0F19] text-white placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 text-sm transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl transition-all duration-200 shadow-lg active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Request</span>
            </button>
          </form>
        </div>

        {/* Right Side: Community Queue Board */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-purple-400" />
              <span>Active Queue ({communityRequests.length})</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">Click thumb icon to drop votes</span>
          </div>

          <div className="space-y-3">
            {communityRequests.map((req) => (
              <div 
                key={req.id}
                className="flex items-center justify-between gap-4 p-4 bg-[#0F1524]/20 border border-slate-800/80 rounded-xl hover:border-slate-800 transition-all duration-200 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center flex-wrap gap-2.5">
                    <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                      {req.name}
                    </h3>
                    <span className="text-[10px] font-medium text-slate-500 bg-slate-800/40 border border-slate-800/60 px-1.5 py-0.5 rounded">
                      {req.platform}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-2">
                    <span>{req.time}</span>
                    <span>•</span>
                    <span className="text-slate-400 font-semibold">{req.votes} community upvotes</span>
                  </div>
                </div>

                {/* Status Badge & Voting Interface Block */}
                <div className="flex items-center gap-4 shrink-0">
                  {getStatusBadge(req.status)}
                  <button
                    onClick={() => handleVote(req.id)}
                    className="p-2.5 bg-slate-800/40 hover:bg-blue-500/10 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-blue-400 rounded-xl transition-all duration-200 active:scale-90 cursor-pointer"
                  >
                    <ThumbsUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}