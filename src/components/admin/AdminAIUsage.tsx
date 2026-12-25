'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import { Cpu, DollarSign, Sparkles, TrendingUp } from 'lucide-react';

export const AdminAIUsage: React.FC = () => {
  const { tenants } = useApp();

  const totalAIRequests = 148200;
  const totalTokens = '89.4M';
  const estimatedCost = 4120; // INR
  const avgResolutionRate = '68.2%';

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="pb-2 border-b border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Cpu className="w-6 h-6 text-purple-400" />
          AI LLM Inference Telemetry & Cost Ledger
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Monitor token expenditure, Gemini API router latency, tenant cost attribution, and automated ticket deflection rates.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400">Total AI Requests</span>
          <div className="mt-2 text-2xl font-bold font-mono text-purple-400 tabular-nums">
            {totalAIRequests.toLocaleString()}
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">Past 30 days</span>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400">Tokens Processed</span>
          <div className="mt-2 text-2xl font-bold font-mono text-white tabular-nums">
            {totalTokens}
          </div>
          <span className="text-[11px] text-emerald-400">Gemini 2.5 Flash Router</span>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400">Platform LLM Cost</span>
          <div className="mt-2 text-2xl font-bold font-mono text-white tabular-nums">
            ₹{estimatedCost.toLocaleString()}
          </div>
          <span className="text-[11px] text-emerald-400">₹0.027 avg / inquiry</span>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400">Avg Deflection Rate</span>
          <div className="mt-2 text-2xl font-bold font-mono text-emerald-400 tabular-nums">
            {avgResolutionRate}
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">Zero human handoff</span>
        </div>
      </div>

      {/* AI Usage by Tenant Table */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
          <h2 className="text-sm font-bold text-white">AI Consumption by Client Business</h2>
          <span className="text-xs font-mono text-neutral-400">High-usage businesses</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 font-sans font-semibold">
                <th className="py-3 px-4">Business Tenant</th>
                <th className="py-3 px-4 text-right">Inference Invocations</th>
                <th className="py-3 px-4 text-right">Estimated AI Cost</th>
                <th className="py-3 px-4 text-right">Resolution Rate</th>
                <th className="py-3 px-4 text-right">Primary Model</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80">
              {tenants.map(tenant => {
                const cost = Math.round(tenant.aiRequests * 0.028);
                return (
                  <tr key={tenant.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-semibold text-white">
                      {tenant.name}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-purple-400 font-semibold">
                      {tenant.aiRequests.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-white">
                      ₹{cost.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-emerald-400 font-semibold">
                      68.4%
                    </td>
                    <td className="py-3.5 px-4 text-right font-sans text-neutral-400">
                      Gemini 2.5 Flash
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};