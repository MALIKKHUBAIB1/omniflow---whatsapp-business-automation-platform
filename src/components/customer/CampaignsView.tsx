'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WhatsAppTemplate } from '../../types';
import {
  Send,
  Plus,
  CheckCircle2,
  Clock,
  Calendar,
  Users,
  Check,
  CheckCheck,
  AlertCircle,
  HelpCircle,
  Eye,
  FileCode,
  ArrowRight,
  ArrowLeft,
  DollarSign
} from 'lucide-react';

export const CampaignsView: React.FC = () => {
  const { campaigns, templates, contacts, addCampaign, addToast } = useApp();

  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);

  // Wizard form state
  const [campaignName, setCampaignName] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(templates[0]?.id || '');
  const [audienceFilter, setAudienceFilter] = useState<string>('all');
  const [scheduleType, setScheduleType] = useState<'now' | 'scheduled'>('now');
  const [scheduledDateTime, setScheduledDateTime] = useState('');
  const [timezone, setTimezone] = useState('Asia/Kolkata (GMT+5:30)');

  const approvedTemplates = templates.filter(t => t.status === 'Approved');
  const activeTemplate = templates.find(t => t.id === selectedTemplateId) || approvedTemplates[0];

  // Calculate estimated audience
  const calculateAudienceCount = () => {
    if (audienceFilter === 'all') return contacts.length + 4820;
    if (audienceFilter === 'VIP') return Math.floor((contacts.length + 4820) * 0.22);
    if (audienceFilter === 'Customer') return Math.floor((contacts.length + 4820) * 0.55);
    if (audienceFilter === 'Lead') return Math.floor((contacts.length + 4820) * 0.23);
    return 1500;
  };

  const recipientCount = calculateAudienceCount();
  // Meta pricing in India: Marketing conversations @ approx ₹0.78 per recipient
  const metaEstimatedCost = Math.round(recipientCount * 0.78);
  const platformFee = 0; // included in monthly SaaS subscription

  const handleLaunchCampaign = () => {
    if (!campaignName.trim()) {
      addToast('Please name your campaign', undefined, 'error');
      return;
    }

    addCampaign({
      name: campaignName.trim(),
      templateId: activeTemplate.id,
      templateName: activeTemplate.name,
      status: scheduleType === 'now' ? 'Running' : 'Scheduled',
      audienceFilter: audienceFilter === 'all' ? 'All Verified Subscribers' : `Filter: ${audienceFilter}`,
      recipientsCount: recipientCount,
      scheduledTime: scheduleType === 'scheduled' ? scheduledDateTime || 'Tomorrow at 10:00 AM' : undefined,
      metaCost: metaEstimatedCost,
      platformCost: platformFee
    });

    setShowWizard(false);
    setWizardStep(1);
    setCampaignName('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <Send className="w-6 h-6 text-emerald-600" />
            WhatsApp Broadcast Campaigns
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Send bulk marketing and utility updates via approved Meta templates with verified delivery analytics.
          </p>
        </div>

        <button
          onClick={() => {
            setShowWizard(true);
            setWizardStep(1);
            setCampaignName(`Campaign_${new Date().toISOString().slice(5, 10).replace('-', '_')}`);
          }}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create Campaign</span>
        </button>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
          <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
            Active & Past Campaigns
          </h2>
          <span className="text-xs font-mono text-neutral-500">{campaigns.length} campaigns</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/40 text-neutral-500 font-semibold">
                <th className="py-3 px-4">Campaign Name</th>
                <th className="py-3 px-4">Template</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Target Audience</th>
                <th className="py-3 px-4 text-right">Sent</th>
                <th className="py-3 px-4 text-right">Read Rate</th>
                <th className="py-3 px-4 text-right">Replied</th>
                <th className="py-3 px-4 text-right">Meta Cost</th>
                <th className="py-3 px-4 text-right">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60 font-mono">
              {campaigns.map(camp => {
                const readPct =
                  camp.deliveredCount > 0
                    ? Math.round((camp.readCount / camp.deliveredCount) * 100)
                    : 0;

                const statusBadge = {
                  Completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
                  Running: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
                  Scheduled: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
                  Draft: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                }[camp.status];

                return (
                  <tr key={camp.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-semibold text-neutral-900 dark:text-neutral-100">
                      {camp.name}
                      {camp.scheduledTime && (
                        <span className="block text-[10px] text-amber-600 dark:text-amber-400 font-sans mt-0.5">
                          Scheduled: {camp.scheduledTime}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                      {camp.templateName}
                    </td>
                    <td className="py-3.5 px-4 font-sans">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge}`}>
                        {camp.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                      {camp.recipientsCount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                      {camp.sentCount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-blue-600 dark:text-blue-400 font-semibold">
                      {readPct}% ({camp.readCount.toLocaleString()})
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-emerald-600 dark:text-emerald-400 font-semibold">
                      {camp.repliedCount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-neutral-600 dark:text-neutral-300">
                      ₹{camp.metaCost.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right text-neutral-400 text-[11px]">
                      {camp.createdAt}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5-Step Campaign Creation Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-3xl w-full p-6 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            {/* Header & Steps Indicator */}
            <div className="pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                    Create WhatsApp Broadcast Campaign
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Step {wizardStep} of 5: {
                      wizardStep === 1 ? 'Select Template' :
                      wizardStep === 2 ? 'Select Audience' :
                      wizardStep === 3 ? 'WhatsApp Live Preview' :
                      wizardStep === 4 ? 'Schedule & Delivery' :
                      'Confirm & Transparent Cost Breakdown'
                    }
                  </p>
                </div>
                <button
                  onClick={() => setShowWizard(false)}
                  className="text-xs text-neutral-400 hover:text-neutral-600"
                >
                  Cancel
                </button>
              </div>

              {/* Progress bar */}
              <div className="flex items-center justify-between gap-2 mt-4">
                {[1, 2, 3, 4, 5].map(step => (
                  <div
                    key={step}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      wizardStep >= step ? 'bg-emerald-600' : 'bg-neutral-200 dark:bg-neutral-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Step Body */}
            <div className="flex-1 overflow-y-auto py-5 text-xs">
              {/* STEP 1: Select Template */}
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="font-semibold text-neutral-800 dark:text-neutral-200 block mb-1">
                      Campaign Identifier / Name *
                    </label>
                    <input
                      type="text"
                      value={campaignName}
                      onChange={e => setCampaignName(e.target.value)}
                      placeholder="e.g. Diwali_VIP_Flash_2026"
                      className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none font-medium"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-800 dark:text-neutral-200 block mb-2">
                      Choose Approved WhatsApp Template *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {approvedTemplates.map(tpl => (
                        <div
                          key={tpl.id}
                          onClick={() => setSelectedTemplateId(tpl.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                            selectedTemplateId === tpl.id
                              ? 'border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/20'
                              : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono font-semibold text-neutral-900 dark:text-neutral-100">
                              {tpl.name}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
                              {tpl.category}
                            </span>
                          </div>
                          <p className="text-neutral-500 line-clamp-2 leading-relaxed">
                            {tpl.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Select Audience */}
              {wizardStep === 2 && (
                <div className="space-y-4">
                  <label className="font-semibold text-neutral-800 dark:text-neutral-200 block">
                    Choose Audience Segmentation
                  </label>
                  <div className="space-y-2.5">
                    {[
                      { id: 'all', title: 'All Subscribers', desc: 'All verified WhatsApp contacts with active opt-in' },
                      { id: 'VIP', title: 'VIP & High Value Contacts', desc: 'Customers with LTV > ₹25,000 or tagged VIP' },
                      { id: 'Customer', title: 'Existing Customers', desc: 'Contacts with orderCount >= 1' },
                      { id: 'Lead', title: 'Leads & Inquiries', desc: 'Contacts in Lead/Prospect stage without recent purchase' }
                    ].map(aud => (
                      <div
                        key={aud.id}
                        onClick={() => setAudienceFilter(aud.id)}
                        className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                          audienceFilter === aud.id
                            ? 'border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/20'
                            : 'border-neutral-200 dark:border-neutral-800'
                        }`}
                      >
                        <div>
                          <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                            {aud.title}
                          </p>
                          <p className="text-neutral-500 text-[11px] mt-0.5">{aud.desc}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-emerald-600">
                            {aud.id === 'all'
                              ? (contacts.length + 4820).toLocaleString()
                              : aud.id === 'VIP'
                              ? Math.floor((contacts.length + 4820) * 0.22).toLocaleString()
                              : aud.id === 'Customer'
                              ? Math.floor((contacts.length + 4820) * 0.55).toLocaleString()
                              : Math.floor((contacts.length + 4820) * 0.23).toLocaleString()}{' '}
                            contacts
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Preview */}
              {wizardStep === 3 && (
                <div className="flex flex-col items-center">
                  <p className="text-neutral-500 mb-3 text-center">
                    This is how the message will be rendered on the recipient's WhatsApp client:
                  </p>
                  {/* WhatsApp phone mockup */}
                  <div className="w-80 bg-neutral-100 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 rounded-3xl p-3 shadow-lg">
                    {/* Header */}
                    <div className="p-2 bg-emerald-800 text-white rounded-t-2xl flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full bg-white text-emerald-800 font-bold text-[10px] flex items-center justify-center">
                        OF
                      </div>
                      <div>
                        <p className="text-xs font-semibold leading-tight">Apex Retail Official</p>
                        <p className="text-[9px] text-emerald-200">Verified Business Account</p>
                      </div>
                    </div>

                    {/* Chat Bubble */}
                    <div className="bg-white dark:bg-neutral-800 p-3 rounded-2xl rounded-tl-xs shadow-xs text-xs text-neutral-900 dark:text-neutral-100 space-y-2">
                      {activeTemplate?.headerText && (
                        <p className="font-bold text-neutral-900 dark:text-neutral-100">
                          {activeTemplate.headerText.replace('{{1}}', 'APX-9821')}
                        </p>
                      )}
                      <p className="leading-relaxed">
                        {activeTemplate?.body
                          .replace('{{1}}', 'Vikram Malhotra')
                          .replace('{{2}}', 'Titan Apex Watch')
                          .replace('{{3}}', 'Tomorrow')}
                      </p>
                      {activeTemplate?.footer && (
                        <p className="text-[10px] text-neutral-400 border-t border-neutral-100 dark:border-neutral-700/60 pt-1">
                          {activeTemplate.footer}
                        </p>
                      )}
                    </div>

                    {/* Buttons */}
                    {activeTemplate?.buttons?.map((btn, i) => (
                      <div
                        key={i}
                        className="mt-1.5 p-2 bg-white dark:bg-neutral-800 rounded-xl text-center text-xs font-semibold text-emerald-600 shadow-2xs border border-neutral-200/50 dark:border-neutral-700/50"
                      >
                        {btn.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: Schedule */}
              {wizardStep === 4 && (
                <div className="space-y-4">
                  <label className="font-semibold text-neutral-800 dark:text-neutral-200 block">
                    Execution Schedule
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setScheduleType('now')}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        scheduleType === 'now'
                          ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                          : 'border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <span className="font-bold text-sm text-neutral-900 dark:text-neutral-100 block">
                        Send Immediately
                      </span>
                      <span className="text-neutral-500 text-[11px] mt-1 block">
                        Meta queue begins dispatch within 30 seconds
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setScheduleType('scheduled')}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        scheduleType === 'scheduled'
                          ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                          : 'border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <span className="font-bold text-sm text-neutral-900 dark:text-neutral-100 block">
                        Schedule for Later
                      </span>
                      <span className="text-neutral-500 text-[11px] mt-1 block">
                        Specify future date, time, and timezone
                      </span>
                    </button>
                  </div>

                  {scheduleType === 'scheduled' && (
                    <div className="mt-3 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl space-y-3">
                      <div>
                        <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                          Date & Time
                        </label>
                        <input
                          type="datetime-local"
                          value={scheduledDateTime}
                          onChange={e => setScheduledDateTime(e.target.value)}
                          className="px-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg outline-none font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                          Target Timezone
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={timezone}
                          className="px-3 py-2 bg-neutral-100 dark:bg-neutral-900 rounded-lg font-mono text-xs text-neutral-600"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: Confirm & Cost Breakdown */}
              {wizardStep === 5 && (
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-2xl">
                    <h4 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">
                      Transparent Cost Breakdown (Meta vs Platform)
                    </h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                      OmniFlow provides zero platform markup on messaging. Meta charges are debited directly from your WhatsApp Cloud Wallet.
                    </p>

                    <div className="mt-4 space-y-2 border-t border-emerald-200 dark:border-emerald-900/60 pt-3">
                      <div className="flex justify-between">
                        <span className="text-neutral-600 dark:text-neutral-400">Total Verified Recipients:</span>
                        <span className="font-mono font-bold text-neutral-900 dark:text-neutral-100">
                          {recipientCount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600 dark:text-neutral-400">Meta Marketing Rate:</span>
                        <span className="font-mono text-neutral-900 dark:text-neutral-100">
                          ₹0.78 / conversation
                        </span>
                      </div>
                      <div className="flex justify-between font-semibold text-neutral-900 dark:text-neutral-100">
                        <span>Estimated Meta Messaging Cost:</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          ₹{metaEstimatedCost.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-neutral-500">
                        <span>OmniFlow Platform Delivery Fee:</span>
                        <span className="font-mono text-emerald-600">₹0.00 (Included in SaaS)</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl text-[11px] text-neutral-500 leading-relaxed">
                    By launching this campaign, your template will be dispatched according to Meta Business Messaging policies. Ensure recipients have granted explicit opt-in consent.
                  </div>
                </div>
              )}
            </div>

            {/* Footer Navigation Buttons */}
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <button
                type="button"
                disabled={wizardStep === 1}
                onClick={() => setWizardStep(prev => Math.max(1, prev - 1))}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl disabled:opacity-30"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              {wizardStep < 5 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep(prev => prev + 1)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLaunchCampaign}
                  className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Launch WhatsApp Broadcast</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};