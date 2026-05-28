import React, { useState } from 'react';
import { Swords, Zap } from 'lucide-react';

const glassClass = "bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl";

export default function Dashboard({ stats, onStart }) {
  const [domain, setDomain] = useState('Computer Science');
  
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-black italic flex justify-center items-center gap-3">
            <Zap className="text-cyan-400 w-10 h-10 fill-cyan-400"/> Solo Quiz <span className="text-purple-500">Pulse</span>
        </h1>
        <p className="text-slate-400 uppercase tracking-widest mt-2 text-sm font-bold">Infinite Survival Arena</p>
      </div>

      {/* Career Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-center">
        <div className={`${glassClass} p-6 border-yellow-500/20`}>
            <h3 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Personal Best</h3>
            <p className="text-4xl text-yellow-500 font-bold">{stats.high_score?.toLocaleString() || 0}</p>
        </div>
        <div className={`${glassClass} p-6 border-purple-500/20`}>
            <h3 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Lifetime XP</h3>
            <p className="text-4xl text-purple-400 font-bold">{stats.total_xp?.toLocaleString() || 0}</p>
        </div>
        <div className={`${glassClass} p-6 border-cyan-500/20`}>
            <h3 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Runs Played</h3>
            <p className="text-4xl text-cyan-400 font-bold">{stats.games_played?.toLocaleString() || 0}</p>
        </div>
      </div>

      {/* Mission Control */}
      <div className={`${glassClass} p-10 max-w-lg mx-auto text-center border-white/20`}>
        <h2 className="text-xl font-bold mb-6 uppercase tracking-widest text-slate-300">Select Domain</h2>
        <input 
            type="text" 
            value={domain} 
            onChange={(e) => setDomain(e.target.value)} 
            className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl mb-6 text-center text-xl font-medium focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all text-white" 
        />
        <button 
            onClick={() => onStart(domain)} 
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black tracking-widest uppercase py-5 rounded-xl text-lg flex justify-center items-center gap-3 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
        >
            <Swords /> Enter Arena
        </button>
      </div>
    </div>
  );
}