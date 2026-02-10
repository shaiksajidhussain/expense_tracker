
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ArrowUpRight, ArrowDownRight, IndianRupee, TrendingUp, CreditCard, Wallet } from 'lucide-react';
import { AppState, Category } from '../types';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1', '#f43f5e', '#64748b'];

const Dashboard: React.FC<{ state: AppState }> = ({ state }) => {
  const chartData = [
    { name: 'Jul', val: 450000 },
    { name: 'Aug', val: 480000 },
    { name: 'Sep', val: 475000 },
    { name: 'Oct', val: 510000 },
    { name: 'Nov', val: 545000 },
    { name: 'Dec', val: 569000 },
  ];

  const pieData = state.transactions.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Financial Summary</h1>
          <p className="text-gray-400">Welcome back, Aditi. Here's your status.</p>
        </div>
        <div className="glass px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-green-400 border border-green-500/20">
          <ShieldCheck size={16} />
          Account Aggregator Active
        </div>
      </header>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="flex items-center gap-3 text-gray-400 mb-2">
            <TrendingUp size={20} className="text-blue-500" />
            <span className="font-medium">Total Net Worth</span>
          </div>
          <div className="text-3xl font-bold text-white flex items-center">
            <IndianRupee size={24} strokeWidth={3} />
            {state.netWorth.toLocaleString('en-IN')}
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-400 text-sm font-semibold">
            <ArrowUpRight size={16} />
            +8.4% this month
          </div>
        </div>

        <div className="glass p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="flex items-center gap-3 text-gray-400 mb-2">
            <CreditCard size={20} className="text-red-500" />
            <span className="font-medium">Monthly Spending</span>
          </div>
          <div className="text-3xl font-bold text-white flex items-center">
            <IndianRupee size={24} strokeWidth={3} />
            {state.monthlySpend.toLocaleString('en-IN')}
          </div>
          <div className="mt-4 flex items-center gap-1 text-red-400 text-sm font-semibold">
            <ArrowUpRight size={16} />
            12% higher than Oct
          </div>
        </div>

        <div className="glass p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="flex items-center gap-3 text-gray-400 mb-2">
            <Wallet size={20} className="text-purple-500" />
            <span className="font-medium">Portfolio Return (XIRR)</span>
          </div>
          <div className="text-3xl font-bold text-white flex items-center">
            {state.portfolioReturn}%
          </div>
          <div className="mt-4 flex items-center gap-1 text-gray-400 text-sm font-medium">
            Benchmark: 14.2% (Nifty 50)
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">Net Worth Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="val" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">Spend by Category</h3>
          <div className="h-64 flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
              {pieData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="text-gray-400">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import { ShieldCheck } from 'lucide-react';
