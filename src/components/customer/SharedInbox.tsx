'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ConversationStatus } from '../../types';
import {
  Search,
  Check,
  CheckCheck,
  Paperclip,
  Send,
  Sparkles,
  Smile,
  Zap,
  Lock,
  MessageSquare,
  ShoppingBag,
  FileCode,
  Tag,
  Phone,
  Mail,
  Building,
  Clock,
  ChevronDown,
  User,
  AlertCircle
} from 'lucide-react';

export const SharedInbox: React.FC = () => {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    messages,
    sendMessage,
    updateConversationStatus,
    assignConversationAgent,
    assignConversationTeam,
    agents,
    contacts,
    products,
    templates,
    updateContact,
    addToast
  } = useApp();

  const [filterStatus, setFilterStatus] = useState<'all' | ConversationStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inputText, setInputText] = useState('');
  const [isPrivateNote, setIsPrivateNote] = useState(false);
  const [showAiSuggestions, setShowAiSuggestions] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  // Active conversation & contact
  const activeConv = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const activeContact = contacts.find(c => c.id === activeConv?.contactId) || contacts[0];
  const activeChatMessages = messages[activeConv?.id] || [];

  // Filter conversations
  const filteredConversations = conversations.filter(conv => {
    const matchesFilter = filterStatus === 'all' || conv.status === filterStatus;
    const matchesSearch =
      conv.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.contactPhone.includes(searchQuery) ||
      conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // AI Suggestions based on active context
  const aiSuggestions = [
    `Hi ${activeConv?.contactName.split(' ')[0] || 'there'}, your order is currently undergoing dispatch inspection and is scheduled for courier handover at 2:00 PM today.`,
    `Certainly! All products from Apex Retail carry a 1-year brand warranty. I have attached the official coverage documentation for your records.`,
    `We would be delighted to assist with your bulk corporate requirement! Our commercial team can offer a custom tier pricing quotation.`
  ];

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(activeConv.id, inputText.trim(), { isPrivateNote });
    setInputText('');
    setIsPrivateNote(false);
  };

  const handleAttachProduct = (prod: any) => {
    sendMessage(activeConv.id, `Product Inquiry: ${prod.name} (₹${prod.price.toLocaleString()})`, {
      mediaType: 'product',
      productData: {
        id: prod.id,
        title: prod.name,
        price: prod.price,
        image: prod.image
      }
    });
    setShowProductPicker(false);
    setShowAttachMenu(false);
  };

  const handleAttachTemplate = (tpl: any) => {
    sendMessage(activeConv.id, tpl.body.replace('{{1}}', activeConv.contactName).replace('{{2}}', 'Apex Gear'), {
      mediaType: 'template',
      templateData: {
        name: tpl.name,
        category: tpl.category
      }
    });
    setShowTemplatePicker(false);
    setShowAttachMenu(false);
  };

  return (
    <div className="h-[calc(100vh-6.5rem)] flex flex-col md:flex-row bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
      {/* COLUMN 1: CONVERSATIONS LIST */}
      <div className="w-full md:w-80 lg:w-84 border-r border-neutral-200 dark:border-neutral-800 flex flex-col shrink-0 h-full">
        {/* Search & Header */}
        <div className="p-3.5 border-b border-neutral-200 dark:border-neutral-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              WhatsApp Inbox
            </h2>
            <span className="text-[11px] font-mono text-neutral-500 tabular-nums">
              {filteredConversations.length} chats
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search chat or phone..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-neutral-100 dark:bg-neutral-800/80 border border-transparent focus:border-neutral-300 dark:focus:border-neutral-700 rounded-lg outline-none placeholder:text-neutral-400 text-neutral-900 dark:text-neutral-100 transition-all"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-800/70 rounded-lg">
            {(['all', 'open', 'pending', 'resolved'] as const).map(status => {
              const label =
                status === 'all'
                  ? 'All'
                  : status === 'open'
                  ? 'Open'
                  : status === 'pending'
                  ? 'Pending'
                  : 'Resolved';
              return (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`flex-1 py-1 text-[11px] font-medium rounded-md transition-colors ${
                    filterStatus === status
                      ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-2xs font-semibold'
                      : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Conversation Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-800/60">
          {filteredConversations.length === 0 ? (
            <div className="p-8 text-center text-xs text-neutral-400">
              No conversations found for this filter.
            </div>
          ) : (
            filteredConversations.map(conv => {
              const isSelected = conv.id === activeConv?.id;
              const statusDot = {
                open: 'bg-blue-500',
                pending: 'bg-amber-500',
                resolved: 'bg-emerald-500'
              }[conv.status];

              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConversationId(conv.id)}
                  className={`p-3.5 cursor-pointer transition-colors text-left flex items-start gap-3 relative ${
                    isSelected
                      ? 'bg-neutral-100/90 dark:bg-neutral-800/90'
                      : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/40'
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold text-xs flex items-center justify-center">
                      {conv.contactName.slice(0, 2).toUpperCase()}
                    </div>
                    <span
                      className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-neutral-900 ${statusDot}`}
                      title={`Status: ${conv.status}`}
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                        {conv.contactName}
                      </h4>
                      <span className="text-[10px] text-neutral-400 shrink-0 font-mono">
                        {conv.lastMessageTime}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                      {conv.lastMessage}
                    </p>

                    <div className="mt-1.5 flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <span className="text-neutral-600 dark:text-neutral-300 font-medium">
                          {conv.assignedAgentName || 'Unassigned'}
                        </span>
                        <span className="text-neutral-400">·</span>
                        <span className="text-neutral-500 dark:text-neutral-400">{conv.team}</span>
                      </div>

                      {conv.unreadCount > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full font-bold bg-emerald-600 text-white text-[10px]">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* COLUMN 2: ACTIVE CHAT STREAM & COMPOSER */}
      <div className="flex-1 flex flex-col h-full min-w-0 bg-neutral-50/50 dark:bg-neutral-950/40">
        {/* Chat Header: Customer Info + Agent Assignment */}
        <div className="h-16 px-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
              {activeConv.contactName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                  {activeConv.contactName}
                </h3>
                <span className="text-[10px] font-mono text-neutral-500 tabular-nums">
                  {activeConv.contactPhone}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-neutral-500 mt-0.5">
                <span className="capitalize text-emerald-600 font-medium">
                  Status: {activeConv.status}
                </span>
                <span>·</span>
                <span>Team: {activeConv.team}</span>
              </div>
            </div>
          </div>

          {/* Quick controls: Status, Agent, Team */}
          <div className="flex items-center gap-2">
            {/* Status Selector */}
            <select
              value={activeConv.status}
              onChange={e => updateConversationStatus(activeConv.id, e.target.value as ConversationStatus)}
              className="text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-2.5 py-1.5 font-medium text-neutral-700 dark:text-neutral-300 outline-none"
            >
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </select>

            {/* Agent Selector */}
            <select
              value={activeConv.assignedAgentId || ''}
              onChange={e => {
                const ag = agents.find(a => a.id === e.target.value);
                if (ag) assignConversationAgent(activeConv.id, ag.id, ag.name);
              }}
              className="text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-2.5 py-1.5 font-medium text-neutral-700 dark:text-neutral-300 outline-none"
            >
              {agents.map(a => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>

            {/* Team Selector */}
            <select
              value={activeConv.team}
              onChange={e => assignConversationTeam(activeConv.id, e.target.value)}
              className="text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-2.5 py-1.5 font-medium text-neutral-700 dark:text-neutral-300 outline-none hidden sm:block"
            >
              <option value="Support">Support</option>
              <option value="Sales">Sales</option>
              <option value="Wholesale">Wholesale</option>
            </select>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {/* WhatsApp 24-hr Service Window Notice */}
          <div className="text-center my-2">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-medium bg-neutral-200/60 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
              WhatsApp 24-hour Customer Service Window Active · Messages Encrypted
            </span>
          </div>

          {activeChatMessages.map(msg => {
            if (msg.isPrivateNote) {
              return (
                <div key={msg.id} className="flex justify-center my-2">
                  <div className="max-w-md w-full p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 rounded-xl text-xs text-amber-900 dark:text-amber-200 shadow-2xs">
                    <div className="flex items-center gap-1.5 font-semibold text-[11px] mb-1 text-amber-800 dark:text-amber-400">
                      <Lock className="w-3 h-3" />
                      <span>Private Internal Note (Visible to Agents Only) · {msg.authorName}</span>
                    </div>
                    <p className="leading-relaxed">{msg.text}</p>
                    <span className="text-[10px] text-amber-600/80 dark:text-amber-400/80 block mt-1 text-right">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            }

            const isCustomer = msg.sender === 'customer';

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isCustomer ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-md rounded-2xl p-3 text-xs leading-relaxed shadow-2xs relative ${
                    isCustomer
                      ? 'bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 text-neutral-900 dark:text-neutral-100 rounded-tl-xs'
                      : 'bg-emerald-600 text-white rounded-tr-xs'
                  }`}
                >
                  {/* Media / Product / Document */}
                  {msg.mediaType === 'product' && msg.productData && (
                    <div className="mb-2 p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 flex gap-2.5 items-center">
                      <img
                        src={msg.productData.image}
                        alt={msg.productData.title}
                        className="w-12 h-12 object-cover rounded-lg shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-xs truncate">{msg.productData.title}</p>
                        <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                          ₹{msg.productData.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}

                  {msg.mediaType === 'document' && (
                    <div className="mb-1.5 p-2 bg-neutral-100 dark:bg-neutral-900/60 rounded-lg flex items-center gap-2 text-neutral-800 dark:text-neutral-200">
                      <FileCode className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="font-mono text-[11px] truncate">{msg.mediaName || 'Document.pdf'}</span>
                    </div>
                  )}

                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  <div
                    className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                      isCustomer ? 'text-neutral-400' : 'text-emerald-100'
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {!isCustomer && (
                      <span>
                        {msg.status === 'read' ? (
                          <CheckCheck className="w-3.5 h-3.5 text-blue-300" />
                        ) : msg.status === 'delivered' ? (
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-200" />
                        ) : (
                          <Check className="w-3 h-3 text-emerald-200" />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI Copilot Suggestion Box */}
        {showAiSuggestions && (
          <div className="mx-4 p-3 bg-white dark:bg-neutral-900 border border-emerald-200 dark:border-emerald-900/60 rounded-xl shadow-lg animate-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>AI Suggested Responses</span>
              </div>
              <button
                onClick={() => setShowAiSuggestions(false)}
                className="text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                Close
              </button>
            </div>
            <div className="mt-2 space-y-2">
              {aiSuggestions.map((sugg, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800 text-xs flex items-center justify-between gap-3"
                >
                  <p className="text-neutral-700 dark:text-neutral-300 line-clamp-2 leading-relaxed">
                    "{sugg}"
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        setInputText(sugg);
                        setShowAiSuggestions(false);
                        addToast('Suggestion pasted into composer');
                      }}
                      className="px-2 py-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-300 rounded hover:bg-emerald-100 transition-colors"
                    >
                      Use
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Replies Picker */}
        {showQuickReplies && (
          <div className="mx-4 p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800 text-xs font-semibold">
              <span>Saved Quick Replies</span>
              <button onClick={() => setShowQuickReplies(false)} className="text-neutral-400 hover:text-neutral-600">Close</button>
            </div>
            <div className="mt-2 space-y-1.5 max-h-40 overflow-y-auto">
              {[
                { label: 'Dispatch Tracking Link', text: 'Your package is on its way via BlueDart Air. Track live: https://apexretail.in/track' },
                { label: '1-Year Warranty Statement', text: 'All Apex Retail products come with a 1-year direct manufacturer replacement warranty.' },
                { label: 'GST Invoice Confirmation', text: 'Thank you! We have verified your GSTIN and will generate an input credit invoice.' }
              ].map((qr, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInputText(qr.text);
                    setShowQuickReplies(false);
                  }}
                  className="w-full text-left p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs text-neutral-800 dark:text-neutral-200 flex justify-between items-center"
                >
                  <span className="font-medium">{qr.label}</span>
                  <span className="text-[10px] text-neutral-400 truncate max-w-xs">{qr.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Catalog Product Picker Modal/Sheet */}
        {showProductPicker && (
          <div className="mx-4 p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800 text-xs font-semibold">
              <span>Attach Product from Catalog</span>
              <button onClick={() => setShowProductPicker(false)} className="text-neutral-400 hover:text-neutral-600">Close</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
              {products.map(p => (
                <div
                  key={p.id}
                  onClick={() => handleAttachProduct(p)}
                  className="p-2 border border-neutral-200 dark:border-neutral-800 rounded-lg hover:border-emerald-500 cursor-pointer transition-all flex items-center gap-2"
                >
                  <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-md" />
                  <div className="min-w-0 text-left">
                    <p className="text-xs font-medium truncate">{p.name}</p>
                    <p className="text-[11px] font-mono text-emerald-600">₹{p.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Template Picker */}
        {showTemplatePicker && (
          <div className="mx-4 p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800 text-xs font-semibold">
              <span>Select Approved WhatsApp Template</span>
              <button onClick={() => setShowTemplatePicker(false)} className="text-neutral-400 hover:text-neutral-600">Close</button>
            </div>
            <div className="mt-2 space-y-2 max-h-48 overflow-y-auto">
              {templates.filter(t => t.status === 'Approved').map(tpl => (
                <div
                  key={tpl.id}
                  onClick={() => handleAttachTemplate(tpl)}
                  className="p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 cursor-pointer text-xs"
                >
                  <div className="flex justify-between font-semibold">
                    <span className="font-mono">{tpl.name}</span>
                    <span className="text-[10px] text-emerald-600">{tpl.category}</span>
                  </div>
                  <p className="text-neutral-500 line-clamp-1 mt-1">{tpl.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Composer */}
        <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shrink-0">
          {/* Note toggle */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPrivateNote(!isPrivateNote)}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                  isPrivateNote
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                    : 'text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <Lock className="w-3 h-3" />
                <span>Private Note</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAiSuggestions(!showAiSuggestions)}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-900 rounded-lg transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Copilot</span>
              </button>

              <button
                type="button"
                onClick={() => setShowQuickReplies(!showQuickReplies)}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              >
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Quick Reply</span>
              </button>
            </div>

            {/* Attachments dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                className="p-1.5 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                title="Attach Media / Catalog / Template"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {showAttachMenu && (
                <div className="absolute right-0 bottom-full mb-2 w-48 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg p-1 z-50 text-xs animate-in fade-in">
                  <button
                    onClick={() => {
                      setShowProductPicker(true);
                      setShowAttachMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg text-left"
                  >
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                    <span>Catalog Product</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowTemplatePicker(true);
                      setShowAttachMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg text-left"
                  >
                    <FileCode className="w-4 h-4 text-blue-600" />
                    <span>WhatsApp Template</span>
                  </button>
                  <button
                    onClick={() => {
                      sendMessage(activeConv.id, 'Sharing requested product specs brochure (PDF)', {
                        mediaType: 'document',
                        mediaName: 'Apex_Product_Specs_Q3.pdf'
                      });
                      setShowAttachMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg text-left"
                  >
                    <Paperclip className="w-4 h-4 text-amber-600" />
                    <span>Document File</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Input text field & Send */}
          <div className="flex items-center gap-2">
            <textarea
              rows={1}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={isPrivateNote ? 'Add an internal note only visible to team agents...' : 'Type a WhatsApp message (Enter to send)...'}
              className={`flex-1 py-2 px-3 text-xs rounded-xl outline-none resize-none transition-all ${
                isPrivateNote
                  ? 'bg-amber-50/60 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-900 text-amber-900 dark:text-amber-100 placeholder:text-amber-500/70'
                  : 'bg-neutral-100 dark:bg-neutral-800/80 border border-transparent focus:border-emerald-500 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400'
              }`}
            />
            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              className={`p-2.5 rounded-xl font-medium text-white transition-all shadow-xs shrink-0 ${
                isPrivateNote
                  ? 'bg-amber-600 hover:bg-amber-700 disabled:opacity-40'
                  : 'bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* COLUMN 3: CONTACT DETAILS & CRM PANEL */}
      <div className="w-full md:w-72 lg:w-80 border-t md:border-t-0 md:border-l border-neutral-200 dark:border-neutral-800 flex flex-col shrink-0 h-full overflow-y-auto p-4 bg-white dark:bg-neutral-900">
        {/* Contact Header */}
        <div className="text-center pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="w-16 h-16 rounded-full bg-emerald-600 text-white font-bold text-lg mx-auto flex items-center justify-center shadow-xs">
            {activeContact?.name.slice(0, 2).toUpperCase()}
          </div>
          <h3 className="mt-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
            {activeContact?.name}
          </h3>
          <p className="text-xs font-mono text-neutral-500 tabular-nums">{activeContact?.phone}</p>
          {activeContact?.email && (
            <p className="text-xs text-neutral-400 mt-0.5">{activeContact.email}</p>
          )}

          {/* Lifecycle Stage dropdown */}
          <div className="mt-3 flex justify-center">
            <select
              value={activeContact?.stage || 'Lead'}
              onChange={e => updateContact(activeContact.id, { stage: e.target.value as any })}
              className="text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-3 py-1 font-semibold text-neutral-800 dark:text-neutral-200 outline-none"
            >
              <option value="Lead">Lead</option>
              <option value="Prospect">Prospect</option>
              <option value="Customer">Customer</option>
              <option value="VIP">VIP</option>
              <option value="Churned">Churned</option>
            </select>
          </div>
        </div>

        {/* Tags */}
        <div className="py-3.5 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center justify-between text-xs font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            <span>Tags</span>
            <button
              onClick={() => {
                const newTag = prompt('Enter new tag for this contact:');
                if (newTag && activeContact) {
                  updateContact(activeContact.id, { tags: [...activeContact.tags, newTag] });
                }
              }}
              className="text-[11px] text-emerald-600 hover:underline"
            >
              + Add Tag
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeContact?.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-[11px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-md border border-neutral-200/60 dark:border-neutral-700/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Custom Fields */}
        <div className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 space-y-2">
          <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 block">
            Custom Fields & Metadata
          </span>
          <div className="text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-neutral-500">Company:</span>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">
                {activeContact?.company || 'Individual'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Orders Placed:</span>
              <span className="font-mono tabular-nums font-semibold text-neutral-900 dark:text-neutral-100">
                {activeContact?.orderCount} orders
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Total Lifetime Value:</span>
              <span className="font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">
                ₹{activeContact?.lifetimeValue.toLocaleString()}
              </span>
            </div>
            {activeContact?.customFields &&
              Object.entries(activeContact.customFields).map(([key, val]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-neutral-500 truncate">{key}:</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100 truncate ml-2">
                    {val}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="py-3.5 space-y-2">
          <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 block">
            Recent Timeline
          </span>
          <div className="space-y-3 pl-2 border-l border-neutral-200 dark:border-neutral-800 text-xs">
            {activeContact?.activities.map((act, idx) => (
              <div key={idx} className="relative pl-3">
                <div className="absolute -left-[17px] top-1.5 w-2 h-2 rounded-full bg-emerald-500" />
                <p className="font-medium text-neutral-800 dark:text-neutral-200 leading-snug">
                  {act.title}
                </p>
                <span className="text-[10px] text-neutral-400 font-mono">{act.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};