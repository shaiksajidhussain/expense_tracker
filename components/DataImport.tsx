
import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, AlertCircle, ExternalLink, Zap, Smartphone, Landmark, TrendingUp, Loader2 } from 'lucide-react';

const APP_CONNECTORS = [
  { id: 'paytm', name: 'Paytm', category: 'UPI & Wallet', status: 'connected', lastSync: '2 hours ago', icon: Smartphone, color: 'text-blue-400' },
  { id: 'phonepe', name: 'PhonePe', category: 'UPI & Wallet', status: 'connected', lastSync: '5 hours ago', icon: Smartphone, color: 'text-purple-400' },
  { id: 'zerodha', name: 'Zerodha', category: 'Brokerage', status: 'disconnected', lastSync: 'N/A', icon: TrendingUp, color: 'text-orange-400' },
  { id: 'groww', name: 'Groww', category: 'Brokerage', status: 'connected', lastSync: '1 day ago', icon: TrendingUp, color: 'text-emerald-400' },
  { id: 'hdfc', name: 'HDFC Bank', category: 'Banking', status: 'connected', lastSync: '30 mins ago', icon: Landmark, color: 'text-blue-600' },
  { id: 'sbi', name: 'SBI', category: 'Banking', status: 'error', lastSync: '2 days ago', icon: Landmark, color: 'text-blue-500' },
];

const DataImport: React.FC = () => {
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<Record<string, string>>({});

  const handleSync = (id: string) => {
    setSyncingId(id);
    // Simulate API delay
    setTimeout(() => {
      setSyncingId(null);
      setSyncStatus(prev => ({ ...prev, [id]: 'success' }));
      setTimeout(() => {
        setSyncStatus(prev => {
          const newState = { ...prev };
          delete newState[id];
          return newState;
        });
      }, 3000);
    }, 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Import Data</h2>
          <p className="text-gray-400">Sync your transactions and holdings from across the Indian ecosystem.</p>
        </div>
        <button 
          onClick={() => handleSync('all')}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
        >
          {syncingId === 'all' ? <Loader2 className="animate-spin" size={20} /> : <RefreshCw size={20} />}
          Sync All Accounts
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {APP_CONNECTORS.map((app) => (
          <div key={app.id} className="glass p-6 rounded-3xl border-white/5 relative group transition-all hover:bg-white/[0.05]">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 bg-white/5 rounded-2xl ${app.color}`}>
                <app.icon size={28} />
              </div>
              <div className="text-right">
                <div className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md mb-1 inline-block ${
                  app.status === 'connected' ? 'bg-emerald-500/10 text-emerald-400' : 
                  app.status === 'error' ? 'bg-red-500/10 text-red-400' : 'bg-white/10 text-gray-400'
                }`}>
                  {app.status}
                </div>
                <div className="text-[10px] text-gray-500 block">Last: {app.lastSync}</div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-1">{app.name}</h3>
              <p className="text-xs text-gray-500 font-medium">{app.category}</p>
            </div>

            <div className="flex gap-2">
              {app.status === 'disconnected' ? (
                <button className="flex-1 bg-white/10 hover:bg-white/20 text-white text-sm font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                  <Zap size={16} className="text-yellow-400" />
                  Connect
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => handleSync(app.id)}
                    disabled={syncingId !== null}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                      syncStatus[app.id] === 'success' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-white/5 hover:bg-white/10 text-white'
                    }`}
                  >
                    {syncingId === app.id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : syncStatus[app.id] === 'success' ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <RefreshCw size={16} />
                    )}
                    {syncStatus[app.id] === 'success' ? 'Synced' : 'Sync Now'}
                  </button>
                  <button className="glass p-3 rounded-xl text-gray-400 hover:text-white transition-all">
                    <ExternalLink size={16} />
                  </button>
                </>
              )}
            </div>

            {app.status === 'error' && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-[10px] text-red-400 font-bold">
                <AlertCircle size={14} />
                CONSENT EXPIRED. RE-AUTHENTICATE VIA AA.
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="glass p-8 rounded-3xl border-blue-500/20 bg-gradient-to-br from-blue-600/5 to-purple-600/5">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
            <Smartphone size={32} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Automate with SMS Parsing</h3>
            <p className="text-gray-400 text-sm">Enable real-time tracking by allowing Artha to securely parse transaction SMS from HDFC, SBI, ICICI, and Axis. Offline-first, no data leaves your device.</p>
          </div>
          <button className="whitespace-nowrap px-8 py-3 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5">
            Enable Feature
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataImport;
