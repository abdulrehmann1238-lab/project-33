'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  LayoutDashboard,
  TrendingUp,
  Calendar,
  AlertCircle,
  Eye,
  Bell,
  Wallet,
  BookOpen,
  MessageSquare,
  FileText,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X
} from 'lucide-react';

export type DashboardTab =
  | 'dashboard'
  | 'predictions'
  | 'calendar'
  | 'watchlist'
  | 'alerts'
  | 'simulator'
  | 'research'
  | 'assistant'
  | 'reports'
  | 'admin'
  | 'settings';

interface SidebarProps {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  onLogout: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  onLogout
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'predictions', label: 'AI Predictions', icon: TrendingUp },
    { id: 'calendar', label: 'Earnings Calendar', icon: Calendar },
    { id: 'watchlist', label: 'Watchlists', icon: Eye },
    { id: 'alerts', label: 'Alert Center', icon: Bell },
    { id: 'simulator', label: 'Portfolio Sim', icon: Wallet },
    { id: 'research', label: 'Research Hub', icon: BookOpen },
    { id: 'assistant', label: 'AI Assistant', icon: MessageSquare },
    { id: 'reports', label: 'AI Stock Reports', icon: FileText },
    { id: 'admin', label: 'Admin Console', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings }
  ] as const;

  return (
    <div
      className={`h-screen flex flex-col bg-white border-r border-slate-200/80 transition-all duration-300 relative z-30 font-sans ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="h-16 px-6 border-b border-slate-200/80 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center shrink-0 shadow-card">
            <Compass className="w-4.5 h-4.5 text-gold-500" strokeWidth={2} />
          </div>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-sm tracking-wider text-slate-900"
            >
              PREEARNING
            </motion.span>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-all duration-150 relative ${
                isActive
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-slate-100 rounded-lg -z-10 border-l-2 border-slate-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={`w-4 h-4 shrink-0 transition-transform ${
                  isActive ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-900'
                }`}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="truncate"
                >
                  {item.label}
                </motion.span>
              )}
              {item.id === 'predictions' && !collapsed && (
                <span className="ml-auto text-[9px] bg-gold-400/30 text-gold-700 font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  Live
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User & Logout section */}
      <div className="p-4 border-t border-slate-200/80 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-slate-200 shrink-0 flex items-center justify-center font-bold text-xs text-slate-700">
            JD
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 min-w-0"
            >
              <div className="text-xs font-semibold text-slate-800 truncate">John Doe</div>
              <div className="text-[10px] text-slate-400 truncate">john.doe@preearning.ai</div>
            </motion.div>
          )}
          <button
            onClick={onLogout}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-950 transition-colors shrink-0"
            title="Log Out"
          >
            <LogOut className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
