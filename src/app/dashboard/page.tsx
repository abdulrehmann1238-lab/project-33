'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ShieldAlert, X, Terminal } from 'lucide-react';

// Components
import Sidebar, { DashboardTab } from '../../components/dashboard/Sidebar';
import DashboardHome from '../../components/dashboard/DashboardHome';
import StockAnalysis from '../../components/dashboard/StockAnalysis';
import EarningsCalendar from '../../components/dashboard/EarningsCalendar';
import Watchlist from '../../components/dashboard/Watchlist';
import AlertsConfig from '../../components/dashboard/AlertsConfig';
import PortfolioSim from '../../components/dashboard/PortfolioSim';
import ResearchHub from '../../components/dashboard/ResearchHub';
import AIAssistant from '../../components/dashboard/AIAssistant';
import AIReport from '../../components/dashboard/AIReport';
import AdminConsole from '../../components/dashboard/AdminConsole';
import SettingsPanel from '../../components/dashboard/SettingsPanel';

export default function DashboardRouter() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedTicker, setSelectedTicker] = useState('AAPL');
  
  // Floating Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Triggering the custom premium toast
  const triggerGlobalToast = (message: string) => {
    setToastMessage(message);
  };

  // Close toast automatically after 5 seconds
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleSearchStock = (ticker: string) => {
    setSelectedTicker(ticker);
    setActiveTab('predictions');
  };

  const handleNavigateTab = (tab: DashboardTab) => {
    setActiveTab(tab);
  };

  const handleLogout = () => {
    // Graceful routing to landing page
    router.push('/');
  };

  // Switch panel content based on active tab state
  const renderPanelContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardHome 
            onSearchStock={handleSearchStock} 
            onNavigateTab={handleNavigateTab} 
          />
        );
      case 'predictions':
        return (
          <StockAnalysis 
            initialTicker={selectedTicker} 
            onNavigateTab={handleNavigateTab} 
          />
        );
      case 'calendar':
        return (
          <EarningsCalendar 
            onSearchStock={handleSearchStock} 
          />
        );
      case 'watchlist':
        return (
          <Watchlist 
            onSearchStock={handleSearchStock} 
          />
        );
      case 'alerts':
        return (
          <AlertsConfig 
            onTriggerGlobalAlert={triggerGlobalToast} 
          />
        );
      case 'simulator':
        return <PortfolioSim />;
      case 'research':
        return <ResearchHub />;
      case 'assistant':
        return <AIAssistant />;
      case 'reports':
        return <AIReport />;
      case 'admin':
        return <AdminConsole />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center text-xs text-slate-400">
            Node execution error // Unknown panel selector
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex bg-brand-offwhite text-slate-900 font-sans relative overflow-hidden">
      {/* Absolute floating telemetry background grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

      {/* Global Toast Alert Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="fixed top-6 left-1/2 translate-x-[-50%] z-50 w-full max-w-lg px-4"
          >
            <div className="glass-panel rounded-2xl border-2 border-gold-500/20 shadow-premium p-4 flex gap-3.5 items-start bg-white/95 text-slate-800">
              <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                <Bell className="w-4.5 h-4.5 text-gold-500 animate-bounce" />
              </div>
              
              <div className="flex-1 text-left">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <Terminal className="w-3.5 h-3.5 text-gold-500 shrink-0" /> SECURITY TELEMETRY BROADCAST
                </div>
                <p className="text-xs font-bold text-slate-850 mt-1 leading-relaxed">{toastMessage}</p>
              </div>

              <button 
                onClick={() => setToastMessage(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        onLogout={handleLogout}
      />

      {/* Main Panel Content Area */}
      <main className="flex-1 h-screen overflow-y-auto px-6 py-8 md:px-10 lg:px-12 relative z-10 flex flex-col gap-6">
        <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col">
          {/* Active component mounting wrapper */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col flex-1"
          >
            {renderPanelContent()}
          </motion.div>
        </div>

        {/* Small footer overlay */}
        <div className="max-w-7xl w-full mx-auto mt-auto pt-8 border-t border-slate-200/50 flex justify-between items-center text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono">
          <div>PreEarning Intelligence Terminal v8.4.2</div>
          <div className="flex items-center gap-3">
            <span>SSL_ENCRYPTED_PORT</span>
            <span>OK // NODE_CONNECTED</span>
          </div>
        </div>
      </main>
    </div>
  );
}
