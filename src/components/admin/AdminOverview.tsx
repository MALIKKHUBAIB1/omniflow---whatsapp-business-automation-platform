'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building,
  TrendingUp,
  MessageSquare,
  Cpu,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Radio,
  Users
} from 'lucide-react';

export const AdminOverview: React.FC = () => {
  const { tenants, setAdminRoute } = useApp();
  const [timeframe, setTimeframe] = useState<'today' | 'month' | 'year'>('month');

  const totalBusinesses = 142;
  const activeBusinesses = tenants.filter(t => t.status === 'Active').length + 120;
  const mrr = 1845000;
  const messagesToday = 342190;
  const messagesThisMonth = '8.4M';
  const aiRequests = 148200;
  const failedMessageRate = '0.04%';

  // SVG Chart: Revenue & Messages Volume
  const revenueTrend = [
    { month: 'Apr', mrr: 12.4, msgs: 5.2 },
    { month: 'May', mrr: 13.8, msgs: 6.0 },
    { month: 'Jun', mrr: 15.1, msgs: 6.8 },
    { month: 'Jul', mrr: 16.2, msgs: 7.4 },
    { month: 'Aug', mrr: 17.5, msgs: 7.9 },
    { month: 'Sep', mrr: 18.4, msgs: 8.4 }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Platform Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            Platform Control & KPI Overview
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Global monitoring across all hosted tenant businesses, Meta Cloud API throughput, and infrastructure.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-neutral-800 rounded-xl">
          {(['today', 'month', 'year'] as const).map(p => (
            <button
              key={p}
              onClick={() => setTimeframe(p)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                timeframe === p
                  ? 'bg-neutral-900 text-white shadow-xs'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {p === 'today' ? 'Today' : p === 'month' ? 'This Month' : 'Annual'}
            </button>
          ))}
        </div>
      </div>

      {/* Top 7 Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">Total Businesses</span>
          <div className="mt-1 text-lg font-bold font-mono text-white tabular-nums">
            {totalBusinesses}
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">+18 this month</span>
        </div>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">Active Tenants</span>
          <div className="mt-1 text-lg font-bold font-mono text-emerald-400 tabular-nums">
            {activeBusinesses}
          </div>
          <span className="text-[10px] text-neutral-400 font-mono">90.1% active</span>
        </div>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">Monthly MRR</span>
          <div className="mt-1 text-lg font-bold font-mono text-white tabular-nums">
            ₹{(mrr / 100000).toFixed(2)}L
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">+14.2% MoM</span>
        </div>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">Messages Today</span>
          <div className="mt-1 text-lg font-bold font-mono text-white tabular-nums">
            {messagesToday.toLocaleString()}
          </div>
          <span className="text-[10px] text-neutral-400 font-mono">Peak: 1,420/s</span>
        </div>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">Messages Month</span>
          <div className="mt-1 text-lg font-bold font-mono text-white tabular-nums">
            {messagesThisMonth}
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">+22% broadcast</span>
        </div>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">AI Invocations</span>
          <div className="mt-1 text-lg font-bold font-mono text-purple-400 tabular-nums">
            {aiRequests.toLocaleString()}
          </div>
          <span className="text-[10px] text-neutral-400 font-mono">310ms avg</span>
        </div>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <span className="text-[11px] text-neutral-400 font-medium">Failed Rate</span>
          <div className="mt-1 text-lg font-bold font-mono text-emerald-400 tabular-nums">
            {failedMessageRate}
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">Optimal SLA</span>
        </div>
      </div>

      {/* Operational Charts: Revenue Growth & Message Volume Throughput */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Volume Line/Bar Chart (2 Cols) */}
        <div className="lg:col-span-2 p-5 bg-neutral-950 border border-neutral-800 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-white">Platform Throughput & MRR Growth</h2>
              <p className="text-xs text-neutral-400 mt-0.5">Recurring SaaS revenue (in Lakhs) vs Monthly Meta message volume (in Millions)</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-xs bg-emerald-500" />
                <span className="text-neutral-300">MRR (₹ Lakhs)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-xs bg-blue-500" />
                <span className="text-neutral-300">Messages (Millions)</span>
              </div>
            </div>
          </div>

          <div className="h-60 w-full pt-4">
            <div className="h-full w-full flex items-end justify-between gap-4 px-3 pb-6 border-b border-neutral-800 relative">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                <div className="border-b border-dashed border-neutral-700 w-full" />
                <div className="border-b border-dashed border-neutral-700 w-full" />
                <div className="border-b border-dashed border-neutral-700 w-full" />
              </div>

              {revenueTrend.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group z-10">
                  <div className="w-full flex items-end justify-center gap-2 h-full">
                    <div
                      style={{ height: `${(d.mrr / 22) * 100}%` }}
                      className="w-4 rounded-t-sm bg-emerald-500 group-hover:bg-emerald-400 transition-all"
                      title={`MRR: ₹${d.mrr} Lakhs`}
                    />
                    <div
                      style={{ height: `${(d.msgs / 12) * 100}%` }}
                      className="w-4 rounded-t-sm bg-blue-500 group-hover:bg-blue-400 transition-all"
                      title={`Messages: ${d.msgs}M`}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-400 mt-2">{d.month}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[10px] text-neutral-500 mt-2">
              <span>₹0L / 0M</span>
              <span>₹7L / 3M</span>
              <span>₹14L / 6M</span>
              <span>₹22L / 12M</span>
            </div>
          </div>
        </div>

        {/* Quick Tenant Health & Plan Distribution (1 Col) */}
        <div className="p-5 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-white">Subscription Distribution</h2>
            <p className="text-xs text-neutral-400 mt-0.5">Active paying tenants by tier</p>

            <div className="mt-5 space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between font-medium">
                  <span className="text-neutral-300">Growth Plan (₹2,999/mo)</span>
                  <span className="font-mono text-white font-semibold">62% (88 tenants)</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '62%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium">
                  <span className="text-neutral-300">Pro Plan (₹6,999/mo)</span>
                  <span className="font-mono text-white font-semibold">24% (34 tenants)</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '24%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium">
                  <span className="text-neutral-300">Enterprise Plan (₹14,999/mo)</span>
                  <span className="font-mono text-white font-semibold">10% (14 tenants)</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '10%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium">
                  <span className="text-neutral-300">Free Trial</span>
                  <span className="font-mono text-white font-semibold">4% (6 tenants)</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-neutral-600 rounded-full" style={{ width: '4%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800 text-xs flex justify-between items-center">
            <span className="text-neutral-400">Manage all businesses</span>
            <button
              onClick={() => setAdminRoute('admin-businesses')}
              className="text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              View Tenants →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};