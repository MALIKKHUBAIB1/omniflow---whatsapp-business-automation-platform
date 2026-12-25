'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CustomerRoute } from '../../types';
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Send,
  GitBranch,
  Bot,
  FileCode,
  ShoppingBag,
  Puzzle,
  BarChart3,
  UserCheck,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  HelpCircle,
  Sun,
  Moon,
  Shield,
  CheckCircle,
  Building2,
  ChevronDown
} from 'lucide-react';

interface CustomerLayoutProps {
  children: React.ReactNode;
}

export const CustomerLayout: React.FC<CustomerLayoutProps> = ({ children }) => {
  const {
    customerRoute,
    setCustomerRoute,
    setViewMode,
    theme,
    toggleTheme,
    workspaces,
    activeWorkspace,
    setActiveWorkspace,
    conversations,
    campaigns,
    addToast
  } = useApp();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadConversations = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
  const runningCampaigns = campaigns.filter(c => c.status === 'Running').length;

  const navItems: { route: CustomerRoute; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { route: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { route: 'inbox', label: 'Shared Inbox', icon: <MessageSquare className="w-4 h-4" />, badge: unreadConversations > 0 ? unreadConversations : undefined },
    { route: 'contacts', label: 'Contacts / CRM', icon: <Users className="w-4 h-4" /> },
    { route: 'campaigns', label: 'Campaigns', icon: <Send className="w-4 h-4" />, badge: runningCampaigns > 0 ? `${runningCampaigns} live` : undefined },
    { route: 'chatbots', label: 'Chatbot Builder', icon: <GitBranch className="w-4 h-4" /> },
    { route: 'ai-agent', label: 'AI Agent', icon: <Bot className="w-4 h-4" /> },
    { route: 'templates', label: 'Templates', icon: <FileCode className="w-4 h-4" /> },
    { route: 'catalog', label: 'Commerce Catalog', icon: <ShoppingBag className="w-4 h-4" /> },
    { route: 'integrations', label: 'Integrations', icon: <Puzzle className="w-4 h-4" /> },
    { route: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { route: 'team', label: 'Team & Agents', icon: <UserCheck className="w-4 h-4" /> },
    { route: 'billing', label: 'Billing & Meta Fee', icon: <CreditCard className="w-4 h-4" /> },
    { route: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 antialiased font-sans">
      {/* SIDEBAR */}
      <aside
        className={`flex flex-col border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-all duration-300 select-none z-30 shrink-0 ${
          isCollapsed ? 'w-18' : 'w-64'
        }`}
      >
        {/* Brand header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-xs">
              <span className="tracking-tighter">OF</span>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm tracking-tight text-neutral-900 dark:text-neutral-50 truncate">
                  OmniFlow
                </span>
                <span className="text-[11px] text-neutral-600 dark:text-neutral-400 truncate">
                  WhatsApp Business
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-md text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Current WhatsApp WABA Badge Card */}
        {!isCollapsed ? (
          <div className="p-3 mx-3 my-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800/80 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-neutral-600 dark:text-neutral-400">WhatsApp Number</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Connected
              </span>
            </div>
            <div className="mt-1 text-xs font-mono font-medium text-neutral-900 dark:text-neutral-100 tabular-nums truncate">
              {activeWorkspace.phoneNumber}
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px] text-neutral-600 dark:text-neutral-400">
              <span className="truncate">{activeWorkspace.wabaId}</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-medium">Rating: {activeWorkspace.qualityRating}</span>
            </div>
          </div>
        ) : (
          <div className="py-2.5 flex justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 shadow-xs" title="WhatsApp Connected" />
          </div>
        )}

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto px-2 py-1 space-y-0.5">
          {navItems.map(item => {
            const isActive = customerRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => setCustomerRoute(item.route)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left relative ${
                  isActive
                    ? 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/50'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <span className={`shrink-0 ${isActive ? 'text-emerald-700 dark:text-emerald-400' : 'text-neutral-600 dark:text-neutral-400'}`}>
                  {item.icon}
                </span>
                {!isCollapsed && <span className="truncate flex-1">{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-md font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {item.badge}
                  </span>
                )}
                {isCollapsed && item.badge && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-600" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar footer: Switch to Super Admin Quick Link */}
        <div className="p-3 border-t border-neutral-200 dark:border-neutral-800">
          <button
            onClick={() => setViewMode('admin')}
            className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white bg-neutral-100/70 hover:bg-neutral-200/80 dark:bg-neutral-800/70 dark:hover:bg-neutral-800 rounded-lg transition-colors ${
              isCollapsed ? 'justify-center' : 'justify-between'
            }`}
            title="Switch to Super Admin Panel"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-400 shrink-0" />
              {!isCollapsed && <span>Super Admin Panel</span>}
            </div>
            {!isCollapsed && <span className="text-[10px] text-neutral-600 dark:text-neutral-400">Owner</span>}
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* TOPBAR */}
        <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between px-4 sm:px-6 z-20 shrink-0">
          {/* Left zone: Global Search */}
          <div className="flex items-center gap-3 max-w-md w-full">
            <div className="relative w-full max-w-xs">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search contacts, chats, campaigns..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-neutral-100 dark:bg-neutral-800/80 border border-transparent focus:border-neutral-300 dark:focus:border-neutral-700 rounded-lg outline-none placeholder:text-neutral-400 text-neutral-900 dark:text-neutral-100 transition-all"
              />
            </div>
          </div>

          {/* Right zone: Actions, Workspace, Theme, User */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Super Admin Switch Shortcut */}
            <button
              onClick={() => setViewMode('admin')}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-400" />
              <span>Super Admin</span>
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg relative transition-colors"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg p-3 z-50 text-xs animate-in fade-in">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">Notifications</span>
                    <button
                      onClick={() => {
                        setShowNotifications(false);
                        addToast('All notifications marked as read');
                      }}
                      className="text-[11px] text-emerald-600 hover:underline"
                    >
                      Mark all as read
                    </button>
                  </div>
                  <div className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                    <div className="p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/40">
                      <p className="font-medium text-neutral-800 dark:text-neutral-200">Diwali Campaign Delivered</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">10,420 broadcast messages processed with 94.4% delivery rate.</p>
                      <span className="text-[10px] text-neutral-400 mt-1 block">15m ago</span>
                    </div>
                    <div className="p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/40">
                      <p className="font-medium text-neutral-800 dark:text-neutral-200">New High-Value Lead</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">Ananya Deshmukh initiated chat inquiring for corporate catalog.</p>
                      <span className="text-[10px] text-neutral-400 mt-1 block">1h ago</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Help / Docs */}
            <button
              onClick={() => setShowHelpModal(true)}
              className="p-2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              title="Documentation & Meta API Help"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <div className="h-5 w-px bg-neutral-200 dark:bg-neutral-800" />

            {/* Workspace Selector */}
            <div className="relative">
              <button
                onClick={() => setShowWorkspaceMenu(!showWorkspaceMenu)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-left transition-colors"
              >
                <Building2 className="w-3.5 h-3.5 text-neutral-500" />
                <span className="text-xs font-semibold max-w-[120px] truncate">{activeWorkspace.name}</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {showWorkspaceMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg p-1.5 z-50 animate-in fade-in">
                  <div className="px-2 py-1 text-[10px] font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                    Switch Workspace
                  </div>
                  {workspaces.map(ws => (
                    <button
                      key={ws.id}
                      onClick={() => {
                        setActiveWorkspace(ws);
                        setShowWorkspaceMenu(false);
                        addToast(`Switched workspace to "${ws.name}"`);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-left transition-colors ${
                        activeWorkspace.id === ws.id
                          ? 'bg-neutral-100 dark:bg-neutral-800 font-semibold text-neutral-900 dark:text-neutral-100'
                          : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60 text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      <div className="truncate">
                        <p className="truncate font-medium">{ws.name}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">{ws.phoneNumber}</p>
                      </div>
                      {activeWorkspace.id === ws.id && (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-2 pl-1">
              <div className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center font-bold text-xs">
                RS
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              OmniFlow Platform Documentation & Architecture
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Complete WhatsApp Business API platform reference and operational guides.
            </p>
            <div className="mt-4 space-y-3 text-xs text-neutral-600 dark:text-neutral-400">
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-800">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">Meta WhatsApp Cloud API Compliance</p>
                <p className="mt-1">Messages adhere strictly to Meta 24-hour customer service window guidelines. Outbound template broadcasts require prior category approval.</p>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-800">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">Billing Transparency</p>
                <p className="mt-1">Meta messaging charges (e.g. ₹0.78 per marketing conversation) are deducted directly from your verified prepaid Meta wallet. Platform subscription fee is billed separately.</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors"
              >
                Close Reference
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};