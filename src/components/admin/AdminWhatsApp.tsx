'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Radio,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';

export const AdminWhatsApp: React.FC = () => {
  const { tenants, addToast } = useApp();

  const alerts = [
    { id: 'alt-1', type: 'warning', title: 'Quality Rating Warning', business: 'Nexus Logistics Express', message: 'User block rate ticked up to 0.42%. Automated spam threshold alert.' },
    { id: 'alt-2', type: 'critical', title: 'Account Restricted', business: 'FinPulse Wealth Advisors', message: 'Meta Cloud API access suspended due to spam complaints. Tenant routing offline.' },
    { id: 'alt-3', type: 'info', title: 'Token Auto-Rotated', business: 'UrbanFurnish Living', message: 'System User Permanent Access Token refreshed without downtime.' }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="pb-2 border-b border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Radio className="w-6 h-6 text-emerald-400" />
          WhatsApp Cloud API Accounts & WABA Infrastructure
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Monitor Meta WhatsApp Business Accounts, phone number health, quality tier ratings, and webhook delivery status.
        </p>
      </div>

      {/* Critical Alerts Banner */}
      <div className="space-y-2">
        {alerts.map(alt => (
          <div
            key={alt.id}
            className={`p-3.5 rounded-2xl border text-xs flex items-start gap-3 ${
              alt.type === 'critical'
                ? 'bg-rose-950/40 border-rose-900/60 text-rose-200'
                : alt.type === 'warning'
                ? 'bg-amber-950/40 border-amber-900/60 text-amber-200'
                : 'bg-neutral-900 border-neutral-800 text-neutral-300'
            }`}
          >
            {alt.type === 'critical' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            ) : alt.type === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <Zap className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <span className="font-bold mr-2">{alt.title}:</span>
              <span className="font-semibold text-white mr-1.5">{alt.business}</span>
              <span className="opacity-90">{alt.message}</span>
            </div>
            <button
              onClick={() => addToast(`Acknowledged alert for ${alt.business}`)}
              className="text-[11px] underline opacity-80 hover:opacity-100 shrink-0"
            >
              Dismiss
            </button>
          </div>
        ))}
      </div>

      {/* WhatsApp Accounts Table */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 font-sans font-semibold">
                <th className="py-3 px-4">WABA Identifier</th>
                <th className="py-3 px-4">Phone Number</th>
                <th className="py-3 px-4">Business Tenant</th>
                <th className="py-3 px-4">Quality Rating</th>
                <th className="py-3 px-4">Messaging Tier</th>
                <th className="py-3 px-4">Webhook Health</th>
                <th className="py-3 px-4 text-right">Access Token</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80">
              {tenants.map(tenant => (
                <tr key={tenant.id} className="hover:bg-neutral-900/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white">
                    {tenant.wabaId}
                  </td>
                  <td className="py-3.5 px-4 text-neutral-300">
                    {tenant.phoneNumber}
                  </td>
                  <td className="py-3.5 px-4 font-sans text-white font-medium">
                    {tenant.name}
                  </td>
                  <td className="py-3.5 px-4 font-sans">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        tenant.qualityRating === 'High'
                          ? 'bg-emerald-950 text-emerald-400'
                          : tenant.qualityRating === 'Medium'
                          ? 'bg-amber-950 text-amber-400'
                          : 'bg-rose-950 text-rose-400'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          tenant.qualityRating === 'High'
                            ? 'bg-emerald-400'
                            : tenant.qualityRating === 'Medium'
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                        }`}
                      />
                      {tenant.qualityRating}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-300">
                    100K / 24h
                  </td>
                  <td className="py-3.5 px-4 font-sans text-emerald-400 font-medium">
                    ● 100% OK (38ms)
                  </td>
                  <td className="py-3.5 px-4 text-right font-sans">
                    <button
                      onClick={() => addToast(`Refreshed Meta Graph API token for ${tenant.name}`)}
                      className="px-2 py-1 text-[11px] text-neutral-400 hover:text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg transition-colors"
                    >
                      Refresh Token
                    </button>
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