import { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Wallet, TrendingUp, FileText, User } from 'lucide-react';
import HomeTab from './tabs/HomeTab';
import AssetsTabEnhanced from './tabs/AssetsTabEnhanced';
import MarketTabEnhanced from './tabs/MarketTabEnhanced';
import ContractTabFull from './tabs/ContractTabFull';
import UserTab from './tabs/UserTab';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const tabs = [
    { id: 'home', label: 'HOME', icon: Home, path: '/dashboard' },
    { id: 'assets', label: 'ASSETS', icon: Wallet, path: '/dashboard/assets' },
    { id: 'market', label: 'MARKET', icon: TrendingUp, path: '/dashboard/market' },
    { id: 'contract', label: 'CONTRACT', icon: FileText, path: '/dashboard/contract' },
    { id: 'user', label: 'USER', icon: User, path: '/dashboard/user' },
  ];

  const currentTab = tabs.find(tab => tab.path === location.pathname)?.id || 'home';

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black pb-20">
      {/* Main content */}
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<HomeTab />} />
          <Route path="/assets" element={<AssetsTabEnhanced />} />
          <Route path="/market" element={<MarketTabEnhanced />} />
          <Route path="/contract" element={<ContractTabFull />} />
          <Route path="/user" element={<UserTab />} />
        </Routes>
      </div>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 glass-strong border-t border-white/10 z-50">
        <div className="flex items-center justify-around h-16">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-all ${
                  isActive 
                    ? 'text-purple-400' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className={`w-6 h-6 mb-1 ${isActive ? 'animate-pulse-glow' : ''}`} />
                <span className="text-xs font-semibold">{tab.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
