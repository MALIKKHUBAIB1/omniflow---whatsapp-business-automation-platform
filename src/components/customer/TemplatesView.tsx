'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WhatsAppTemplate, TemplateCategory, TemplateStatus, TemplateButton } from '../../types';
import {
  FileCode,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  X,
  Send,
  HelpCircle,
  Sparkles
} from 'lucide-react';

export const TemplatesView: React.FC = () => {
  const { templates, addTemplate, deleteTemplate, showConfirm, addToast } = useApp();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [category, setCategory] = useState<TemplateCategory>('Marketing');
  const [language, setLanguage] = useState('English');
  const [headerType, setHeaderType] = useState<'NONE' | 'TEXT' | 'IMAGE' | 'DOCUMENT'>('NONE');
  const [headerText, setHeaderText] = useState('');
  const [bodyText, setBodyText] = useState('Hello {{1}}, explore our exclusive offers today! Reply YES to claim.');
  const [footerText, setFooterText] = useState('Apex Retail Official Store');
  const [buttonType, setButtonType] = useState<'QUICK_REPLY' | 'URL'>('URL');
  const [buttonText, setButtonText] = useState('Shop Now');
  const [buttonUrl, setButtonUrl] = useState('https://apexretail.in');

  const handleSubmitTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!templateName.trim() || !bodyText.trim()) {
      addToast('Please provide template identifier and body text', undefined, 'error');
      return;
    }

    const buttons: TemplateButton[] = [
      {
        type: buttonType,
        text: buttonText,
        value: buttonType === 'URL' ? buttonUrl : undefined
      }
    ];

    addTemplate({
      name: templateName.toLowerCase().replace(/\s+/g, '_'),
      category,
      status: 'Pending',
      language,
      headerType,
      headerText: headerType === 'TEXT' ? headerText : undefined,
      body: bodyText,
      footer: footerText || undefined,
      buttons
    });

    setShowCreateModal(false);
    setTemplateName('');
    addToast('Template submitted to Meta for review', 'Usually approved within 15 minutes', 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <FileCode className="w-6 h-6 text-emerald-600" />
            Meta WhatsApp Message Templates
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Create, test, and register pre-approved WhatsApp message templates for automated outbound messaging.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create Template</span>
        </button>
      </div>

      {/* Templates Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/40 text-neutral-500 font-semibold">
                <th className="py-3 px-4">Template Identifier</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Meta Status</th>
                <th className="py-3 px-4">Language</th>
                <th className="py-3 px-4">Message Preview</th>
                <th className="py-3 px-4 text-right">Last Updated</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60 font-mono">
              {templates.map(tpl => {
                const statusBadge = {
                  Approved: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
                  Pending: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
                  Rejected: 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
                  Draft: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                }[tpl.status];

                return (
                  <tr key={tpl.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-neutral-900 dark:text-neutral-100">
                      {tpl.name}
                    </td>
                    <td className="py-3.5 px-4 font-sans">
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                        {tpl.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-sans">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge}`}>
                        {tpl.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-sans text-neutral-600 dark:text-neutral-400">
                      {tpl.language}
                    </td>
                    <td className="py-3.5 px-4 font-sans text-neutral-500 max-w-xs truncate">
                      {tpl.body}
                    </td>
                    <td className="py-3.5 px-4 text-right text-neutral-400 text-[11px]">
                      {tpl.lastUpdated}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          showConfirm(
                            `Delete Template "${tpl.name}"`,
                            'Are you sure you want to delete this template from WhatsApp Cloud registry?',
                            () => deleteTemplate(tpl.id),
                            true
                          );
                        }}
                        className="p-1.5 text-neutral-400 hover:text-rose-600 rounded"
                        title="Delete template"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Template Modal with Live Phone Preview */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-4xl w-full p-6 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                New WhatsApp Template Creator
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2-Column Creator Layout: Form on Left, Live Mockup on Right */}
            <div className="flex-1 overflow-y-auto py-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {/* Form Controls */}
              <form id="template-form" onSubmit={handleSubmitTemplate} className="space-y-3.5">
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Template Identifier (snake_case) *
                  </label>
                  <input
                    type="text"
                    required
                    value={templateName}
                    onChange={e => setTemplateName(e.target.value.toLowerCase().replace(/\s+/g, '_'))}
                    placeholder="e.g. order_shipment_update"
                    className="w-full px-3 py-2 font-mono bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value as TemplateCategory)}
                      className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                    >
                      <option value="Marketing">Marketing</option>
                      <option value="Utility">Utility</option>
                      <option value="Authentication">Authentication</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                      Language
                    </label>
                    <select
                      value={language}
                      onChange={e => setLanguage(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                    >
                      <option value="English">English (en)</option>
                      <option value="Hindi">Hindi (hi)</option>
                      <option value="Spanish">Spanish (es)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Header Format (Optional)
                  </label>
                  <select
                    value={headerType}
                    onChange={e => setHeaderType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none mb-2"
                  >
                    <option value="NONE">None</option>
                    <option value="TEXT">Text Header</option>
                    <option value="IMAGE">Image Header</option>
                    <option value="DOCUMENT">Document PDF Header</option>
                  </select>

                  {headerType === 'TEXT' && (
                    <input
                      type="text"
                      value={headerText}
                      onChange={e => setHeaderText(e.target.value)}
                      placeholder="Header text line..."
                      className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                    />
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300">
                      Message Body *
                    </label>
                    <span className="text-[10px] text-neutral-400">
                      Supports variables like `{"{{1}}"}`, `{"{{2}}"}`
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={bodyText}
                    onChange={e => setBodyText(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none resize-none leading-relaxed"
                  />
                </div>

                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Footer Text (Optional)
                  </label>
                  <input
                    type="text"
                    value={footerText}
                    onChange={e => setFooterText(e.target.value)}
                    placeholder="e.g. Reply STOP to unsubscribe"
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>

                <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl space-y-2">
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                    Interactive CTA Button
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={buttonText}
                      onChange={e => setButtonText(e.target.value)}
                      placeholder="Button text"
                      className="px-2.5 py-1.5 bg-white dark:bg-neutral-900 rounded-lg outline-none"
                    />
                    <input
                      type="text"
                      value={buttonUrl}
                      onChange={e => setButtonUrl(e.target.value)}
                      placeholder="https://..."
                      className="px-2.5 py-1.5 bg-white dark:bg-neutral-900 rounded-lg outline-none font-mono"
                    />
                  </div>
                </div>
              </form>

              {/* Right: Live WhatsApp Phone Mockup */}
              <div className="flex flex-col items-center justify-center p-4 bg-neutral-50 dark:bg-neutral-950/60 rounded-2xl border border-neutral-200 dark:border-neutral-800">
                <span className="text-[11px] font-semibold text-neutral-400 mb-3">
                  Live Real-Time WhatsApp Mockup
                </span>

                <div className="w-72 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-3xl p-3 shadow-xl">
                  {/* WhatsApp chat bubble */}
                  <div className="bg-[#DCF8C6] dark:bg-emerald-950/60 p-3 rounded-2xl rounded-tl-xs text-xs text-neutral-900 dark:text-neutral-100 space-y-2 border border-emerald-200 dark:border-emerald-900/60">
                    {headerType === 'TEXT' && headerText && (
                      <p className="font-bold text-neutral-900 dark:text-neutral-100">{headerText}</p>
                    )}
                    {headerType === 'IMAGE' && (
                      <div className="h-28 bg-neutral-200 dark:bg-neutral-800 rounded-xl flex items-center justify-center text-neutral-400 text-[10px]">
                        [Image Header Asset]
                      </div>
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {bodyText.replace('{{1}}', 'Rahul').replace('{{2}}', 'Apex Watch')}
                    </p>
                    {footerText && (
                      <p className="text-[10px] text-neutral-500 pt-1 border-t border-emerald-300/40">
                        {footerText}
                      </p>
                    )}
                  </div>

                  {buttonText && (
                    <div className="mt-2 p-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-center font-semibold text-xs text-emerald-600 shadow-2xs">
                      {buttonText}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="template-form"
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
              >
                Submit to Meta for Approval
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};