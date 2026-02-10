
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Sparkles, TrendingUp, AlertTriangle, Lightbulb, ChevronRight, Loader2 } from 'lucide-react';
import { generateFinancialInsights } from '../services/geminiService';
import { AppState, AIInsight } from '../types';

const AIInsights: React.FC<{ state: AppState }> = ({ state }) => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      const data = await generateFinancialInsights(state.transactions, state.assets);
      setInsights(data);
      setLoading(false);
    };
    fetchInsights();
  }, [state.transactions, state.assets]);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-red-400 border-red-500/20 bg-red-500/10';
      case 'Medium': return 'text-orange-400 border-orange-500/20 bg-orange-500/10';
      default: return 'text-blue-400 border-blue-500/20 bg-blue-500/10';
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Investment': return <TrendingUp size={24} className="text-emerald-400" />;
      case 'Alert': return <AlertTriangle size={24} className="text-orange-400" />;
      default: return <Lightbulb size={24} className="text-blue-400" />;
    }
  };

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <BrainCircuit size={28} />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            Smart Insights
            <Sparkles size={20} className="text-yellow-400 fill-yellow-400" />
          </h2>
          <p className="text-gray-400">Gemini 3.0 analyzed your portfolio and spend for Dec 2023.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-4">
          <Loader2 size={48} className="animate-spin text-blue-500" />
          <p className="animate-pulse">Analyzing patterns and market trends...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {insights.map((insight, idx) => (
            <div key={idx} className="glass p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-2xl">
                  {getCategoryIcon(insight.category)}
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getImpactColor(insight.impact)}`}>
                  {insight.impact} Impact
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{insight.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                {insight.description}
              </p>

              <button className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all border border-white/10">
                {insight.actionLabel}
                <ChevronRight size={18} />
              </button>
            </div>
          ))}

          {/* Gamified Health Score Card */}
          <div className="md:col-span-2 glass p-8 rounded-3xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border-blue-500/20 flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="url(#gradient)" strokeWidth="12" strokeDasharray="440" strokeDashoffset="440" className="animate-[dash_2s_ease-in-out_forwards]" style={{ strokeDashoffset: 440 - (440 * 78) / 100 }} />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-white">78</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase">Health Score</span>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Great progress, Aditi!</h3>
              <p className="text-gray-400 mb-6">Your financial health is better than 84% of users in your income group. Focus on reducing misc categories to hit 85+.</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">Diversified Portfolio</span>
                <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">Low EMI-to-Income</span>
                <span className="bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-xs font-bold border border-red-500/20">High Dining Spend</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
};

export default AIInsights;
