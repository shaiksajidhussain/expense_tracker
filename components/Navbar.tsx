
import React from 'react';
import { LayoutDashboard, Wallet, PieChart, ShieldCheck, Settings, BrainCircuit, RefreshCw, Headset } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'expenses', label: 'Expenses', icon: Wallet },
    { id: 'portfolio', label: 'Portfolio', icon: PieChart },
    { id: 'sync', label: 'Sync', icon: RefreshCw },
    { id: 'ai', label: 'AI Insights', icon: BrainCircuit },
    { id: 'support', label: 'Support', icon: Headset },
    { id: 'security', label: 'Trust', icon: ShieldCheck },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:top-0 md:bottom-auto md:left-0 md:h-screen md:w-20 glass border-t md:border-t-0 md:border-r border-white/10 flex md:flex-col items-center justify-around md:justify-start md:py-8 transition-all">
      <div className="hidden md:flex mb-12 items-center justify-center">
         <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-xl">
           A
         </div>
      </div>
      
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col md:mb-6 items-center p-2 rounded-xl transition-all ${
            activeTab === item.id 
              ? 'text-blue-400 bg-blue-500/10' 
              : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
          }`}
        >
          <item.icon size={24} className={activeTab === item.id ? 'animate-pulse' : ''} />
          <span className="text-[10px] mt-1 md:hidden font-medium">{item.label}</span>
        </button>
      ))}
      
      <div className="hidden md:flex mt-auto">
        <button className="text-gray-400 hover:text-white p-2">
          <Settings size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
