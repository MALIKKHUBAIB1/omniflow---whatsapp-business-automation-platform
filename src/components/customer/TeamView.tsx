'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Agent } from '../../types';
import {
  UserCheck,
  Plus,
  Mail,
  Shield,
  Trash2,
  X,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const TeamView: React.FC = () => {
  const { agents, addTeamMember, showConfirm, addToast } = useApp();

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<Agent['role']>('Agent');

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    addTeamMember(inviteName.trim(), inviteEmail.trim(), inviteRole);
    setShowInviteModal(false);
    setInviteName('');
    setInviteEmail('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-emerald-600" />
            Team Members & Agent Routing
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Manage agents, admins, inbox permission tiers, and round-robin assignment queues.
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Invite Agent</span>
        </button>
      </div>

      {/* Team Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/40 text-neutral-500 font-semibold">
                <th className="py-3 px-4">Agent Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role Tier</th>
                <th className="py-3 px-4">Presence Status</th>
                <th className="py-3 px-4 text-right">Resolved Chats</th>
                <th className="py-3 px-4 text-right">Avg Response</th>
                <th className="py-3 px-4 text-right">CSAT Rating</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60 font-mono">
              {agents.map(agent => (
                <tr key={agent.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-sans font-semibold text-neutral-900 dark:text-neutral-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-xs flex items-center justify-center">
                        {agent.name.slice(0, 2).toUpperCase()}
                      </div>
                      <span>{agent.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-sans text-neutral-600 dark:text-neutral-400">
                    {agent.email}
                  </td>
                  <td className="py-3.5 px-4 font-sans">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        agent.role === 'Admin'
                          ? 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                          : agent.role === 'Agent'
                          ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                      }`}
                    >
                      {agent.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-sans">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        agent.status === 'online'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                          : agent.status === 'busy'
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
                          : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          agent.status === 'online'
                            ? 'bg-emerald-500'
                            : agent.status === 'busy'
                            ? 'bg-amber-500'
                            : 'bg-neutral-400'
                        }`}
                      />
                      {agent.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold text-emerald-600 dark:text-emerald-400">
                    {agent.resolvedCount}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-neutral-700 dark:text-neutral-300">
                    {agent.avgResponseTime}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                    {agent.csat} / 5.0
                  </td>
                  <td className="py-3.5 px-4 text-right font-sans">
                    <button
                      onClick={() => {
                        showConfirm(
                          `Revoke access for ${agent.name}`,
                          `Are you sure you want to deactivate ${agent.name}'s account and reassign active conversations?`,
                          () => addToast(`Deactivated ${agent.name}`),
                          true
                        );
                      }}
                      className="px-2 py-1 text-[11px] text-neutral-500 hover:text-rose-600 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                      Disable
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Invite New Team Member
              </h3>
              <button onClick={() => setShowInviteModal(false)} className="text-neutral-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={e => setInviteName(e.target.value)}
                  placeholder="e.g. Meera Joshi"
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={e => setInviteEmail(e.target.value)}
                  placeholder="meera@apexretail.in"
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Role & Permissions
                </label>
                <select
                  value={inviteRole}
                  onChange={e => setInviteRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                >
                  <option value="Agent">Agent (Can chat, manage contacts, and use AI Copilot)</option>
                  <option value="Admin">Admin (Full access to campaigns, billing, and team)</option>
                  <option value="Viewer">Viewer (Read-only access to analytics & chat history)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  Send Invitation Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};