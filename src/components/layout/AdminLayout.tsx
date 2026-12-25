'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminRoute } from '../../types';
import {
  LayoutDashboard,
  Building,
  Radio,
  Layers,
  Activity,
  Cpu,
  HeartPulse,
  ScrollText,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  ArrowLeft,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const {
    adminRoute,
    setAdminRoute,
    setViewMode,
    theme,
    toggleTheme,
    tenants
  } = useApp();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const suspendedCount = tenants.filter(t => t.status === 'Suspended').length;

  const adminNavItems: { route: AdminRoute; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { route: 'admin-overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { route: 'admin-businesses', label: 'Businesses & Tenants', icon: <Building className="w-4 h-4" />, badge: `${tenants.length}` },
    { route: 'admin-whatsapp', label: 'WhatsApp Accounts', icon: <Radio className="w-4 h-4" /> },
    { route: 'admin-subscriptions', label: 'Subscriptions & Plans', icon: <Layers className="w-4 h-4" /> },
    { route: 'admin-usage', label: 'Resource Usage', icon: <Activity className="w-4 h-4" /> },
    { route: 'admin-ai-usage', label: 'AI Usage & Costs', icon: <Cpu className="w-4 h-4" /> },
    { route: 'admin-system-health', label: 'System Health', icon: <HeartPulse className="w-4 h-4" />, badge: '7/7 OK' },
    { route: 'admin-audit-logs', label: 'Audit Logs', icon: <ScrollText className="w-4 h-4" /> },
    { route: 'admin-settings', label: 'Platform Settings', icon: <Sliders className="w-4 h-4" /> }
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-neutral-900 text-neutral-100 antialiased font-sans">
      {/* SUPER ADMIN SIDEBAR */}
      <aside
        className={`flex flex-col border-r border-neutral-800 bg-neutral-950 transition-all duration-300 select-none z-30 shrink-0 ${
          isCollapsed ? 'w-18' : 'w-64'
        }`}
      >
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-xs">
              <span className="tracking-tighter">SA</span>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm tracking-tight text-white truncate">
                  Super Admin
                </span>
                <span className="text-[11px] text-neutral-400 truncate">
                  Platform Operations
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Global Operational Status Card */}
        {!isCollapsed ? (
          <div className="p-3 mx-3 my-2.5 bg-neutral-900 border border-neutral-800 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-neutral-400">Cluster Status</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Operational
              </span>
            </div>
            <div className="mt-1 text-xs font-mono font-medium text-white tabular-nums">
              Cluster: ap-south-1
            </div>
            {suspendedCount > 0 && (
              <div className="mt-1.5 flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                <AlertCircle className="w-3 h-3" />
                {suspendedCount} tenant suspended
              </div>
            )}
          </div>
        ) : (
          <div className="py-2.5 flex justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="System Operational" />
          </div>
        )}

        {/* Nav list */}
        <nav className="flex-1 overflow-y-auto px-2 py-1 space-y-0.5">
          {adminNavItems.map(item => {
            const isActive = adminRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => setAdminRoute(item.route)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left relative ${
                  isActive
                    ? 'bg-neutral-800 text-white font-semibold shadow-xs'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <span className={`shrink-0 ${isActive ? 'text-emerald-400' : 'text-neutral-400'}`}>
                  {item.icon}
                </span>
                {!isCollapsed && <span className="truncate flex-1">{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-md font-semibold bg-neutral-800 text-neutral-300">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom switch to Customer Dashboard */}
        <div className="p-3 border-t border-neutral-800 bg-neutral-950">
          <button
            onClick={() => setViewMode('customer')}
            className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-emerald-400 hover:text-emerald-300 bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-900/50 rounded-lg transition-colors ${
              isCollapsed ? 'justify-center' : 'justify-start'
            }`}
            title="Return to Customer Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            {!isCollapsed && <span>Customer Dashboard</span>}
          </button>
        </div>
      </aside>

      {/* ADMIN MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-neutral-900">
        {/* TOPBAR */}
        <header className="h-14 border-b border-neutral-800 bg-neutral-950 flex items-center justify-between px-4 sm:px-6 z-20 shrink-0">
          <div className="flex items-center gap-3 max-w-md w-full">
            <div className="relative w-full max-w-xs">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search tenant, WABA, audit ID..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-neutral-900 border border-neutral-800 focus:border-neutral-700 rounded-lg outline-none placeholder:text-neutral-500 text-white transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode('customer')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-200 border border-neutral-800 hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-emerald-400" />
              <span>Back to Customer App</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <div className="h-5 w-px bg-neutral-800" />

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                AD
              </div>
              <div className="hidden sm:block text-left text-xs">
                <p className="font-semibold text-white leading-none">Platform Owner</p>
                <p className="text-[10px] text-neutral-400 mt-0.5">superadmin@omniflow.io</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};