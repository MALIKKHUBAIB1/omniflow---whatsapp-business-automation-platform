'use client';

import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { FlowNode, NodeType } from '../../types';
import {
  GitBranch,
  Play,
  Plus,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
  Bot,
  UserCheck,
  MessageSquare,
  Clock,
  Tag,
  Globe,
  HelpCircle,
  X,
  Send,
  CheckCircle2,
  Sliders,
  ChevronRight
} from 'lucide-react';

export const ChatbotBuilder: React.FC = () => {
  const {
    chatbotNodes,
    chatbotConnections,
    updateNodeData,
    updateNodePosition,
    addChatbotNode,
    deleteChatbotNode,
    addToast
  } = useApp();

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(chatbotNodes[0]?.id || null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isPublished, setIsPublished] = useState<boolean>(true);
  const [showTestModal, setShowTestModal] = useState<boolean>(false);

  // Test Simulator State
  const [testChatMessages, setTestChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; buttons?: string[] }>>([
    { sender: 'bot', text: 'Hello! 👋 Welcome to Apex Retail. How can our team assist you today?', buttons: ['Track My Order', 'Product Catalog', 'Talk to Agent'] }
  ]);
  const [testInputText, setTestInputText] = useState('');

  const selectedNode = chatbotNodes.find(n => n.id === selectedNodeId);

  // Dragging node state
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const dragStartRef = useRef<{ startX: number; startY: number; nodeX: number; nodeY: number } | null>(null);

  const nodePalette: { type: NodeType; title: string; desc: string; icon: React.ReactNode }[] = [
    { type: 'trigger', title: 'Trigger Event', desc: 'Starts flow on keyword or inbound message', icon: <Play className="w-4 h-4 text-emerald-500" /> },
    { type: 'text', title: 'Text Message', desc: 'Send automated text reply', icon: <MessageSquare className="w-4 h-4 text-blue-500" /> },
    { type: 'buttons', title: 'Interactive Buttons', desc: 'Present up to 3 quick action buttons', icon: <Sliders className="w-4 h-4 text-purple-500" /> },
    { type: 'ai_agent', title: 'AI Copilot Agent', desc: 'Hand over conversation to AI resolution', icon: <Sparkles className="w-4 h-4 text-amber-500" /> },
    { type: 'assign_agent', title: 'Route to Human', desc: 'Assign to agent or team queue', icon: <UserCheck className="w-4 h-4 text-emerald-600" /> },
    { type: 'condition', title: 'Branch Condition', desc: 'Route based on contact tag or order status', icon: <GitBranch className="w-4 h-4 text-indigo-500" /> },
    { type: 'delay', title: 'Wait Delay', desc: 'Pause workflow before next step', icon: <Clock className="w-4 h-4 text-neutral-500" /> },
    { type: 'tag_contact', title: 'Tag Contact', desc: 'Add or update CRM contact tags', icon: <Tag className="w-4 h-4 text-rose-500" /> },
    { type: 'http_request', title: 'API / Webhook', desc: 'Trigger external REST API request', icon: <Globe className="w-4 h-4 text-cyan-500" /> }
  ];

  const handleMouseDown = (e: React.MouseEvent, node: FlowNode) => {
    setDraggingNodeId(node.id);
    setSelectedNodeId(node.id);
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      nodeX: node.x,
      nodeY: node.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingNodeId || !dragStartRef.current) return;
    const dx = (e.clientX - dragStartRef.current.startX) / zoomLevel;
    const dy = (e.clientY - dragStartRef.current.startY) / zoomLevel;
    updateNodePosition(draggingNodeId, Math.max(20, dragStartRef.current.nodeX + dx), Math.max(20, dragStartRef.current.nodeY + dy));
  };

  const handleMouseUp = () => {
    setDraggingNodeId(null);
    dragStartRef.current = null;
  };

  const handleTestSend = (userText: string) => {
    if (!userText.trim()) return;

    setTestChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setTestInputText('');

    setTimeout(() => {
      if (userText.toLowerCase().includes('track') || userText.toLowerCase().includes('order')) {
        setTestChatMessages(prev => [
          ...prev,
          { sender: 'bot', text: 'Please enter your 8-digit order number (e.g. APX-9821) to check delivery tracking.' }
        ]);
      } else if (userText.toLowerCase().includes('catalog') || userText.toLowerCase().includes('product')) {
        setTestChatMessages(prev => [
          ...prev,
          {
            sender: 'bot',
            text: 'Here are our top featured items:\n• Titan Apex Chrono Smartwatch - ₹4,999\n• AeroPods Pro ANC - ₹2,499\n• Nomad Shield Backpack - ₹3,299',
            buttons: ['Buy Smartwatch', 'Talk to Agent']
          }
        ]);
      } else {
        setTestChatMessages(prev => [
          ...prev,
          { sender: 'bot', text: 'Connecting you with Rahul Sharma from customer support. One moment please...' }
        ]);
      }
    }, 600);
  };

  return (
    <div className="h-[calc(100vh-6.5rem)] flex flex-col bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-xs relative">
      {/* Top Toolbar */}
      <div className="h-14 px-4 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-emerald-600" />
            <h1 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
              Welcome Automation & Support Flow
            </h1>
          </div>
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
              isPublished
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
            }`}
          >
            {isPublished ? '● Published & Active' : '○ Draft'}
          </span>
        </div>

        {/* Canvas Controls & Test Flow */}
        <div className="flex items-center gap-2">
          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
            <button
              onClick={() => setZoomLevel(prev => Math.max(0.6, prev - 0.1))}
              className="p-1 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono px-1 font-semibold tabular-nums text-neutral-600 dark:text-neutral-300">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel(prev => Math.min(1.4, prev + 0.1))}
              className="p-1 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              title="Reset View"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Test Flow */}
          <button
            onClick={() => setShowTestModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 rounded-xl transition-colors"
          >
            <Play className="w-3.5 h-3.5 text-emerald-600" />
            <span>Test Flow Simulator</span>
          </button>

          {/* Publish Toggle */}
          <button
            onClick={() => {
              setIsPublished(!isPublished);
              addToast(
                !isPublished ? 'Workflow published to live WhatsApp number' : 'Workflow saved as Draft',
                undefined,
                !isPublished ? 'success' : 'info'
              );
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isPublished ? 'Update Flow' : 'Publish Flow'}</span>
          </button>
        </div>
      </div>

      {/* Main Builder Canvas & Panels */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* LEFT PANEL: NODE PALETTE */}
        <div className="w-64 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col z-10 shrink-0">
          <div className="p-3 border-b border-neutral-200 dark:border-neutral-800">
            <h2 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
              Workflow Building Blocks
            </h2>
            <p className="text-[11px] text-neutral-500 mt-0.5">Click to append node to canvas</p>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
            {nodePalette.map(item => (
              <button
                key={item.type}
                onClick={() => addChatbotNode(item.type, item.title, 500, 200)}
                className="w-full flex items-start gap-2.5 p-2 rounded-xl border border-neutral-100 dark:border-neutral-800/80 hover:border-emerald-500 hover:bg-emerald-50/20 dark:hover:bg-neutral-800 text-left transition-all group"
              >
                <div className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 shrink-0 mt-0.5">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 transition-colors">
                    {item.title}
                  </p>
                  <p className="text-[10px] text-neutral-400 line-clamp-1">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CENTER: INFINITE CANVAS */}
        <div
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="flex-1 h-full relative overflow-auto bg-neutral-50/80 dark:bg-neutral-950 select-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(156,163,175,0.2) 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        >
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {chatbotConnections.map(conn => {
              const srcNode = chatbotNodes.find(n => n.id === conn.sourceNodeId);
              const tgtNode = chatbotNodes.find(n => n.id === conn.targetNodeId);
              if (!srcNode || !tgtNode) return null;

              const x1 = srcNode.x + 220;
              const y1 = srcNode.y + 40;
              const x2 = tgtNode.x;
              const y2 = tgtNode.y + 40;
              const dx = (x2 - x1) * 0.5;

              return (
                <path
                  key={conn.id}
                  d={`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
                  stroke="#10b981"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="4 2"
                />
              );
            })}
          </svg>

          {/* Render Flow Nodes */}
          <div
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: '0 0'
            }}
            className="w-[3000px] h-[2000px] relative"
          >
            {chatbotNodes.map(node => {
              const isSelected = selectedNodeId === node.id;

              return (
                <div
                  key={node.id}
                  onMouseDown={e => handleMouseDown(e, node)}
                  style={{
                    left: `${node.x}px`,
                    top: `${node.y}px`
                  }}
                  className={`absolute w-60 rounded-2xl bg-white dark:bg-neutral-900 border transition-shadow cursor-move z-10 ${
                    isSelected
                      ? 'border-emerald-500 shadow-lg shadow-emerald-500/10 ring-2 ring-emerald-500/20'
                      : 'border-neutral-200 dark:border-neutral-800 shadow-xs hover:border-neutral-400'
                  }`}
                >
                  {/* Node Header */}
                  <div className="p-3 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-800/40 rounded-t-2xl">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                        {node.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase">
                      {node.type}
                    </span>
                  </div>

                  {/* Node Content Preview */}
                  <div className="p-3 text-xs text-neutral-600 dark:text-neutral-400 space-y-2">
                    {node.data.message && (
                      <p className="line-clamp-2 leading-relaxed bg-neutral-50 dark:bg-neutral-800/60 p-2 rounded-lg text-[11px]">
                        "{node.data.message}"
                      </p>
                    )}

                    {node.data.buttons && (
                      <div className="space-y-1">
                        {node.data.buttons.map((btn, i) => (
                          <div
                            key={i}
                            className="p-1.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-[10px] font-semibold text-emerald-600 flex items-center justify-between"
                          >
                            <span>{btn}</span>
                            <ChevronRight className="w-3 h-3 text-neutral-400" />
                          </div>
                        ))}
                      </div>
                    )}

                    {node.data.prompt && (
                      <p className="line-clamp-2 text-[10px] text-amber-600 bg-amber-50 dark:bg-amber-950/40 p-1.5 rounded">
                        AI Prompt: {node.data.prompt}
                      </p>
                    )}

                    {node.data.agentName && (
                      <div className="text-[11px] font-medium text-emerald-600">
                        Assigned to: {node.data.agentName}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL: SELECTED NODE INSPECTOR */}
        {selectedNode && (
          <div className="w-72 border-l border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col z-10 shrink-0">
            <div className="p-3.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                  Node Inspector
                </h3>
                <p className="text-[10px] text-neutral-400">{selectedNode.title}</p>
              </div>
              <button
                onClick={() => deleteChatbotNode(selectedNode.id)}
                className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg"
                title="Delete Node"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Node Title
                </label>
                <input
                  type="text"
                  value={selectedNode.title}
                  onChange={e => {
                    // Update title
                    useApp().chatbotNodes.forEach(n => {
                      if (n.id === selectedNode.id) n.title = e.target.value;
                    });
                  }}
                  className="w-full px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none"
                />
              </div>

              {(selectedNode.type === 'text' || selectedNode.type === 'buttons') && (
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Message Body
                  </label>
                  <textarea
                    rows={4}
                    value={selectedNode.data.message || ''}
                    onChange={e => updateNodeData(selectedNode.id, { message: e.target.value })}
                    className="w-full px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none resize-none leading-relaxed"
                  />
                </div>
              )}

              {selectedNode.type === 'buttons' && (
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Buttons List (Max 3)
                  </label>
                  <div className="space-y-1.5">
                    {selectedNode.data.buttons?.map((btn, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={btn}
                          onChange={e => {
                            const newButtons = [...(selectedNode.data.buttons || [])];
                            newButtons[idx] = e.target.value;
                            updateNodeData(selectedNode.id, { buttons: newButtons });
                          }}
                          className="flex-1 px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedNode.type === 'ai_agent' && (
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    AI Specialist System Prompt
                  </label>
                  <textarea
                    rows={4}
                    value={selectedNode.data.prompt || ''}
                    onChange={e => updateNodeData(selectedNode.id, { prompt: e.target.value })}
                    className="w-full px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none resize-none"
                  />
                </div>
              )}

              {selectedNode.type === 'assign_agent' && (
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Target Routing Queue
                  </label>
                  <select
                    value={selectedNode.data.agentName || 'Support Queue'}
                    onChange={e => updateNodeData(selectedNode.id, { agentName: e.target.value })}
                    className="w-full px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg outline-none"
                  >
                    <option value="Support Queue (Round-Robin)">Support Queue (Round-Robin)</option>
                    <option value="Sales VIP Priority">Sales VIP Priority</option>
                    <option value="Rahul Sharma">Rahul Sharma (Admin)</option>
                    <option value="Sara Khan">Sara Khan (Agent)</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Test Flow Phone Simulator Modal */}
      {showTestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden flex flex-col h-[600px]">
            {/* Phone Header */}
            <div className="p-3 bg-emerald-700 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white text-emerald-700 font-bold text-xs flex items-center justify-center">
                  OF
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight">Apex Retail Simulator</p>
                  <p className="text-[10px] text-emerald-200">Interactive Bot Testing</p>
                </div>
              </div>
              <button
                onClick={() => setShowTestModal(false)}
                className="p-1 rounded text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Test Chat Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5 text-xs bg-neutral-100 dark:bg-neutral-950">
              {testChatMessages.map((m, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-2.5 rounded-2xl shadow-2xs ${
                      m.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-xs'
                        : 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-700 rounded-tl-xs'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    {m.buttons && (
                      <div className="mt-2 space-y-1">
                        {m.buttons.map((b, bi) => (
                          <button
                            key={bi}
                            onClick={() => handleTestSend(b)}
                            className="w-full p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold text-[11px] hover:bg-emerald-100 text-center"
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Test Input */}
            <div className="p-2.5 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
              <input
                type="text"
                value={testInputText}
                onChange={e => setTestInputText(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleTestSend(testInputText);
                }}
                placeholder="Type reply to test bot..."
                className="flex-1 px-3 py-1.5 text-xs bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
              />
              <button
                onClick={() => handleTestSend(testInputText)}
                className="p-2 bg-emerald-600 text-white rounded-xl"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};