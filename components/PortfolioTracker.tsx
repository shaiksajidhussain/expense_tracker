
import React from 'react';
import { Asset } from '../types';
import { IndianRupee, TrendingUp, TrendingDown, ExternalLink, RefreshCw } from 'lucide-react';

const PortfolioTracker: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const totalInvested = assets.reduce((sum, a) => sum + a.investedValue, 0);
  const totalCurrent = assets.reduce((sum, a) => sum + a.currentValue, 0);
  const totalGain = totalCurrent - totalInvested;
  const gainPercent = (totalGain / totalInvested) * 100;

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Investment Portfolio</h2>
          <p className="text-gray-400">Tracking assets across Zerodha, Groww, and Banks.</p>
        </div>
        <button className="glass p-2 rounded-lg text-gray-400 hover:text-white transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Invested', value: totalInvested, color: 'text-gray-400' },
          { label: 'Current Value', value: totalCurrent, color: 'text-white' },
          { label: 'Total Returns', value: totalGain, color: totalGain >= 0 ? 'text-emerald-400' : 'text-red-400' },
          { label: 'Returns %', value: gainPercent.toFixed(2) + '%', color: totalGain >= 0 ? 'text-emerald-400' : 'text-red-400', isRaw: true },
        ].map((stat, idx) => (
          <div key={idx} className="glass p-5 rounded-2xl">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</div>
            <div className={`text-xl font-bold ${stat.color} flex items-center`}>
              {!stat.isRaw && <IndianRupee size={16} strokeWidth={3} />}
              {typeof stat.value === 'number' ? stat.value.toLocaleString('en-IN') : stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assets.map((asset) => (
          <div key={asset.id} className="glass p-6 rounded-2xl group relative overflow-hidden transition-all hover:bg-white/[0.06]">
            <div className={`absolute top-0 right-0 w-1 h-full ${asset.changePercent >= 0 ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full mb-2 inline-block">
                  {asset.type}
                </span>
                <h3 className="text-lg font-bold text-white">{asset.name}</h3>
                <p className="text-sm text-gray-500 font-medium">via {asset.broker}</p>
              </div>
              <div className={`flex items-center gap-1 font-bold ${asset.changePercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {asset.changePercent >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {Math.abs(asset.changePercent)}%
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div>
                <div className="text-xs text-gray-500 uppercase font-semibold">Current Value</div>
                <div className="text-lg font-bold text-white flex items-center">
                  <IndianRupee size={14} />
                  {asset.currentValue.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500 uppercase font-semibold">Invested</div>
                <div className="text-base font-medium text-gray-400 flex items-center justify-end">
                  <IndianRupee size={12} />
                  {asset.investedValue.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
              <button className="text-gray-400 hover:text-white flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all">
                View in {asset.broker}
                <ExternalLink size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioTracker;
