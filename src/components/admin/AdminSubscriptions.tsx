'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Layers, Edit3, CheckCircle2, DollarSign } from 'lucide-react';

export const AdminSubscriptions: React.FC = () => {
  const { addToast } = useApp();

  const [plans, setPlans] = useState([
    {
      id: 'plan-free',
      name: 'Free Trial',
      price: 0,
      period: '14 Days',
      contactsLimit: 500,
      agentLimit: 2,
      campaignsLimit: 5,
      aiRequestsLimit: 200,
      activeSubscribers: 6
    },
    {
      id: 'plan-growth',
      name: 'Growth Plan',
      price: 2999,
      period: 'Monthly',
      contactsLimit: 10000,
      agentLimit: 15,
      campaignsLimit: 50,
      aiRequestsLimit: 10000,
      activeSubscribers: 88
    },
    {
      id: 'plan-pro',
      name: 'Pro Enterprise',
      price: 6999,
      period: 'Monthly',
      contactsLimit: 50000,
      agentLimit: 30,
      campaignsLimit: 200,
      aiRequestsLimit: 50000,
      activeSubscribers: 34
    },
    {
      id: 'plan-enterprise',
      name: 'Enterprise Scale',
      price: 14999,
      period: 'Monthly',
      contactsLimit: 250000,
      agentLimit: 100,
      campaignsLimit: 1000,
      aiRequestsLimit: 250000,
      activeSubscribers: 14
    }
  ]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="pb-2 border-b border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Layers className="w-6 h-6 text-emerald-400" />
          Subscription Plans & Pricing Tiers
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Manage packaging, contact quotas, agent seat limits, and AI inference allowances across tiers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map(p => (
          <div
            key={p.id}
            className="p-5 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">{p.name}</h3>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                  {p.activeSubscribers} tenants
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-2xl font-bold font-mono text-white">
                  ₹{p.price.toLocaleString()}
                </span>
                <span className="text-xs text-neutral-400 font-mono">/{p.period}</span>
              </div>

              <div className="mt-5 space-y-2 text-xs text-neutral-300">
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">Contact Limit:</span>
                  <span className="font-mono font-bold text-white">{p.contactsLimit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">Agent Seats:</span>
                  <span className="font-mono font-bold text-white">{p.agentLimit} seats</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">Campaigns/mo:</span>
                  <span className="font-mono font-bold text-white">{p.campaignsLimit} broadcasts</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-neutral-500">AI Invocations:</span>
                  <span className="font-mono font-bold text-purple-400">{p.aiRequestsLimit.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const newPrice = prompt(`Enter new monthly price for ${p.name} (in INR):`, p.price.toString());
                if (newPrice) {
                  setPlans(prev => prev.map(item => item.id === p.id ? { ...item, price: Number(newPrice) } : item));
                  addToast(`Updated ${p.name} price to ₹${Number(newPrice).toLocaleString()}`);
                }
              }}
              className="mt-6 w-full py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-semibold rounded-xl transition-colors border border-neutral-800"
            >
              Edit Tier Pricing
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};