
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ExpenseTracker from './components/ExpenseTracker';
import PortfolioTracker from './components/PortfolioTracker';
import AIInsights from './components/AIInsights';
import SecurityTrust from './components/SecurityTrust';
import DataImport from './components/DataImport';
import SupportAgent from './components/SupportAgent';
import { AppState } from './types';
import { MOCK_TRANSACTIONS, MOCK_ASSETS } from './mockData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Simulated initial state
  const state: AppState = useMemo(() => {
    const totalAssets = MOCK_ASSETS.reduce((acc, curr) => acc + curr.currentValue, 0);
    const monthlySpend = MOCK_TRANSACTIONS.reduce((acc, curr) => acc + curr.amount, 0);
    
    return {
      transactions: MOCK_TRANSACTIONS,
      assets: MOCK_ASSETS,
      netWorth: totalAssets + 150000, // Total assets + cash in hand mock
      monthlySpend,
      portfolioReturn: 18.5,
      budgetGoal: 65000,
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard state={state} />;
      case 'expenses':
        return <ExpenseTracker transactions={state.transactions} />;
      case 'portfolio':
        return <PortfolioTracker assets={state.assets} />;
      case 'sync':
        return <DataImport />;
      case 'ai':
        return <AIInsights state={state} />;
      case 'support':
        return <SupportAgent />;
      case 'security':
        return <SecurityTrust />;
      default:
        return <Dashboard state={state} />;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-20">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto p-4 md:p-10 pt-8">
        {renderContent()}
      </main>

      {/* Floating Action Button for mobile adds */}
      <div className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-40">
        <button 
          title="Add Entry"
          className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
