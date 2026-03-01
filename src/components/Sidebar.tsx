import React from 'react';
import { Sliders, TrendingUp, Users, Info } from 'lucide-react';

interface SidebarProps {
  demandGrowth: number;
  setDemandGrowth: (v: number) => void;
  competitionLevel: number;
  setCompetitionLevel: (v: number) => void;
}

export default function Sidebar({ demandGrowth, setDemandGrowth, competitionLevel, setCompetitionLevel }: SidebarProps) {
  return (
    <div className="w-80 bg-[#0F0F0F] border-r border-white/5 flex flex-col h-full">
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
            <Sliders className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Simulation</h2>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Scenario Controls</p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5 text-zinc-500" />
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Demand Growth</label>
              </div>
              <span className="text-xs font-bold text-emerald-500">+{demandGrowth}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={demandGrowth}
              onChange={(e) => setDemandGrowth(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <p className="text-[10px] text-zinc-600 leading-relaxed">
              Simulates population increase and consumer spending power shifts in the area.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-zinc-500" />
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Competition</label>
              </div>
              <span className="text-xs font-bold text-blue-500">{competitionLevel}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={competitionLevel}
              onChange={(e) => setCompetitionLevel(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <p className="text-[10px] text-zinc-600 leading-relaxed">
              Adjusts the density of existing businesses and their market share dominance.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
        <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-4">Market Insights</h3>
        <div className="space-y-4">
          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                <Info className="w-4 h-4 text-zinc-500" />
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                The <span className="text-white font-medium">Digital Twin</span> creates a virtual replica of your business to test profitability before physical launch.
              </p>
            </div>
          </div>
          
          <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10">
            <p className="text-[10px] font-bold text-emerald-500 uppercase mb-2">Pro Tip</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Locations with <span className="text-emerald-400">High Demand</span> and <span className="text-emerald-400">Low Competition</span> yield 40% faster ROI.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-white/5">
        <div className="flex items-center gap-2 text-[10px] text-zinc-600 uppercase tracking-widest">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          <span>System Authority: Active</span>
        </div>
      </div>
    </div>
  );
}
