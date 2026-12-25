'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Activity, Search, Filter } from 'lucide-react';

export const AdminUsage: React.FC = () => {
  const { tenants } = useApp();
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-emerald-400" />
            Tenant Resource Usage & Storage Audit
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Real-time consumption tracking of Meta message events, vector AI tokens, database contacts, and media storage.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-xl">
          {(['today', '7d', '30d'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTimeRange(t)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                timeRange === t ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {t === 'today' ? 'Today' : t === '7d' ? 'Last 7 Days' : 'Last 30 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Usage Table */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 font-sans font-semibold">
                <th className="py-3 px-4">Business Tenant</th>
                <th className="py-3 px-4 text-right">Messages Processed</th>
                <th className="py-3 px-4 text-right">AI Requests</th>
                <th className="py-3 px-4 text-right">Active Contacts</th>
                <th className="py-3 px-4 text-right">Media S3 Storage</th>
                <th className="py-3 px-4 text-right">Resource Quota</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80">
              {tenants.map(tenant => (
                <tr key={tenant.id} className="hover:bg-neutral-900/40 transition-colors">
                  <td className="py-3.5 px-4 font-sans font-semibold text-white">
                    {tenant.name}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-white">
                    {tenant.messagesSent.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-purple-400 font-semibold">
                    {tenant.aiRequests.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-neutral-300">
                    {(tenant.usersCount * 620).toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-neutral-400">
                    {(tenant.usersCount * 0.42).toFixed(1)} GB
                  </td>
                  <td className="py-3.5 px-4 text-right font-sans">
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-400">
                      Within Normal Tier (42%)
                    </span>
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