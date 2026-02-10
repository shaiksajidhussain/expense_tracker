
import React, { useState } from 'react';
import { Search, Filter, Plus, Download, IndianRupee, ArrowUpRight } from 'lucide-react';
import { Transaction, Category } from '../types';

interface ExpenseTrackerProps {
  transactions: Transaction[];
}

const ExpenseTracker: React.FC<ExpenseTrackerProps> = ({ transactions }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = transactions.filter(t => 
    t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (cat: Category) => {
    switch (cat) {
      case Category.FOOD: return 'text-orange-400 bg-orange-400/10';
      case Category.INVESTMENT: return 'text-emerald-400 bg-emerald-400/10';
      case Category.EMI: return 'text-red-400 bg-red-400/10';
      case Category.TRAVEL: return 'text-blue-400 bg-blue-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Expense Tracker</h2>
          <p className="text-gray-400">Manage and categorize your spending across all linked accounts.</p>
        </div>
        <div className="flex gap-2">
          <button className="glass px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-all">
            <Download size={18} />
            Export PDF
          </button>
          <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-white font-medium transition-all">
            <Plus size={18} />
            Add Transaction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions, categories, or sources..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="glass py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-gray-300">
          <Filter size={18} />
          Filters
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-gray-400 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                        {tx.description.charAt(0)}
                      </div>
                      <div>
                        <div className="text-white font-medium">{tx.description}</div>
                        <div className="text-xs text-gray-500">ID: #{tx.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(tx.category)}`}>
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-white font-bold">
                      <IndianRupee size={14} strokeWidth={3} />
                      {tx.amount.toLocaleString('en-IN')}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-sm">
                    {tx.date}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      {tx.source}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
