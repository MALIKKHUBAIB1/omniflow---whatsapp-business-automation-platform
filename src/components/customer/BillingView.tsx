'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CreditCard,
  CheckCircle2,
  Download,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  X
} from 'lucide-react';

export const BillingView: React.FC = () => {
  const { activeWorkspace, contacts, agents, campaigns, addToast } = useApp();

  const [metaWalletBalance, setMetaWalletBalance] = useState(1248);
  const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const [addAmount, setAddAmount] = useState(2000);
  const [showPlansModal, setShowPlansModal] = useState(false);

  const invoices = [
    { id: 'INV-2026-09', date: 'Sep 01, 2026', amount: 2999, plan: 'Growth Plan (Monthly)', status: 'Paid' },
    { id: 'INV-2026-08', date: 'Aug 01, 2026', amount: 2999, plan: 'Growth Plan (Monthly)', status: 'Paid' },
    { id: 'INV-2026-07', date: 'Jul 01, 2026', amount: 2999, plan: 'Growth Plan (Monthly)', status: 'Paid' }
  ];

  const handleAddFunds = (e: React.FormEvent) => {
    e.preventDefault();
    setMetaWalletBalance(prev => prev + Number(addAmount));
    setShowAddFundsModal(false);
    addToast(`₹${addAmount.toLocaleString()} credited to Meta Prepaid Wallet`, 'Immediate balance update', 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-emerald-600" />
          Subscription & Meta Wallet Billing
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Manage your SaaS plan subscription, monitor contact tier limits, and top-up your prepaid Meta WhatsApp wallet.
        </p>
      </div>

      {/* Top 2 Cards: Current SaaS Plan & Meta Prepaid Wallet */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current SaaS Plan Card */}
        <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-500">Current SaaS Plan</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Active Subscription
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-neutral-900 dark:text-neutral-100">
                Growth
              </span>
              <span className="text-sm font-mono text-neutral-500">₹2,999 / month</span>
            </div>

            <p className="text-xs text-neutral-500 mt-1">
              Next automatic renewal on October 1, 2026 via primary corporate card (•••• 4920).
            </p>

            {/* Quota meters */}
            <div className="mt-5 space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-medium mb-1">
                  <span className="text-neutral-600 dark:text-neutral-400">Contacts Stored</span>
                  <span className="font-mono tabular-nums">4,832 / 10,000 (48%)</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '48%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium mb-1">
                  <span className="text-neutral-600 dark:text-neutral-400">Agent Seats</span>
                  <span className="font-mono tabular-nums">8 / 15 seats</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '53%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium mb-1">
                  <span className="text-neutral-600 dark:text-neutral-400">Campaigns this month</span>
                  <span className="font-mono tabular-nums">24 / 50 broadcasts</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '48%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400">All features unlocked</span>
            <button
              onClick={() => setShowPlansModal(true)}
              className="px-3.5 py-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl transition-colors"
            >
              Compare & Upgrade Plans
            </button>
          </div>
        </div>

        {/* Meta Prepaid Messaging Wallet Card */}
        <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-500">Meta WhatsApp Cloud Wallet</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Direct Meta Account
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                ₹{metaWalletBalance.toLocaleString()}
              </span>
              <span className="text-xs font-mono text-neutral-400">prepaid balance available</span>
            </div>

            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
              Meta charges for marketing, utility, and authentication conversations are deducted in real-time from this balance. Zero platform markup.
            </p>

            <div className="mt-5 p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-2xl border border-neutral-100 dark:border-neutral-800 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-500">Marketing Conversation:</span>
                <span className="font-mono font-medium">₹0.78 / conv</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Utility / Order Updates:</span>
                <span className="font-mono font-medium">₹0.31 / conv</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Service / Inbound Support:</span>
                <span className="font-mono font-medium text-emerald-600">Free (Within 24h window)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400">Estimated ~1,600 broadcast msgs</span>
            <button
              onClick={() => setShowAddFundsModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Funds (UPI / Card)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Invoices History Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
          <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
            Billing History & Tax Invoices
          </h2>
          <span className="text-xs font-mono text-neutral-400">GST Input Credit Eligible</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/40 text-neutral-500 font-sans font-semibold">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Billing Period</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4 text-right">Status</th>
                <th className="py-3 px-4 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
              {invoices.map(inv => (
                <tr key={inv.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-neutral-900 dark:text-neutral-100">
                    {inv.id}
                  </td>
                  <td className="py-3.5 px-4 font-sans text-neutral-600 dark:text-neutral-400">
                    {inv.date}
                  </td>
                  <td className="py-3.5 px-4 font-sans text-neutral-800 dark:text-neutral-200">
                    {inv.plan}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums text-neutral-900 dark:text-neutral-100 font-semibold">
                    ₹{inv.amount.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right font-sans">
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => addToast(`Downloaded invoice ${inv.id}.pdf`)}
                      className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-emerald-600 hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Funds Modal */}
      {showAddFundsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Top-up Meta Wallet
              </h3>
              <button onClick={() => setShowAddFundsModal(false)} className="text-neutral-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFunds} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Recharge Amount (INR)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {[1000, 2000, 5000].map(amt => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAddAmount(amt)}
                      className={`py-2 rounded-xl border text-center font-mono font-bold transition-all ${
                        addAmount === amt
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                      }`}
                    >
                      ₹{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  value={addAmount}
                  onChange={e => setAddAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 font-mono text-sm rounded-xl outline-none"
                />
              </div>

              <div className="p-3 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl text-[11px] text-neutral-500">
                Payment processed via Razorpay native UPI or corporate credit card. Immediate GST invoice dispatched to registered email.
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddFundsModal(false)}
                  className="px-4 py-2 text-xs font-medium text-neutral-600 hover:bg-neutral-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  Pay ₹{addAmount.toLocaleString()}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Plan Comparison Modal */}
      {showPlansModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 max-w-2xl w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                  Upgrade Subscription Plan
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">Scale agent seats and contact volume limits</p>
              </div>
              <button onClick={() => setShowPlansModal(false)} className="text-neutral-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 text-xs">
              {/* Growth */}
              <div className="p-4 border-2 border-emerald-500 rounded-2xl bg-emerald-50/10 dark:bg-emerald-950/10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Current Plan</span>
                  <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-100 mt-1">Growth</h4>
                  <div className="mt-2 text-xl font-bold font-mono">₹2,999<span className="text-xs font-normal text-neutral-500">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-neutral-600 dark:text-neutral-300 text-[11px]">
                    <li>• 10,000 Contacts</li>
                    <li>• 15 Agent Seats</li>
                    <li>• 50 Broadcast Campaigns/mo</li>
                    <li>• AI Copilot Agent included</li>
                  </ul>
                </div>
                <div className="mt-5 text-center font-bold text-emerald-600 py-1.5 bg-emerald-50 dark:bg-emerald-950 rounded-xl">
                  Active
                </div>
              </div>

              {/* Pro */}
              <div className="p-4 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Scaling Teams</span>
                  <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-100 mt-1">Pro</h4>
                  <div className="mt-2 text-xl font-bold font-mono">₹6,999<span className="text-xs font-normal text-neutral-500">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-neutral-600 dark:text-neutral-300 text-[11px]">
                    <li>• 50,000 Contacts</li>
                    <li>• 30 Agent Seats</li>
                    <li>• Unlimited Broadcasts</li>
                    <li>• Priority Meta Queue</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setShowPlansModal(false);
                    addToast('Plan upgraded to Pro Plan', 'Prorated invoice generated', 'success');
                  }}
                  className="mt-5 w-full py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold rounded-xl"
                >
                  Upgrade to Pro
                </button>
              </div>

              {/* Enterprise */}
              <div className="p-4 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">High Volume</span>
                  <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-100 mt-1">Enterprise</h4>
                  <div className="mt-2 text-xl font-bold font-mono">₹14,999<span className="text-xs font-normal text-neutral-500">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-neutral-600 dark:text-neutral-300 text-[11px]">
                    <li>• 250,000+ Contacts</li>
                    <li>• Unlimited Agents</li>
                    <li>• Dedicated Meta TAM</li>
                    <li>• 99.99% SLA Guarantee</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setShowPlansModal(false);
                    addToast('Contacting Enterprise sales team');
                  }}
                  className="mt-5 w-full py-2 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-bold rounded-xl"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};