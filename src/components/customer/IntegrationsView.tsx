'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Integration } from '../../types';
import {
  Puzzle,
  CheckCircle2,
  Sliders,
  X,
  ExternalLink,
  MessageSquare,
  ShoppingBag,
  Store,
  Users,
  Briefcase,
  FileSpreadsheet,
  Zap,
  CreditCard
} from 'lucide-react';

export const IntegrationsView: React.FC = () => {
  const { integrations, toggleIntegration, addToast } = useApp();
  const [configModalItem, setConfigModalItem] = useState<Integration | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-emerald-600" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-emerald-500" />;
      case 'Store': return <Store className="w-6 h-6 text-purple-600" />;
      case 'Users': return <Users className="w-6 h-6 text-amber-500" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-rose-500" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-6 h-6 text-emerald-700" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-600" />;
      case 'CreditCard': return <CreditCard className="w-6 h-6 text-blue-600" />;
      default: return <Puzzle className="w-6 h-6 text-neutral-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
          <Puzzle className="w-6 h-6 text-emerald-600" />
          Native Integrations & Ecosystem
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Connect your e-commerce store, CRM pipelines, and payment processors with bi-directional WhatsApp webhooks.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map(item => (
          <div
            key={item.id}
            className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl border border-neutral-100 dark:border-neutral-700/60">
                  {getIcon(item.icon)}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 ${
                    item.connected
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                      : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                  }`}
                >
                  {item.connected ? <CheckCircle2 className="w-3 h-3" /> : null}
                  {item.connected ? 'Connected' : 'Not Connected'}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                  {item.name}
                </h3>
                <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mt-0.5">
                  {item.category}
                </span>
                <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.lastSync && (
                <p className="mt-3 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                  ● {item.lastSync}
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
              <button
                onClick={() => setConfigModalItem(item)}
                className="px-3 py-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
              >
                Configure
              </button>

              <button
                onClick={() => toggleIntegration(item.id)}
                className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-colors shadow-2xs ${
                  item.connected
                    ? 'bg-neutral-100 dark:bg-neutral-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 text-neutral-700 dark:text-neutral-300'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {item.connected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Integration Configure Modal */}
      {configModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-600" />
                <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                  Configure {configModalItem.name}
                </h3>
              </div>
              <button onClick={() => setConfigModalItem(null)} className="text-neutral-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Webhook Callback Endpoint
                </label>
                <input
                  type="text"
                  readOnly
                  value={`https://api.omniflow.io/v1/integrations/${configModalItem.id}/webhook`}
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl font-mono text-[11px] text-neutral-600 dark:text-neutral-300 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  API Key / Secret Token
                </label>
                <input
                  type="password"
                  defaultValue="••••••••••••••••••••••••"
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl font-mono text-xs outline-none"
                />
              </div>

              <div className="p-3 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl text-[11px] text-neutral-500">
                Events for new incoming WhatsApp messages, customer catalog clicks, and completed checkouts will be dispatched via secure HMAC signatures.
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
                <button
                  onClick={() => setConfigModalItem(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};