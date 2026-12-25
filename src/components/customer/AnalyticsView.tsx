'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  Download,
  Filter,
  TrendingUp,
  Clock,
  MessageSquare,
  Sparkles,
  Users,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { agents, campaigns, addToast } = useApp();
  const [dateRange, setDateRange] = useState('30d');
  const [selectedAgent, setSelectedAgent] = useState('all');

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,Date,Total Messages,Incoming,Outgoing,Response Rate,AI Resolutions\n' +
      '2026-09-20,10240,4200,6040,97.2%,68.1%\n' +
      '2026-09-21,11800,4800,7000,98.1%,69.4%\n' +
      '2026-09-22,12400,5100,7300,97.5%,68.9%\n' +
      '2026-09-23,13100,5600,7500,96.8%,67.5%\n' +
      '2026-09-24,14200,6100,8100,97.4%,68.2%\n';
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `whatsapp_analytics_${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Analytics report exported as CSV');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-600" />
            Performance Analytics & Intelligence
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Deep-dive metrics on customer response times, agent resolution velocity, and AI automation rates.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors shadow-2xs self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV Report</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-neutral-400" />
          <span className="font-semibold text-neutral-700 dark:text-neutral-300">Filter By:</span>
          <select
            value={dateRange}
            onChange={e => setDateRange(e.target.value)}
            className="px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none font-medium"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="custom">Year to Date (2026)</option>
          </select>

          <select
            value={selectedAgent}
            onChange={e => setSelectedAgent(e.target.value)}
            className="px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none font-medium"
          >
            <option value="all">All Agents & Bots</option>
            {agents.map(a => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        <div className="font-mono text-neutral-400 text-[11px] tabular-nums">
          Displaying aggregated Meta Graph API telemetry
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-500">First Response Time</span>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            1m 42s
          </div>
          <span className="text-[11px] text-emerald-600 font-medium">Faster than 94% of peers</span>
        </div>

        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-500">First Contact Resolution</span>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-emerald-600">
            84.6%
          </div>
          <span className="text-[11px] text-neutral-400">Resolved in single session</span>
        </div>

        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-500">AI Deflection Rate</span>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-blue-600">
            68.2%
          </div>
          <span className="text-[11px] text-emerald-600 font-medium">+12% vs last month</span>
        </div>

        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-500">Overall CSAT Rating</span>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            4.85 / 5.0
          </div>
          <span className="text-[11px] text-amber-500 font-medium">★ High satisfaction</span>
        </div>
      </div>

      {/* Response Time Distribution & Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Response Time Distribution
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-medium">
                <span className="text-neutral-600 dark:text-neutral-400">Under 1 minute (Instant Bot / Agent)</span>
                <span className="font-mono tabular-nums font-semibold">64% (908 chats)</span>
              </div>
              <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '64%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium">
                <span className="text-neutral-600 dark:text-neutral-400">1 - 5 minutes</span>
                <span className="font-mono tabular-nums font-semibold">28% (397 chats)</span>
              </div>
              <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '28%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium">
                <span className="text-neutral-600 dark:text-neutral-400">5 - 15 minutes</span>
                <span className="font-mono tabular-nums font-semibold">6% (85 chats)</span>
              </div>
              <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '6%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium">
                <span className="text-neutral-600 dark:text-neutral-400">Over 15 minutes</span>
                <span className="font-mono tabular-nums font-semibold">2% (30 chats)</span>
              </div>
              <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: '2%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-1">
              Top Customer Inquiry Categories
            </h2>
            <p className="text-xs text-neutral-500 mb-4">Classified via NLP intent recognition</p>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/40">
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">1. Order & Courier Tracking</span>
                <span className="font-mono text-emerald-600 font-bold">42.4%</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/40">
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">2. Product Specifications & Pricing</span>
                <span className="font-mono text-blue-600 font-bold">28.1%</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/40">
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">3. B2B Wholesale & Bulk Inquiries</span>
                <span className="font-mono text-purple-600 font-bold">16.3%</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/40">
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">4. Returns & Warranty Service</span>
                <span className="font-mono text-amber-600 font-bold">13.2%</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-400">
            NLP confidence score average: 97.8% across 1,420 analyzed conversations.
          </div>
        </div>
      </div>
    </div>
  );
};