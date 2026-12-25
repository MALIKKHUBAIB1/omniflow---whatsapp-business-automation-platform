'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bot,
  Sparkles,
  Globe,
  FileText,
  HelpCircle,
  Plus,
  Trash2,
  RefreshCw,
  Upload,
  CheckCircle2,
  Sliders,
  BarChart3,
  Clock,
  ShieldAlert
} from 'lucide-react';

export const AIAgentView: React.FC = () => {
  const { aiAgentConfig, updateAIAgentConfig, addFAQ, deleteFAQ, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<'config' | 'knowledge' | 'analytics'>('config');
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncWebsite = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      updateAIAgentConfig({
        lastSyncedWebsite: `Synced today at ${new Date().toLocaleTimeString()} (32 pages scraped & indexed)`
      });
      addToast('Website crawled and indexed into vector memory', '32 URLs processed', 'success');
    }, 1500);
  };

  const handleAddFAQSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;
    addFAQ(newQuestion.trim(), newAnswer.trim());
    setNewQuestion('');
    setNewAnswer('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header with Enable Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <Bot className="w-6 h-6 text-emerald-600" />
            Autonomous WhatsApp AI Agent
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Configure LLM knowledge base, scraping domains, personality tone, and automated escalation safeguards.
          </p>
        </div>

        {/* Enable AI Toggle */}
        <div className="flex items-center gap-3 bg-white dark:bg-neutral-900 p-2 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
          <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
            Enable AI Copilot Agent
          </span>
          <button
            type="button"
            onClick={() => {
              updateAIAgentConfig({ enabled: !aiAgentConfig.enabled });
              addToast(
                !aiAgentConfig.enabled ? 'AI Agent activated on WhatsApp channel' : 'AI Agent disabled',
                undefined,
                !aiAgentConfig.enabled ? 'success' : 'info'
              );
            }}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
              aiAgentConfig.enabled ? 'bg-emerald-600' : 'bg-neutral-300 dark:bg-neutral-700'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                aiAgentConfig.enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-neutral-200 dark:border-neutral-800 text-xs">
        <button
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'config'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Personality & Behavior
        </button>
        <button
          onClick={() => setActiveTab('knowledge')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'knowledge'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Knowledge Sources ({aiAgentConfig.faqs.length + aiAgentConfig.documents.length + 1})
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'analytics'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-neutral-500 hover:text-neutral-900'
          }`}
        >
          AI Telemetry & Resolution
        </button>
      </div>

      {/* TAB 1: CONFIG & BEHAVIOR */}
      {activeTab === 'config' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs space-y-4 text-xs">
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-600" />
              Agent Voice & Persona
            </h2>

            <div>
              <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                AI Personality Tone
              </label>
              <select
                value={aiAgentConfig.personality}
                onChange={e => updateAIAgentConfig({ personality: e.target.value as any })}
                className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
              >
                <option value="Professional">Professional (Corporate, courteous, objective)</option>
                <option value="Friendly">Friendly (Approachable, warm, energetic)</option>
                <option value="Technical">Technical (Detailed specs, precise documentation)</option>
                <option value="Empathetic">Empathetic (Customer support priority, patient)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                Response Length
              </label>
              <select
                value={aiAgentConfig.responseLength}
                onChange={e => updateAIAgentConfig({ responseLength: e.target.value as any })}
                className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
              >
                <option value="Short">Short (1-2 sentences for instant mobile reading)</option>
                <option value="Balanced">Balanced (Standard WhatsApp paragraph with bullet points)</option>
                <option value="Detailed">Detailed (Comprehensive walkthroughs and guides)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                Default Language
              </label>
              <select
                value={aiAgentConfig.language}
                onChange={e => updateAIAgentConfig({ language: e.target.value as any })}
                className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
              >
                <option value="Auto detect">Auto detect incoming language</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi (हिंदी)</option>
                <option value="Spanish">Spanish (Español)</option>
              </select>
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs space-y-4 text-xs">
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              Safety Safeguards & Escalation
            </h2>

            <div className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
              <div>
                <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                  Escalate when uncertain
                </p>
                <p className="text-[11px] text-neutral-400 mt-0.5">
                  Automatically transfers chat to human agent if query falls outside knowledge base.
                </p>
              </div>
              <input
                type="checkbox"
                checked={aiAgentConfig.escalateUncertain}
                onChange={e => updateAIAgentConfig({ escalateUncertain: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                <span>Confidence Threshold</span>
                <span className="font-mono text-emerald-600">{aiAgentConfig.confidenceThreshold}%</span>
              </div>
              <input
                type="range"
                min={60}
                max={95}
                value={aiAgentConfig.confidenceThreshold}
                onChange={e => updateAIAgentConfig({ confidenceThreshold: Number(e.target.value) })}
                className="w-full accent-emerald-600"
              />
              <p className="text-[10px] text-neutral-400 mt-1">
                If LLM confidence score falls below {aiAgentConfig.confidenceThreshold}%, the conversation is assigned to human support queue without hallucinating answers.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: KNOWLEDGE SOURCES */}
      {activeTab === 'knowledge' && (
        <div className="space-y-6">
          {/* Website Sync Card */}
          <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-500" />
                  Website Knowledge Scraper
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Synchronize your public product catalog and help center into agent memory.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={aiAgentConfig.websiteUrl}
                  onChange={e => updateAIAgentConfig({ websiteUrl: e.target.value })}
                  placeholder="https://example.com"
                  className="px-3 py-1.5 text-xs bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={handleSyncWebsite}
                  disabled={isSyncing}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl disabled:opacity-50 transition-colors shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>{isSyncing ? 'Indexing...' : 'Sync Website'}</span>
                </button>
              </div>
            </div>

            {aiAgentConfig.lastSyncedWebsite && (
              <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mt-2">
                ✓ {aiAgentConfig.lastSyncedWebsite}
              </p>
            )}
          </div>

          {/* Uploaded Documents */}
          <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-500" />
                  Document Repository (PDF, DOCX, TXT)
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Upload internal service manuals, warranty guidelines, or pricing sheets.
                </p>
              </div>

              <button
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = '.pdf,.docx,.txt';
                  input.onchange = e => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) {
                      const newDoc = {
                        id: `doc-${Date.now()}`,
                        name: file.name,
                        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
                        uploadedAt: 'Just now',
                        status: 'Ready' as const
                      };
                      updateAIAgentConfig({ documents: [...aiAgentConfig.documents, newDoc] });
                      addToast(`Uploaded ${file.name}`, 'Embeddings generated in vector store', 'success');
                    }
                  };
                  input.click();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 rounded-xl hover:bg-neutral-200 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Document</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {aiAgentConfig.documents.map(doc => (
                <div
                  key={doc.id}
                  className="p-3 border border-neutral-200 dark:border-neutral-800 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="w-5 h-5 text-neutral-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-semibold text-neutral-800 dark:text-neutral-200 truncate">
                        {doc.name}
                      </p>
                      <p className="text-[10px] text-neutral-400 font-mono">
                        {doc.size} · Uploaded {doc.uploadedAt}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Knowledge Items */}
          <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-emerald-600" />
              Frequently Asked Questions (Instant Responses)
            </h3>

            {/* List */}
            <div className="space-y-3">
              {aiAgentConfig.faqs.map(faq => (
                <div
                  key={faq.id}
                  className="p-3.5 bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 rounded-xl flex items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-neutral-900 dark:text-neutral-100">
                      Q: {faq.question}
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      A: {faq.answer}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteFAQ(faq.id)}
                    className="p-1 text-neutral-400 hover:text-rose-500 rounded"
                    title="Delete FAQ"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add New FAQ Form */}
            <form onSubmit={handleAddFAQSubmit} className="p-4 border border-dashed border-neutral-300 dark:border-neutral-800 rounded-xl space-y-3 text-xs">
              <h4 className="font-semibold text-neutral-800 dark:text-neutral-200">
                + Add Custom Question & Verified Answer
              </h4>
              <input
                type="text"
                required
                value={newQuestion}
                onChange={e => setNewQuestion(e.target.value)}
                placeholder="User Question (e.g. Do you support EMI on credit cards?)"
                className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
              />
              <textarea
                rows={2}
                required
                value={newAnswer}
                onChange={e => setNewAnswer(e.target.value)}
                placeholder="Verified Business Answer (e.g. Yes! We offer 3-month zero-cost EMI on major HDFC and ICICI cards.)"
                className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
                >
                  Save to AI Memory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
              <span className="text-xs text-neutral-500">Total AI Handled Chats</span>
              <div className="mt-2 text-xl font-bold font-mono text-neutral-900 dark:text-neutral-100">
                968
              </div>
              <span className="text-[11px] text-emerald-600 font-medium">68.2% of total traffic</span>
            </div>

            <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
              <span className="text-xs text-neutral-500">Resolution Rate</span>
              <div className="mt-2 text-xl font-bold font-mono text-emerald-600">
                96.4%
              </div>
              <span className="text-[11px] text-neutral-400">Zero human intervention</span>
            </div>

            <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
              <span className="text-xs text-neutral-500">Escalated to Agents</span>
              <div className="mt-2 text-xl font-bold font-mono text-amber-500">
                32
              </div>
              <span className="text-[11px] text-neutral-400">Low confidence handoffs</span>
            </div>

            <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
              <span className="text-xs text-neutral-500">Average Response Latency</span>
              <div className="mt-2 text-xl font-bold font-mono text-neutral-900 dark:text-neutral-100">
                1.4s
              </div>
              <span className="text-[11px] text-emerald-600 font-medium">99.8% within 2s</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};