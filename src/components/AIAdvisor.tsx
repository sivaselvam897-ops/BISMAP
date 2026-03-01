import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, ShieldAlert, DollarSign, Target, CheckCircle2 } from 'lucide-react';
import { AIAnalysis } from '../types';

interface AIAdvisorProps {
  analysis: AIAnalysis | null;
  loading: boolean;
}

export default function AIAdvisor({ analysis, loading }: AIAdvisorProps) {
  if (loading) {
    return (
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-zinc-400 text-sm font-medium">AI Advisor is analyzing market dynamics...</p>
        <p className="text-zinc-600 text-xs mt-2 italic">Processing crowd density, supply gaps, and competition data</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center text-center">
        <Sparkles className="w-10 h-10 text-zinc-700 mb-4" />
        <p className="text-zinc-500 text-sm">Select a location on the map to receive AI-driven business intelligence.</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#141414] border border-white/10 rounded-2xl p-6 h-full overflow-y-auto custom-scrollbar"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20">
            <Sparkles className="w-4 h-4 text-emerald-500" />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">Pro AI Advisor</h3>
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Live Analysis</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Recommended Type</p>
          <div className="flex items-center gap-2">
            <Target className="w-3.5 h-3.5 text-emerald-500" />
            <p className="text-sm font-semibold text-white">{analysis.recommendedType}</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Budget Range</p>
          <div className="flex items-center gap-2">
            <DollarSign className="w-3.5 h-3.5 text-blue-500" />
            <p className="text-sm font-semibold text-white">{analysis.budgetRange}</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Competition</p>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
            <p className="text-sm font-semibold text-white">{analysis.competitionLevel}</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Confidence Score</p>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <p className="text-sm font-semibold text-white">{analysis.confidenceScore}%</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Market Strategy</h4>
          <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl">
            <p className="text-sm text-zinc-300 leading-relaxed italic">
              "{analysis.strategy}"
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 uppercase tracking-widest">
            <span>Expected Revenue</span>
            <span className="text-emerald-500 font-bold">{analysis.expectedRevenue} /mo</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${analysis.confidenceScore}%` }}
              className="h-full bg-emerald-500"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
