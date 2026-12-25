export type ViewMode = 'customer' | 'admin';

export type CustomerRoute =
  | 'dashboard'
  | 'inbox'
  | 'contacts'
  | 'campaigns'
  | 'chatbots'
  | 'ai-agent'
  | 'templates'
  | 'catalog'
  | 'integrations'
  | 'analytics'
  | 'team'
  | 'billing'
  | 'settings';

export type AdminRoute =
  | 'admin-overview'
  | 'admin-businesses'
  | 'admin-whatsapp'
  | 'admin-subscriptions'
  | 'admin-usage'
  | 'admin-ai-usage'
  | 'admin-system-health'
  | 'admin-audit-logs'
  | 'admin-settings';

export type LifecycleStage = 'Lead' | 'Prospect' | 'Customer' | 'VIP' | 'Churned';

export interface ActivityItem {
  id: string;
  type: 'message_sent' | 'message_received' | 'campaign_sent' | 'tag_added' | 'stage_changed' | 'note_added';
  title: string;
  timestamp: string;
  description?: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  tags: string[];
  stage: LifecycleStage;
  lastContact: string;
  company?: string;
  orderCount: number;
  lifetimeValue: number;
  assignedAgent?: string;
  notes?: string;
  activities: ActivityItem[];
  customFields: Record<string, string>;
}

export type MessageStatus = 'sent' | 'delivered' | 'read' | 'failed';
export type MessageSender = 'customer' | 'agent' | 'bot' | 'system' | 'note';

export interface Message {
  id: string;
  conversationId: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  status?: MessageStatus;
  mediaType?: 'text' | 'image' | 'document' | 'audio' | 'product' | 'template';
  mediaUrl?: string;
  mediaName?: string;
  productData?: {
    id: string;
    title: string;
    price: number;
    image: string;
  };
  templateData?: {
    name: string;
    category: string;
  };
  isPrivateNote?: boolean;
  authorName?: string;
}

export type ConversationStatus = 'open' | 'pending' | 'resolved';

export interface Conversation {
  id: string;
  contactId: string;
  contactName: string;
  contactPhone: string;
  avatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: ConversationStatus;
  assignedAgentId?: string;
  assignedAgentName?: string;
  team: string;
  tags: string[];
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'Admin' | 'Agent' | 'Viewer';
  status: 'online' | 'busy' | 'offline';
  conversationsCount: number;
  avgResponseTime: string;
  resolvedCount: number;
  csat: number;
}

export interface QuickReply {
  id: string;
  shortcut: string;
  title: string;
  message: string;
}

export type CampaignStatus = 'Completed' | 'Running' | 'Scheduled' | 'Draft';

export interface Campaign {
  id: string;
  name: string;
  templateId: string;
  templateName: string;
  status: CampaignStatus;
  audienceFilter: string;
  recipientsCount: number;
  sentCount: number;
  deliveredCount: number;
  readCount: number;
  repliedCount: number;
  scheduledTime?: string;
  createdAt: string;
  metaCost: number;
  platformCost: number;
}

export type TemplateCategory = 'Marketing' | 'Utility' | 'Authentication';
export type TemplateStatus = 'Approved' | 'Pending' | 'Rejected' | 'Draft';

export interface TemplateButton {
  type: 'QUICK_REPLY' | 'URL' | 'PHONE_NUMBER';
  text: string;
  value?: string;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  status: TemplateStatus;
  language: string;
  headerType?: 'NONE' | 'TEXT' | 'IMAGE' | 'DOCUMENT';
  headerText?: string;
  body: string;
  footer?: string;
  buttons: TemplateButton[];
  lastUpdated: string;
}

export type NodeType =
  | 'trigger'
  | 'text'
  | 'image'
  | 'buttons'
  | 'list'
  | 'ask_question'
  | 'condition'
  | 'delay'
  | 'tag_contact'
  | 'assign_agent'
  | 'http_request'
  | 'ai_agent'
  | 'end';

export interface FlowNode {
  id: string;
  type: NodeType;
  title: string;
  x: number;
  y: number;
  data: {
    message?: string;
    imageUrl?: string;
    buttons?: string[];
    options?: string[];
    variableName?: string;
    conditionField?: string;
    conditionOperator?: string;
    conditionValue?: string;
    delaySeconds?: number;
    tag?: string;
    agentName?: string;
    endpoint?: string;
    prompt?: string;
    [key: string]: any;
  };
}

export interface FlowConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  sourceHandle?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  sku: string;
  inventory: number;
  category: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  image: string;
  description: string;
}

export interface AIAgentConfig {
  enabled: boolean;
  personality: 'Professional' | 'Friendly' | 'Technical' | 'Empathetic';
  responseLength: 'Short' | 'Balanced' | 'Detailed';
  language: 'Auto detect' | 'English' | 'Spanish' | 'Hindi';
  escalateUncertain: boolean;
  confidenceThreshold: number;
  websiteUrl: string;
  lastSyncedWebsite?: string;
  faqs: Array<{ id: string; question: string; answer: string }>;
  documents: Array<{ id: string; name: string; size: string; uploadedAt: string; status: 'Ready' | 'Processing' }>;
  manualKnowledge: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'Communication' | 'E-commerce' | 'CRM' | 'Productivity' | 'Payments';
  connected: boolean;
  lastSync?: string;
  config?: Record<string, string>;
}

export interface Workspace {
  id: string;
  name: string;
  phoneNumber: string;
  wabaId: string;
  plan: 'Growth' | 'Pro' | 'Enterprise';
  status: 'Connected' | 'Pending' | 'Disconnected';
  qualityRating: 'High' | 'Medium' | 'Low';
}

export interface BusinessTenant {
  id: string;
  name: string;
  plan: 'Free' | 'Growth' | 'Pro' | 'Enterprise';
  usersCount: number;
  whatsappStatus: 'Connected' | 'Restricted' | 'Disconnected';
  phoneNumber: string;
  wabaId: string;
  messagesSent: number;
  aiRequests: number;
  mrr: number;
  status: 'Active' | 'Suspended' | 'Trial';
  joinedDate: string;
  qualityRating: 'High' | 'Medium' | 'Low';
  ownerEmail: string;
}

export interface SystemServiceHealth {
  name: string;
  status: 'Healthy' | 'Degraded' | 'Down';
  latency: string;
  uptime: string;
  details: string;
}

export interface AuditLog {
  id: string;
  adminName: string;
  action: string;
  targetBusiness: string;
  ipAddress: string;
  timestamp: string;
  details: string;
  level: 'info' | 'warning' | 'critical';
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}
