'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BusinessTenant } from '../../types';
import {
  Building,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Sliders,
  LogIn,
  ShieldAlert,
  X,
  CreditCard,
  MessageSquare,
  Users,
  Activity,
  Layers
} from 'lucide-react';

export const AdminBusinesses: React.FC = () => {
  const {
    tenants,
    suspendTenant,
    activateTenant,
    updateTenantPlan,
    impersonateTenant,
    showConfirm,
    addToast
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedTenant, setSelectedTenant] = useState<BusinessTenant | null>(null);
  const [planModalTenant, setPlanModalTenant] = useState<BusinessTenant | null>(null);
  const [newPlanSelection, setNewPlanSelection] = useState<BusinessTenant['plan']>('Growth');

  const filteredTenants = tenants.filter(t => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.phoneNumber.includes(searchQuery) ||
      t.wabaId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.ownerEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPlan = filterPlan === 'all' || t.plan === filterPlan;
    const matchesStatus = filterStatus === 'all' || t.status === filterStatus;

    return matchesSearch && matchesPlan && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="pb-2 border-b border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Building className="w-6 h-6 text-emerald-400" />
          Multi-Tenant Business Directory
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Manage all registered SaaS client companies, monitor WhatsApp quality ratings, modify plans, or impersonate workspaces.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-neutral-950 border border-neutral-800 rounded-2xl text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by business, phone, or WABA ID..."
            className="w-full pl-8 pr-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-xl outline-none text-white placeholder:text-neutral-500"
          />
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <select
            value={filterPlan}
            onChange={e => setFilterPlan(e.target.value)}
            className="px-2.5 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-xl outline-none"
          >
            <option value="all">All Plans</option>
            <option value="Free">Free</option>
            <option value="Growth">Growth</option>
            <option value="Pro">Pro</option>
            <option value="Enterprise">Enterprise</option>
          </select>

          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-2.5 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-xl outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Trial">Trial</option>
          </select>
        </div>
      </div>

      {/* Tenants Table */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 font-semibold">
                <th className="py-3 px-4">Business & Owner</th>
                <th className="py-3 px-4">Subscription Plan</th>
                <th className="py-3 px-4 text-right">Team Users</th>
                <th className="py-3 px-4">WhatsApp Status</th>
                <th className="py-3 px-4 text-right">Messages Sent</th>
                <th className="py-3 px-4 text-right">Monthly MRR</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Operational Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80 font-mono">
              {filteredTenants.map(tenant => {
                const isSuspended = tenant.status === 'Suspended';

                return (
                  <tr key={tenant.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-semibold text-white">
                      <div
                        onClick={() => setSelectedTenant(tenant)}
                        className="cursor-pointer hover:text-emerald-400 transition-colors"
                      >
                        <p className="leading-tight">{tenant.name}</p>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{tenant.ownerEmail}</p>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-sans">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-800 text-neutral-200">
                        {tenant.plan}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right tabular-nums text-white">
                      {tenant.usersCount} users
                    </td>

                    <td className="py-3.5 px-4 font-sans">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                          tenant.whatsappStatus === 'Connected'
                            ? 'bg-emerald-950 text-emerald-300'
                            : 'bg-rose-950 text-rose-300'
                        }`}
                      >
                        <Radio className="w-3 h-3" />
                        <span>{tenant.whatsappStatus}</span>
                      </span>
                      <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">
                        {tenant.phoneNumber}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right tabular-nums text-white">
                      {tenant.messagesSent.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-emerald-400">
                      ₹{tenant.mrr.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4 font-sans">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          tenant.status === 'Active'
                            ? 'bg-emerald-950 text-emerald-400'
                            : tenant.status === 'Suspended'
                            ? 'bg-rose-950 text-rose-400'
                            : 'bg-neutral-800 text-neutral-400'
                        }`}
                      >
                        {tenant.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right font-sans">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Impersonate */}
                        <button
                          onClick={() => impersonateTenant(tenant)}
                          className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-emerald-400 hover:bg-emerald-950/60 rounded-lg transition-colors"
                          title="Impersonate & Login as this tenant"
                        >
                          <LogIn className="w-3 h-3" />
                          <span>Impersonate</span>
                        </button>

                        {/* Change Plan */}
                        <button
                          onClick={() => {
                            setPlanModalTenant(tenant);
                            setNewPlanSelection(tenant.plan);
                          }}
                          className="px-2 py-1 text-[11px] text-neutral-300 hover:bg-neutral-800 rounded-lg transition-colors"
                          title="Change Plan"
                        >
                          Plan
                        </button>

                        {/* Suspend / Activate toggle */}
                        {isSuspended ? (
                          <button
                            onClick={() => {
                              showConfirm(
                                `Reactivate ${tenant.name}`,
                                'Are you sure you want to restore full inbound and outbound WhatsApp capabilities for this tenant?',
                                () => activateTenant(tenant.id)
                              );
                            }}
                            className="px-2 py-1 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-950/50 rounded-lg"
                          >
                            Activate
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              showConfirm(
                                `Suspend ${tenant.name}`,
                                'Are you sure you want to suspend this business? All outbound Meta broadcast queues and agent chats will be blocked immediately.',
                                () => suspendTenant(tenant.id),
                                true,
                                'Suspend Account'
                              );
                            }}
                            className="px-2 py-1 text-[11px] font-semibold text-rose-400 hover:bg-rose-950/50 rounded-lg"
                          >
                            Suspend
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tenant Detail Drawer */}
      {selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="h-full w-full max-w-lg bg-neutral-950 border-l border-neutral-800 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto text-xs text-neutral-300">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white text-xs">
                    {selectedTenant.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{selectedTenant.name}</h3>
                    <p className="text-[10px] text-neutral-400 font-mono">{selectedTenant.id}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedTenant(null)} className="text-neutral-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status and WABA metrics */}
              <div className="mt-4 grid grid-cols-2 gap-3 font-mono">
                <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl">
                  <span className="text-[10px] text-neutral-400 block font-sans">Meta WABA Account</span>
                  <p className="font-bold text-white mt-0.5">{selectedTenant.wabaId}</p>
                  <span className="text-[10px] text-emerald-400 mt-1 block font-sans">
                    Quality Rating: {selectedTenant.qualityRating}
                  </span>
                </div>

                <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl">
                  <span className="text-[10px] text-neutral-400 block font-sans">Phone Number</span>
                  <p className="font-bold text-white mt-0.5">{selectedTenant.phoneNumber}</p>
                  <span className="text-[10px] text-neutral-400 mt-1 block font-sans">
                    Joined: {selectedTenant.joinedDate}
                  </span>
                </div>
              </div>

              {/* Resource Consumption */}
              <div className="mt-5 space-y-3 pt-4 border-t border-neutral-800">
                <span className="font-semibold text-white block">Resource Usage Breakdown</span>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Total Messages Processed:</span>
                  <span className="font-mono text-white font-bold">{selectedTenant.messagesSent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">AI Tokens & Requests:</span>
                  <span className="font-mono text-purple-400 font-bold">{selectedTenant.aiRequests.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Current MRR:</span>
                  <span className="font-mono text-emerald-400 font-bold">₹{selectedTenant.mrr.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Team Members:</span>
                  <span className="font-mono text-white">{selectedTenant.usersCount} active seats</span>
                </div>
              </div>

              {/* Audit history summary */}
              <div className="mt-5 pt-4 border-t border-neutral-800 space-y-2">
                <span className="font-semibold text-white block">Audit & Incident Trail</span>
                <div className="p-3 bg-neutral-900 rounded-xl space-y-1 text-[11px]">
                  <p className="text-emerald-400 font-medium">● Token Verified & Permanent System Access Active</p>
                  <p className="text-neutral-400">Last webhook delivery acknowledged 4 seconds ago.</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800 flex justify-between gap-3">
              <button
                onClick={() => {
                  impersonateTenant(selectedTenant);
                  setSelectedTenant(null);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
              >
                <LogIn className="w-4 h-4" />
                <span>Impersonate Customer View</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Plan Change Modal */}
      {planModalTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-neutral-800 mb-4">
              <h3 className="text-sm font-bold text-white">
                Modify Plan for {planModalTenant.name}
              </h3>
              <button onClick={() => setPlanModalTenant(null)} className="text-neutral-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {(['Free', 'Growth', 'Pro', 'Enterprise'] as const).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setNewPlanSelection(p)}
                  className={`w-full p-3 rounded-xl border text-left flex justify-between items-center ${
                    newPlanSelection === p
                      ? 'border-emerald-500 bg-emerald-950/40 text-white font-bold'
                      : 'border-neutral-800 text-neutral-300'
                  }`}
                >
                  <span>{p} Tier</span>
                  <span className="font-mono text-neutral-400">
                    {p === 'Free' ? '₹0' : p === 'Growth' ? '₹2,999' : p === 'Pro' ? '₹6,999' : '₹14,999'}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-neutral-800 mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPlanModalTenant(null)}
                className="px-3 py-1.5 text-neutral-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  updateTenantPlan(planModalTenant.id, newPlanSelection);
                  setPlanModalTenant(null);
                }}
                className="px-4 py-2 font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
              >
                Apply Subscription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};