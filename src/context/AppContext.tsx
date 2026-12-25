'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ViewMode,
  CustomerRoute,
  AdminRoute,
  Workspace,
  Contact,
  Conversation,
  Message,
  Agent,
  Campaign,
  WhatsAppTemplate,
  FlowNode,
  FlowConnection,
  Product,
  AIAgentConfig,
  Integration,
  BusinessTenant,
  AuditLog,
  ToastMessage,
  ConversationStatus,
  MessageStatus
} from '../types';

import {
  initialWorkspaces,
  initialAgents,
  initialProducts,
  initialContacts,
  initialConversations,
  initialMessages,
  initialCampaigns,
  initialTemplates,
  initialChatbotNodes,
  initialChatbotConnections,
  initialAIAgentConfig,
  initialIntegrations,
  initialSuperAdminTenants,
  initialAuditLogs
} from '../data/mockData';

interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  isDestructive?: boolean;
  onConfirm: () => void;
}

interface AppContextType {
  // Navigation & Theme
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  customerRoute: CustomerRoute;
  setCustomerRoute: (route: CustomerRoute) => void;
  adminRoute: AdminRoute;
  setAdminRoute: (route: AdminRoute) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Workspace
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  setActiveWorkspace: (ws: Workspace) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;

  // Confirm Modal
  confirmDialog: ConfirmDialogState;
  showConfirm: (title: string, message: string, onConfirm: () => void, isDestructive?: boolean, confirmLabel?: string) => void;
  closeConfirm: () => void;

  // Shared Inbox
  conversations: Conversation[];
  activeConversationId: string;
  setActiveConversationId: (id: string) => void;
  messages: Record<string, Message[]>;
  sendMessage: (
    conversationId: string,
    text: string,
    options?: {
      isPrivateNote?: boolean;
      mediaType?: 'text' | 'image' | 'document' | 'audio' | 'product' | 'template';
      mediaUrl?: string;
      mediaName?: string;
      productData?: any;
      templateData?: any;
    }
  ) => void;
  updateConversationStatus: (id: string, status: ConversationStatus) => void;
  assignConversationAgent: (conversationId: string, agentId: string, agentName: string) => void;
  assignConversationTeam: (conversationId: string, team: string) => void;

  // Contacts
  contacts: Contact[];
  addContact: (contact: Omit<Contact, 'id' | 'activities'>) => void;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  exportContactsCSV: () => void;

