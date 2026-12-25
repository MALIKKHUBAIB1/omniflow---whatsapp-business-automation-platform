'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Building,
  Radio,
  Bell,
  Shield,
  Key,
  Eye,
  EyeOff,
  Copy,
  Plus,
  Trash2,
  CheckCircle2,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { activeWorkspace, addToast } = useApp();

  const [activeSection, setActiveSection] = useState<'business' | 'whatsapp' | 'notifications' | 'security' | 'api'>('business');

  // Business form
  const [bizName, setBizName] = useState(activeWorkspace.name);
  const [bizAddress, setBizAddress] = useState('104 Maker Chambers V, Nariman Point, Mumbai, MH 400021');
  const [bizTimezone, setBizTimezone] = useState('Asia/Kolkata (IST +5:30)');
  const [gstin, setGstin] = useState('27AABCU9603R1ZM');

  // Notification toggles
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyBrowser, setNotifyBrowser] = useState(true);
  const [notifyAssignment, setNotifyAssignment] = useState(true);

  // Security
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // API Keys state
  const [revealedKeyIds, setRevealedKeyIds] = useState<string[]>([]);
  const [apiKeys, setApiKeys] = useState([
    { id: 'key-1', name: 'Production Backend Server', key: 'of_live_9921448201a8f09bc12e457788', created: 'Aug 14, 2026', lastUsed: '5m ago' },
    { id: 'key-2', name: 'Zapier Automation Webhook', key: 'of_live_7733221100f912c982019ab921', created: 'Sep 02, 2026', lastUsed: '2h ago' }
  ]);
  const [isPingingWebhook, setIsPingingWebhook] = useState(false);

  const toggleRevealKey = (id: string) => {
    setRevealedKeyIds(prev =>
      prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]
    );
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    addToast('API Key copied to clipboard');
  };

  const handlePingWebhook = () => {
    setIsPingingWebhook(true);
    setTimeout(() => {
      setIsPingingWebhook(false);
      addToast('Meta Webhook Responding OK (200)', 'Latency: 42ms · SSL Verified', 'success');
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
          <Settings className="w-6 h-6 text-emerald-600" />
          Workspace & WhatsApp Settings
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Configure business details, Meta WABA credentials, team notification preferences, and secure API keys.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <div className="w-full md:w-60 space-y-1 shrink-0 text-xs font-semibold">
          {[
            { id: 'business', label: 'Business Profile', icon: <Building className="w-4 h-4" /> },
            { id: 'whatsapp', label: 'WhatsApp & WABA', icon: <Radio className="w-4 h-4" /> },
            { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
            { id: 'security', label: 'Security & 2FA', icon: <Shield className="w-4 h-4" /> },
            { id: 'api', label: 'API Keys & Secrets', icon: <Key className="w-4 h-4" /> }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as any)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors ${
                activeSection === item.id
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Section Content */}
        <div className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-xs">
          {/* SECTION 1: BUSINESS */}
          {activeSection === 'business' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                Business Organization Profile
              </h3>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Legal Business Name
                </label>
                <input
                  type="text"
                  value={bizName}
                  onChange={e => setBizName(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Registered Trade Address
                </label>
                <textarea
                  rows={2}
                  value={bizAddress}
                  onChange={e => setBizAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    GSTIN / Tax ID
                  </label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={e => setGstin(e.target.value)}
                    className="w-full px-3 py-2 font-mono bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Default Timezone
                  </label>
                  <input
                    type="text"
                    value={bizTimezone}
                    onChange={e => setBizTimezone(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => addToast('Business profile updated successfully')}
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  Save Profile Changes
                </button>
              </div>
            </div>
          )}

          {/* SECTION 2: WHATSAPP WABA */}
          {activeSection === 'whatsapp' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                    WhatsApp Cloud API Connection
                  </h3>
                  <p className="text-neutral-500 text-[11px] mt-0.5">Official Meta Business Manager Integration</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Connected & Verified
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                <div className="p-3 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
                  <span className="text-neutral-500 font-medium">WhatsApp Business Account (WABA ID)</span>
                  <div className="font-mono font-bold text-sm text-neutral-900 dark:text-neutral-100 mt-1">
                    {activeWorkspace.wabaId}
                  </div>
                </div>

                <div className="p-3 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
                  <span className="text-neutral-500 font-medium">Phone Number ID</span>
                  <div className="font-mono font-bold text-sm text-neutral-900 dark:text-neutral-100 mt-1">
                    PHONE_ID_10482910294
                  </div>
                </div>
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Webhook Inbound Delivery URL
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value="https://api.omniflow.io/v1/webhooks/meta-whatsapp"
                    className="flex-1 px-3 py-2 bg-neutral-100 dark:bg-neutral-800 font-mono text-[11px] rounded-xl outline-none"
                  />
                  <button
                    type="button"
                    onClick={handlePingWebhook}
                    disabled={isPingingWebhook}
                    className="flex items-center gap-1.5 px-3 py-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-700 dark:text-neutral-300 rounded-xl font-semibold transition-colors shrink-0"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isPingingWebhook ? 'animate-spin' : ''}`} />
                    <span>Ping Webhook</span>
                  </button>
                </div>
              </div>

              <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 rounded-xl text-neutral-600 dark:text-neutral-400 text-[11px] space-y-1">
                <div className="flex justify-between">
                  <span>Messaging Tier Quota:</span>
                  <span className="font-mono font-bold text-emerald-600">100K Business-Initiated Chats / 24h</span>
                </div>
                <div className="flex justify-between">
                  <span>Quality Score:</span>
                  <span className="font-mono font-bold text-emerald-600">High (Green Rating)</span>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: NOTIFICATIONS */}
          {activeSection === 'notifications' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                Notification Preferences
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                      Email Alerts for Unassigned Chats
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Receive an email digest when an incoming message is unassigned for over 10 minutes.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyEmail}
                    onChange={e => setNotifyEmail(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                      Browser Desktop Push Audio
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Play chime on new incoming WhatsApp message.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyBrowser}
                    onChange={e => setNotifyBrowser(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                      Agent Assignment Notifications
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Notify agents directly when a lead or support ticket is routed to them.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyAssignment}
                    onChange={e => setNotifyAssignment(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: SECURITY */}
          {activeSection === 'security' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                Security & Authentication Policies
              </h3>

              <div className="flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl">
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                    Two-Factor Authentication (2FA)
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Require TOTP authenticator code (Google Authenticator / 1Password) on team login.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={twoFactorEnabled}
                  onChange={e => setTwoFactorEnabled(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>

              <div className="p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl space-y-2">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">Active Sessions</p>
                <div className="flex justify-between items-center text-[11px]">
                  <div>
                    <p className="font-medium text-neutral-800 dark:text-neutral-200">Chrome on macOS (Current Session)</p>
                    <p className="text-neutral-400 font-mono">IP: 103.21.144.92 · Mumbai, India</p>
                  </div>
                  <span className="font-bold text-emerald-600">Active Now</span>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 5: API KEYS */}
          {activeSection === 'api' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                    REST API Access Keys
                  </h3>
                  <p className="text-neutral-500 text-[11px] mt-0.5">
                    Keys are masked for security. Click Reveal to inspect or copy full credentials.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const newKeyItem = {
                      id: `key-${Date.now()}`,
                      name: `Backend Integration Key #${apiKeys.length + 1}`,
                      key: `of_live_${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`,
                      created: 'Just now',
                      lastUsed: 'Never'
                    };
                    setApiKeys(prev => [...prev, newKeyItem]);
                    addToast('New API key generated');
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create API Key</span>
                </button>
              </div>

              <div className="space-y-3 mt-3">
                {apiKeys.map(k => {
                  const isRevealed = revealedKeyIds.includes(k.id);

                  return (
                    <div
                      key={k.id}
                      className="p-3.5 bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-neutral-900 dark:text-neutral-100 truncate">{k.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <code className="font-mono text-neutral-600 dark:text-neutral-300 bg-white dark:bg-neutral-900 px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-700/60 text-[11px]">
                            {isRevealed ? k.key : '••••••••••••••••••••••••••••••••'}
                          </code>
                          <button
                            type="button"
                            onClick={() => toggleRevealKey(k.id)}
                            className="p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                            title={isRevealed ? 'Hide' : 'Reveal'}
                          >
                            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(k.key)}
                            className="p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                            title="Copy to clipboard"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[10px] text-neutral-400 font-mono mt-1">
                          Created {k.created} · Last used: {k.lastUsed}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setApiKeys(prev => prev.filter(item => item.id !== k.id));
                          addToast('API Key revoked');
                        }}
                        className="p-1.5 text-neutral-400 hover:text-rose-600 self-end sm:self-center"
                        title="Revoke Key"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};