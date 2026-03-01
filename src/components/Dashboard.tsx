import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  LogOut, 
  Map as MapIcon, 
  BarChart3, 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign,
  Layers,
  Globe
} from 'lucide-react';
import MapView from './Map';
import Sidebar from './Sidebar';
import AIAdvisor from './AIAdvisor';
import RevenueChart from './RevenueChart';
import { BusinessLocation, SimulationResult, AIAnalysis } from '../types';
import { getBusinessAdvice } from '../services/gemini';

// Mock data for initial shops
const INITIAL_SHOPS: BusinessLocation[] = [
  { id: '1', lat: 40.7128, lng: -74.0060, type: 'grocery', name: 'Downtown Market', demandScore: 85, supplyScore: 40 },
  { id: '2', lat: 40.7158, lng: -74.0080, type: 'bakery', name: 'Sweet Crumb', demandScore: 65, supplyScore: 70 },
  { id: '3', lat: 40.7118, lng: -74.0040, type: 'pharmacy', name: 'City Health', demandScore: 90, supplyScore: 30 },
  { id: '4', lat: 40.7148, lng: -74.0020, type: 'restaurant', name: 'The Bistro', demandScore: 75, supplyScore: 85 },
  { id: '5', lat: 40.7188, lng: -74.0090, type: 'mobile', name: 'Tech Hub', demandScore: 55, supplyScore: 60 },
  { id: '6', lat: 40.7108, lng: -74.0100, type: 'service', name: 'Quick Fix', demandScore: 45, supplyScore: 20 },
];

export default function Dashboard({ user, onLogout }: { user: any; onLogout: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState<[number, number]>([40.7128, -74.0060]);
  const [selectedLocation, setSelectedLocation] = useState<[number, number] | null>(null);
  const [demandGrowth, setDemandGrowth] = useState(25);
  const [competitionLevel, setCompetitionLevel] = useState(40);
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const runSimulation = useCallback(async (lat: number, lng: number) => {
    setAiLoading(true);
    
    // Simulate core metrics
    const baseDailyOrders = Math.floor(Math.random() * 50) + 30;
    const adjustedDailyOrders = Math.floor(baseDailyOrders * (1 + demandGrowth / 100) * (1 - competitionLevel / 200));
    const monthlyRevenue = adjustedDailyOrders * 25 * 30;
    const riskScore = Math.floor((competitionLevel * 0.7) + (Math.random() * 20));

    // Generate forecast
    const forecast = Array.from({ length: 6 }, (_, i) => ({
      month: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'][i],
      revenue: Math.floor(monthlyRevenue * (1 + (i * 0.05) + (demandGrowth / 500))),
    }));

    try {
      const analysis = await getBusinessAdvice({ lat, lng }, INITIAL_SHOPS, demandGrowth, competitionLevel);
      setSimulation({
        dailyOrders: adjustedDailyOrders,
        monthlyRevenue,
        riskScore,
        forecast,
        aiAnalysis: analysis
      });
    } catch (error) {
      console.error("AI Analysis failed", error);
    } finally {
      setAiLoading(false);
    }
  }, [demandGrowth, competitionLevel]);

  const handleLocationSelect = (lat: number, lng: number) => {
    setSelectedLocation([lat, lng]);
    runSimulation(lat, lng);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock search - just jitter the center
    const newLat = 40.7128 + (Math.random() - 0.5) * 0.02;
    const newLng = -74.0060 + (Math.random() - 0.5) * 0.02;
    setMapCenter([newLat, newLng]);
    handleLocationSelect(newLat, newLng);
  };

  return (
    <div className="flex h-screen bg-[#0A0A0A] text-white overflow-hidden">
      <Sidebar 
        demandGrowth={demandGrowth} 
        setDemandGrowth={setDemandGrowth} 
        competitionLevel={competitionLevel} 
        setCompetitionLevel={setCompetitionLevel} 
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0F0F0F]/50 backdrop-blur-md z-20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-emerald-500" />
              <span className="font-bold text-lg tracking-tight">AMD-BISMAP</span>
            </div>
            <form onSubmit={handleSearch} className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search location for Digital Twin analysis..."
                className="w-full bg-white/5 border border-white/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-emerald-500/30 transition-all"
              />
            </form>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-white uppercase tracking-wider">{user.username}</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Enterprise Tier</span>
            </div>
            <button 
              onClick={onLogout}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors text-zinc-400 hover:text-white"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-12 gap-8 h-full">
            
            {/* Left Column: Map and Metrics */}
            <div className="col-span-8 flex flex-col gap-8">
              <div className="h-[500px] relative">
                <MapView 
                  center={mapCenter} 
                  shops={INITIAL_SHOPS} 
                  onLocationSelect={handleLocationSelect}
                  selectedLocation={selectedLocation}
                />
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-6">
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="bg-[#141414] border border-white/10 p-6 rounded-2xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                      <Activity className="w-5 h-5 text-emerald-500" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Daily Orders</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-3xl font-bold">{simulation?.dailyOrders || '--'}</h4>
                    <span className="text-xs text-emerald-500 font-medium">+12% vs avg</span>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -2 }}
                  className="bg-[#141414] border border-white/10 p-6 rounded-2xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                      <DollarSign className="w-5 h-5 text-blue-500" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Monthly Revenue</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-3xl font-bold">${simulation?.monthlyRevenue.toLocaleString() || '--'}</h4>
                    <span className="text-xs text-blue-500 font-medium">Est. Gross</span>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -2 }}
                  className="bg-[#141414] border border-white/10 p-6 rounded-2xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Risk Score</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-3xl font-bold">{simulation?.riskScore || '--'}</h4>
                    <span className={`text-xs font-medium ${simulation && simulation.riskScore > 60 ? 'text-red-500' : 'text-amber-500'}`}>
                      {simulation ? (simulation.riskScore > 60 ? 'High Risk' : 'Moderate') : '--'}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Revenue Forecast Chart */}
              <div className="bg-[#141414] border border-white/10 p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-zinc-500" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest">6-Month Revenue Forecast</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Projected</span>
                    </div>
                  </div>
                </div>
                {simulation ? (
                  <RevenueChart data={simulation.forecast} />
                ) : (
                  <div className="h-[240px] flex items-center justify-center border border-dashed border-white/5 rounded-xl">
                    <p className="text-zinc-600 text-sm">Run simulation to view forecast</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: AI Advisor */}
            <div className="col-span-4 flex flex-col gap-8">
              <AIAdvisor analysis={simulation?.aiAnalysis || null} loading={aiLoading} />
              
              {/* Market Layers */}
              <div className="bg-[#141414] border border-white/10 p-6 rounded-2xl">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5" />
                  Market Layers
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Crowd Density', value: '84%', color: 'bg-emerald-500' },
                    { label: 'Supply Gap', value: '32%', color: 'bg-blue-500' },
                    { label: 'Purchasing Power', value: 'High', color: 'bg-purple-500' },
                    { label: 'Accessibility', value: '92%', color: 'bg-amber-500' },
                  ].map((layer) => (
                    <div key={layer.label} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <span className="text-xs text-zinc-400">{layer.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-white">{layer.value}</span>
                        <div className={`w-1.5 h-1.5 rounded-full ${layer.color}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