  // Campaigns
  campaigns: Campaign[];
  addCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'sentCount' | 'deliveredCount' | 'readCount' | 'repliedCount'>) => void;

  // Templates
  templates: WhatsAppTemplate[];
  addTemplate: (template: Omit<WhatsAppTemplate, 'id' | 'lastUpdated'>) => void;
  deleteTemplate: (id: string) => void;

  // Flow Builder
  chatbotNodes: FlowNode[];
  chatbotConnections: FlowConnection[];
  updateNodeData: (id: string, data: any) => void;
  updateNodePosition: (id: string, x: number, y: number) => void;
  addChatbotNode: (type: FlowNode['type'], title: string, x?: number, y?: number) => void;
  deleteChatbotNode: (id: string) => void;

  // AI Agent
  aiAgentConfig: AIAgentConfig;
  updateAIAgentConfig: (updates: Partial<AIAgentConfig>) => void;
  addFAQ: (question: string, answer: string) => void;
  deleteFAQ: (id: string) => void;

  // Catalog
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Integrations
  integrations: Integration[];
  toggleIntegration: (id: string) => void;

  // Team
  agents: Agent[];
  addTeamMember: (name: string, email: string, role: Agent['role']) => void;

  // Super Admin
  tenants: BusinessTenant[];
  suspendTenant: (id: string) => void;
  activateTenant: (id: string) => void;
  updateTenantPlan: (id: string, plan: BusinessTenant['plan']) => void;
  impersonateTenant: (tenant: BusinessTenant) => void;
  auditLogs: AuditLog[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & Theme
  const [viewMode, setViewMode] = useState<ViewMode>('customer');
  const [customerRoute, setCustomerRoute] = useState<CustomerRoute>('dashboard');
  const [adminRoute, setAdminRoute] = useState<AdminRoute>('admin-overview');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Workspaces
  const [workspaces, setWorkspaces] = useState<Workspace[]>(initialWorkspaces);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace>(initialWorkspaces[0]);

  // Data states
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState<string>('conv-1');
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [templates, setTemplates] = useState<WhatsAppTemplate[]>(initialTemplates);
  const [chatbotNodes, setChatbotNodes] = useState<FlowNode[]>(initialChatbotNodes);
  const [chatbotConnections, setChatbotConnections] = useState<FlowConnection[]>(initialChatbotConnections);
  const [aiAgentConfig, setAiAgentConfig] = useState<AIAgentConfig>(initialAIAgentConfig);
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations);
  const [tenants, setTenants] = useState<BusinessTenant[]>(initialSuperAdminTenants);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Confirm Dialog
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Apply dark mode class to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const addToast = (title: string, description?: string, type: 'success' | 'error' | 'info' | 'warning' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const showConfirm = (
    title: string,
    message: string,
    onConfirm: () => void,
    isDestructive: boolean = false,
    confirmLabel?: string
  ) => {
    setConfirmDialog({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        onConfirm();
        closeConfirm();
      },
      isDestructive,
      confirmLabel
    });
  };

  const closeConfirm = () => {
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  // Inbox Handlers
  const sendMessage = (
    conversationId: string,
    text: string,
    options?: {
      isPrivateNote?: boolean;
      mediaType?: 'text' | 'image' | 'document' | 'audio' | 'product' | 'template';
      mediaUrl?: string;
      mediaName?: string;
      productData?: any;
      templateData?: any;
    }
  ) => {
    const isNote = options?.isPrivateNote ?? false;
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      sender: isNote ? 'note' : 'agent',
      text,
      timestamp: 'Just now',
      status: 'sent',
      isPrivateNote: isNote,
      authorName: 'Rahul Sharma',
      mediaType: options?.mediaType || 'text',
      mediaUrl: options?.mediaUrl,
      mediaName: options?.mediaName,
      productData: options?.productData,
      templateData: options?.templateData
    };

    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMessage]
    }));

    // Update conversation last message if not a private note
    if (!isNote) {
      setConversations(prev =>
        prev.map(c =>
          c.id === conversationId
            ? { ...c, lastMessage: text, lastMessageTime: 'Just now' }
            : c
        )
      );

      // Simulate delivery after 1s
      setTimeout(() => {
        setMessages(prev => {
          const list = prev[conversationId] || [];
          return {
            ...prev,
            [conversationId]: list.map(m =>
              m.id === newMessage.id ? { ...m, status: 'delivered' as MessageStatus } : m
            )
          };
        });
      }, 1000);
    }

    addToast(isNote ? 'Private internal note logged' : 'Message dispatched to WhatsApp', undefined, 'success');
  };

  const updateConversationStatus = (id: string, status: ConversationStatus) => {
    setConversations(prev =>
      prev.map(c => (c.id === id ? { ...c, status } : c))
    );
    addToast(`Conversation marked as ${status}`, undefined, 'info');
  };

  const assignConversationAgent = (conversationId: string, agentId: string, agentName: string) => {
    setConversations(prev =>
      prev.map(c =>
        c.id === conversationId
          ? { ...c, assignedAgentId: agentId, assignedAgentName: agentName }
          : c
      )
    );
    addToast(`Assigned conversation to ${agentName}`, undefined, 'info');
  };

  const assignConversationTeam = (conversationId: string, team: string) => {
    setConversations(prev =>
      prev.map(c =>
        c.id === conversationId ? { ...c, team } : c
      )
    );
    addToast(`Reassigned to ${team} team`, undefined, 'info');
  };

  // Contacts Handlers
  const addContact = (contactData: Omit<Contact, 'id' | 'activities'>) => {
    const newContact: Contact = {
      ...contactData,
      id: `cnt-${Date.now()}`,
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'tag_added',
          title: 'Contact created manually in CRM',
          timestamp: 'Just now'
        }
      ]
    };
    setContacts(prev => [newContact, ...prev]);
    addToast(`Contact ${contactData.name} added successfully`);
  };

  const updateContact = (id: string, updates: Partial<Contact>) => {
    setContacts(prev =>
      prev.map(c => (c.id === id ? { ...c, ...updates } : c))
    );
    addToast('Contact updated successfully');
  };

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    addToast('Contact deleted from database', undefined, 'info');
  };

  const exportContactsCSV = () => {
    const headers = ['Name', 'Phone', 'Email', 'Tags', 'Lifecycle Stage', 'Company', 'Order Count', 'LTV (INR)'];
    const rows = contacts.map(c => [
      `"${c.name}"`,
      `"${c.phone}"`,
      `"${c.email || ''}"`,
      `"${c.tags.join('; ')}"`,
      `"${c.stage}"`,
      `"${c.company || ''}"`,
      c.orderCount,
      c.lifetimeValue
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `apex_contacts_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Contacts CSV exported successfully', `${contacts.length} records generated`, 'success');
  };

  // Campaign Handlers
  const addCampaign = (campaignData: Omit<Campaign, 'id' | 'createdAt' | 'sentCount' | 'deliveredCount' | 'readCount' | 'repliedCount'>) => {
    const newCampaign: Campaign = {
      ...campaignData,
      id: `cmp-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      sentCount: campaignData.status === 'Running' || campaignData.status === 'Completed' ? campaignData.recipientsCount : 0,
      deliveredCount: campaignData.status === 'Running' || campaignData.status === 'Completed' ? Math.floor(campaignData.recipientsCount * 0.96) : 0,
      readCount: campaignData.status === 'Running' || campaignData.status === 'Completed' ? Math.floor(campaignData.recipientsCount * 0.84) : 0,
      repliedCount: campaignData.status === 'Running' || campaignData.status === 'Completed' ? Math.floor(campaignData.recipientsCount * 0.12) : 0
    };
    setCampaigns(prev => [newCampaign, ...prev]);
    addToast(`Campaign "${campaignData.name}" created`, `Queued to ${campaignData.recipientsCount.toLocaleString()} recipients`, 'success');
  };

  // Templates Handlers
  const addTemplate = (templateData: Omit<WhatsAppTemplate, 'id' | 'lastUpdated'>) => {
    const newTemplate: WhatsAppTemplate = {
      ...templateData,
      id: `tpl-${Date.now()}`,
      lastUpdated: new Date().toISOString().slice(0, 10)
    };
    setTemplates(prev => [newTemplate, ...prev]);
    addToast(`Template "${templateData.name}" submitted to Meta for approval`);
  };

  const deleteTemplate = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id));
    addToast('Template deleted');
  };

  // Chatbot Flow Handlers
  const updateNodeData = (id: string, data: any) => {
    setChatbotNodes(prev =>
      prev.map(node => (node.id === id ? { ...node, data: { ...node.data, ...data } } : node))
    );
  };

  const updateNodePosition = (id: string, x: number, y: number) => {
    setChatbotNodes(prev =>
      prev.map(node => (node.id === id ? { ...node, x, y } : node))
    );
  };

  const addChatbotNode = (type: FlowNode['type'], title: string, x = 600, y = 250) => {
    const newNode: FlowNode = {
      id: `node-${Date.now()}`,
      type,
      title,
      x,
      y,
      data: {
        message: type === 'text' ? 'New automated response' : undefined,
        buttons: type === 'buttons' ? ['Option 1', 'Option 2'] : undefined
      }
    };
    setChatbotNodes(prev => [...prev, newNode]);
    addToast(`Added ${title} node to workflow`, undefined, 'info');
  };

  const deleteChatbotNode = (id: string) => {
    setChatbotNodes(prev => prev.filter(n => n.id !== id));
    setChatbotConnections(prev => prev.filter(c => c.sourceNodeId !== id && c.targetNodeId !== id));
    addToast('Node removed from workflow');
  };

  // AI Agent Handlers
  const updateAIAgentConfig = (updates: Partial<AIAgentConfig>) => {
    setAiAgentConfig(prev => ({ ...prev, ...updates }));
    addToast('AI Agent configuration updated');
  };

  const addFAQ = (question: string, answer: string) => {
    const newFaq = { id: `faq-${Date.now()}`, question, answer };
    setAiAgentConfig(prev => ({
      ...prev,
      faqs: [...prev.faqs, newFaq]
    }));
    addToast('Knowledge base FAQ item added');
  };

  const deleteFAQ = (id: string) => {
    setAiAgentConfig(prev => ({
      ...prev,
      faqs: prev.faqs.filter(f => f.id !== id)
    }));
    addToast('FAQ removed');
  };

  // Catalog Handlers
  const addProduct = (prodData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...prodData,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [newProduct, ...prev]);
    addToast(`Product "${prodData.name}" added to catalog`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
    addToast('Product updated');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addToast('Product removed from catalog');
  };

  // Integrations Handlers
  const toggleIntegration = (id: string) => {
    setIntegrations(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              connected: !item.connected,
              lastSync: !item.connected ? 'Connected Just now' : undefined
            }
          : item
      )
    );
    const item = integrations.find(i => i.id === id);
    if (item) {
      addToast(
        item.connected ? `Disconnected ${item.name}` : `Successfully connected ${item.name}`,
        undefined,
        item.connected ? 'warning' : 'success'
      );
    }
  };

  // Team Handlers
  const addTeamMember = (name: string, email: string, role: Agent['role']) => {
    const newAgent: Agent = {
      id: `agent-${Date.now()}`,
      name,
      email,
      role,
      status: 'offline',
      conversationsCount: 0,
      avgResponseTime: 'N/A',
      resolvedCount: 0,
      csat: 5.0
    };
    setAgents(prev => [...prev, newAgent]);
    addToast(`Invitation sent to ${email} as ${role}`);
  };

  // Super Admin Handlers
  const suspendTenant = (id: string) => {
    setTenants(prev =>
      prev.map(t => (t.id === id ? { ...t, status: 'Suspended', whatsappStatus: 'Restricted' } : t))
    );
    const tenant = tenants.find(t => t.id === id);
    if (tenant) {
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        adminName: 'SaaS Super Admin (khubaib)',
        action: 'tenant.suspended',
        targetBusiness: tenant.name,
        ipAddress: '103.21.144.92',
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        details: `Tenant account explicitly suspended by super admin. Inbound/outbound traffic locked.`,
        level: 'critical'
      };
      setAuditLogs(prev => [newLog, ...prev]);
    }
    addToast('Tenant account suspended', 'Outbound WhatsApp routing disabled', 'error');
  };

  const activateTenant = (id: string) => {
    setTenants(prev =>
      prev.map(t => (t.id === id ? { ...t, status: 'Active', whatsappStatus: 'Connected' } : t))
    );
    const tenant = tenants.find(t => t.id === id);
    if (tenant) {
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        adminName: 'SaaS Super Admin (khubaib)',
        action: 'tenant.reactivated',
        targetBusiness: tenant.name,
        ipAddress: '103.21.144.92',
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        details: `Tenant account restored to Active standing.`,
        level: 'info'
      };
      setAuditLogs(prev => [newLog, ...prev]);
    }
    addToast('Tenant account reactivated', 'Full access restored', 'success');
  };

  const updateTenantPlan = (id: string, plan: BusinessTenant['plan']) => {
    setTenants(prev =>
      prev.map(t => (t.id === id ? { ...t, plan } : t))
    );
    addToast(`Subscription plan modified to ${plan}`);
  };

  const impersonateTenant = (tenant: BusinessTenant) => {
    // Switch to Customer view with this tenant
    const targetWs: Workspace = {
      id: tenant.id,
      name: tenant.name,
      phoneNumber: tenant.phoneNumber,
      wabaId: tenant.wabaId,
      plan: tenant.plan === 'Free' ? 'Growth' : tenant.plan,
      status: tenant.whatsappStatus === 'Connected' ? 'Connected' : 'Disconnected',
      qualityRating: tenant.qualityRating
    };
    setActiveWorkspace(targetWs);
    setViewMode('customer');
    setCustomerRoute('dashboard');
    addToast(`Now impersonating "${tenant.name}"`, 'Viewing customer portal as tenant owner', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        viewMode,
        setViewMode,
        customerRoute,
        setCustomerRoute,
        adminRoute,
        setAdminRoute,
        theme,
        toggleTheme,

        workspaces,
        activeWorkspace,
        setActiveWorkspace,

        toasts,
        addToast,
        removeToast,

        confirmDialog,
        showConfirm,
        closeConfirm,

        conversations,
        activeConversationId,
        setActiveConversationId,
        messages,
        sendMessage,
        updateConversationStatus,
        assignConversationAgent,
        assignConversationTeam,

        contacts,
        addContact,
        updateContact,
        deleteContact,
        exportContactsCSV,

        campaigns,
        addCampaign,

        templates,
        addTemplate,
        deleteTemplate,

        chatbotNodes,
        chatbotConnections,
        updateNodeData,
        updateNodePosition,
        addChatbotNode,
        deleteChatbotNode,

        aiAgentConfig,
        updateAIAgentConfig,
        addFAQ,
        deleteFAQ,

        products,
        addProduct,
        updateProduct,
        deleteProduct,

        integrations,
        toggleIntegration,

        agents,
        addTeamMember,

        tenants,
        suspendTenant,
        activateTenant,
        updateTenantPlan,
        impersonateTenant,
        auditLogs
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};