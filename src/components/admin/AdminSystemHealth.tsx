'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { systemHealthServices } from '../../data/mockData';
import {
  HeartPulse,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Server,
  Database,
  Layers,
  Activity,
  Zap
} from 'lucide-react';

export const AdminSystemHealth: React.FC = () => {
  const { addToast } = useApp();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshHealth = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      addToast('Health probe pinged across 7 clusters', 'All services reporting 100% nominal health', 'success');
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-emerald-400" />
            Infrastructure & Cluster Health Monitor
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Real-time ping telemetry for API gateways, message queues, BullMQ background jobs, and webhook ingestion workers.
          </p>
        </div>

        <button
          onClick={handleRefreshHealth}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Probe Health</span>
        </button>
      </div>

      {/* Operational Latency & Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400 font-medium">Gateway P99 Latency</span>
          <div className="mt-2 text-2xl font-bold font-mono text-emerald-400 tabular-nums">
            38ms
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">Edge CDN active</span>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400 font-medium">Global Error Rate</span>
          <div className="mt-2 text-2xl font-bold font-mono text-white tabular-nums">
            0.002%
          </div>
          <span className="text-[11px] text-emerald-400">Within 99.99% SLA</span>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400 font-medium">BullMQ Queue Depth</span>
          <div className="mt-2 text-2xl font-bold font-mono text-white tabular-nums">
            4 jobs
          </div>
          <span className="text-[11px] text-neutral-400 font-mono">0 dead letter fails</span>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs text-neutral-400 font-medium">Webhook Failure Rate</span>
          <div className="mt-2 text-2xl font-bold font-mono text-emerald-400 tabular-nums">
            0.00%
          </div>
          <span className="text-[11px] text-emerald-400 font-mono">100% 200 OK</span>
        </div>
      </div>

      {/* 7 Core Services Status List */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
          <h2 className="text-sm font-bold text-white">Critical Platform Microservices</h2>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            7/7 Services Healthy
          </span>
        </div>

        <div className="divide-y divide-neutral-800/80">
          {systemHealthServices.map((svc, i) => (
            <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 shadow-xs shadow-emerald-500/50" />
                <div>
                  <h3 className="font-bold text-white text-sm">{svc.name}</h3>
                  <p className="text-neutral-400 text-[11px] mt-0.5">{svc.details}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 font-mono text-right shrink-0">
                <div>
                  <span className="text-[10px] text-neutral-500 block font-sans">Latency</span>
                  <span className="text-white font-semibold">{svc.latency}</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block font-sans">Uptime</span>
                  <span className="text-emerald-400 font-semibold">{svc.uptime}</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block font-sans">Status</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300">
                    {svc.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};