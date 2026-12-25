'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  MessageSquare,
  Send,
  Inbox,
  Clock,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Calendar
} from 'lucide-react';

export const DashboardHome: React.FC = () => {
  const { activeWorkspace, agents, conversations, contacts, campaigns } = useApp();
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('7d');

  // Stats calculation
  const totalContacts = contacts.length + 4826; // simulated base + CRM
  const totalConversations = 1420;
  const messagesSent = 52430;
  const messagesReceived = 38920;
  const responseRate = '97.4%';
  const openConversations = conversations.filter(c => c.status === 'open').length + 18;
  const campaignMessages = campaigns.reduce((acc, c) => acc + c.sentCount, 0);
  const aiResolutions = '68.2%';

  // SVG Line Chart points for message volume (Incoming vs Outgoing over 7 days)
  const volumeData = [
    { day: 'Mon', in: 4200, out: 6100 },
    { day: 'Tue', in: 5100, out: 7300 },
    { day: 'Wed', in: 6300, out: 9200 },
    { day: 'Thu', in: 5800, out: 8400 },
    { day: 'Fri', in: 7100, out: 10400 },
    { day: 'Sat', in: 4900, out: 6800 },
    { day: 'Sun', in: 5500, out: 7900 }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner: Greeting, WhatsApp Status, Timeframe */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              Good morning, {activeWorkspace.name}
            </h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60">
              <ShieldCheck className="w-3.5 h-3.5" />
              Connected ✓
            </span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            WhatsApp Business API status: High quality tier · Official WABA Account
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-800/80 rounded-xl self-start sm:self-auto">
          {(['7d', '30d', '90d'] as const).map(period => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                timeframe === period
                  ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-xs'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {period === '7d' ? 'Last 7 days' : period === '30d' ? 'Last 30 days' : 'Last 90 days'}
            </button>
          ))}
        </div>
      </div>

      {/* 8 Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Contacts */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Total Contacts</span>
            <Users className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {totalContacts.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>+14.2% vs last week</span>
          </div>
        </div>

        {/* Conversations */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Conversations</span>
            <MessageSquare className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {totalConversations.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>+8.6% engagement</span>
          </div>
        </div>

        {/* Messages Sent */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Messages Sent</span>
            <Send className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {messagesSent.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>+24.1% broadcast</span>
          </div>
        </div>

        {/* Messages Received */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Messages Received</span>
            <Inbox className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {messagesReceived.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-neutral-500 font-medium">
            <TrendingUp className="w-3 h-3" />
            <span>Consistent volume</span>
          </div>
        </div>

        {/* Response Rate */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Response Rate</span>
            <Clock className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {responseRate}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            <span>Avg time: 2m 18s</span>
          </div>
        </div>

        {/* Open Conversations */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Open Conversations</span>
            <MessageSquare className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {openConversations}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-medium">
            <span>Action required</span>
          </div>
        </div>

        {/* Campaign Messages */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>Campaign Messages</span>
            <Send className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {campaignMessages.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
            <span>3 active campaigns</span>
          </div>
        </div>

        {/* AI Resolutions */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-neutral-500 text-xs">
            <span>AI Resolutions</span>
            <Sparkles className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
            {aiResolutions}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>Automated deflected</span>
          </div>
        </div>
      </div>

      {/* Charts Section: Message Volume + Conversation Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Message Volume Line Chart (2 Cols) */}
        <div className="lg:col-span-2 p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Message Volume</h2>
              <p className="text-xs text-neutral-500 mt-0.5">Incoming user queries vs Outgoing broadcast & agent replies</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-xs bg-emerald-500" />
                <span className="text-neutral-600 dark:text-neutral-400 font-medium">Outgoing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-xs bg-blue-500" />
                <span className="text-neutral-600 dark:text-neutral-400 font-medium">Incoming</span>
              </div>
            </div>
          </div>

          {/* SVG Chart visualization */}
          <div className="h-60 w-full pt-4">
            <div className="h-full w-full flex items-end justify-between gap-2 sm:gap-6 px-2 pb-6 border-b border-neutral-200 dark:border-neutral-800 relative">
              {/* Background grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-30">
                <div className="border-b border-dashed border-neutral-300 dark:border-neutral-700 w-full" />
                <div className="border-b border-dashed border-neutral-300 dark:border-neutral-700 w-full" />
                <div className="border-b border-dashed border-neutral-300 dark:border-neutral-700 w-full" />
              </div>

              {volumeData.map((d, idx) => {
                const maxVal = 12000;
                const outHeight = (d.out / maxVal) * 100;
                const inHeight = (d.in / maxVal) * 100;

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group z-10">
                    <div className="w-full flex items-end justify-center gap-1.5 h-full">
                      {/* Incoming bar */}
                      <div
                        style={{ height: `${inHeight}%` }}
                        className="w-3 sm:w-4 rounded-t-sm bg-blue-500/80 group-hover:bg-blue-600 transition-all relative"
                        title={`Incoming: ${d.in.toLocaleString()}`}
                      />
                      {/* Outgoing bar */}
                      <div
                        style={{ height: `${outHeight}%` }}
                        className="w-3 sm:w-4 rounded-t-sm bg-emerald-500 group-hover:bg-emerald-600 transition-all relative"
                        title={`Outgoing: ${d.out.toLocaleString()}`}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-neutral-500 mt-2">{d.day}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between items-center text-[10px] text-neutral-400 mt-2 px-1">
              <span>0 req</span>
              <span>4,000 req</span>
              <span>8,000 req</span>
              <span>12,000 req</span>
            </div>
          </div>
        </div>

        {/* Conversation Analytics Breakdown (1 Col) */}
        <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Conversation Analytics</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Resolution states & routing distribution</p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-neutral-600 dark:text-neutral-400">Resolved by AI Bot</span>
                  <span className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold">68.2% (968)</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '68.2%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-neutral-600 dark:text-neutral-400">Resolved by Human Agent</span>
                  <span className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold">24.5% (348)</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '24.5%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-neutral-600 dark:text-neutral-400">Pending Customer Reply</span>
                  <span className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold">5.1% (72)</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '5.1%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-neutral-600 dark:text-neutral-400">Escalated to Supervisor</span>
                  <span className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold">2.2% (32)</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '2.2%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 text-[11px] text-neutral-500 flex justify-between items-center">
            <span>Average CSAT Score</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">4.8 / 5.0 ★</span>
          </div>
        </div>
      </div>

      {/* Campaign Performance Bar Metrics */}
      <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Campaign Broadcast Funnel</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Real-time delivery & reply rates across verified Meta templates</p>
          </div>
          <span className="text-xs font-mono text-neutral-500 tabular-nums">15,650 Total Broadcasts</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
            <span className="text-xs text-neutral-500 font-medium">1. Sent</span>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">15,650</div>
            <div className="mt-1 text-[11px] text-neutral-400">100% Dispatched</div>
          </div>
          <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
            <span className="text-xs text-neutral-500 font-medium">2. Delivered</span>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">14,852</div>
            <div className="mt-1 text-[11px] text-emerald-600 font-medium">94.9% Delivery Rate</div>
          </div>
          <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
            <span className="text-xs text-neutral-500 font-medium">3. Read</span>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">13,733</div>
            <div className="mt-1 text-[11px] text-blue-600 font-medium">92.5% Open Rate</div>
          </div>
          <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
            <span className="text-xs text-neutral-500 font-medium">4. Replied</span>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-neutral-900 dark:text-neutral-100">1,905</div>
            <div className="mt-1 text-[11px] text-emerald-600 font-medium">13.8% Inbound Conversions</div>
          </div>
        </div>
      </div>

      {/* Agent Performance Table */}
      <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Agent Performance</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Live workload, response speeds, and resolution velocity</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-500">
                <th className="pb-3 font-semibold">Agent</th>
                <th className="pb-3 font-semibold text-right">Conversations</th>
                <th className="pb-3 font-semibold text-right">Avg Response</th>
                <th className="pb-3 font-semibold text-right">Resolved</th>
                <th className="pb-3 font-semibold text-right">CSAT Rating</th>
                <th className="pb-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60 font-mono">
              {agents.map(agent => (
                <tr key={agent.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                  <td className="py-3 font-sans font-medium text-neutral-900 dark:text-neutral-100">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 flex items-center justify-center font-bold text-[10px]">
                        {agent.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span>{agent.name}</span>
                        <span className="block text-[10px] text-neutral-400 font-sans">{agent.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                    {agent.conversationsCount}
                  </td>
                  <td className="py-3 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                    {agent.avgResponseTime}
                  </td>
                  <td className="py-3 text-right tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold text-emerald-600 dark:text-emerald-400">
                    {agent.resolvedCount}
                  </td>
                  <td className="py-3 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                    {agent.csat} / 5.0
                  </td>
                  <td className="py-3 text-right font-sans">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        agent.status === 'online'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                          : agent.status === 'busy'
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
                          : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                      }`}
                    >
                      {agent.status}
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