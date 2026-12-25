import mongoose, { Schema } from 'mongoose';

const Mixed = Schema.Types.Mixed;

// ---------- Contact (CRM) ----------
const ActivitySchema = new Schema(
  {
    type: {
      type: String,
      enum: ['message_sent', 'message_received', 'campaign_sent', 'tag_added', 'stage_changed', 'note_added'],
    },
    title: String,
    timestamp: String,
    description: String,
  },
  { _id: false },
);

const ContactSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true, index: true },
    phone: { type: String, required: true, index: true },
    email: { type: String, index: true },
    tags: { type: [String], default: [] },
    stage: {
      type: String,
      enum: ['Lead', 'Prospect', 'Customer', 'VIP', 'Churned'],
      default: 'Lead',
    },
    lastContact: String,
    company: String,
    orderCount: { type: Number, default: 0 },
    lifetimeValue: { type: Number, default: 0 },
    assignedAgent: String,
    notes: String,
    activities: { type: [ActivitySchema], default: [] },
    customFields: { type: Map, of: String, default: {} },
  },
  { timestamps: true },
);

// ---------- Shared inbox ----------
const ConversationSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    contactId: { type: String, index: true },
    contactName: { type: String, index: true },
    contactPhone: String,
    avatar: String,
    lastMessage: String,
    lastMessageTime: String,
    unreadCount: { type: Number, default: 0 },
    status: { type: String, enum: ['open', 'pending', 'resolved', 'bot_handled', 'closed'], default: 'open', index: true },
    windowExpiresAt: Date,
    notes: {
      type: [{ authorId: String, authorName: String, text: String, createdAt: Date }],
      default: [],
    },
    assignedAgentId: String,
    assignedAgentName: String,
    team: { type: String, default: 'Support' },
    tags: { type: [String], default: [] },
  },
  { timestamps: true },
);

const MessageSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    conversationId: { type: String, required: true, index: true },
    direction: { type: String, enum: ['inbound', 'outbound'], index: true },
    waMessageId: { type: String, index: true },
    conversationCategory: { type: String, enum: ['marketing', 'utility', 'auth', 'service'] },
    sender: {
      type: String,
      enum: ['customer', 'agent', 'bot', 'system', 'note'],
      required: true,
    },
    text: { type: String, required: true },
    timestamp: String,
    status: { type: String, enum: ['sent', 'delivered', 'read', 'failed'] },
    mediaType: {
      type: String,
      enum: ['text', 'image', 'document', 'audio', 'product', 'template'],
      default: 'text',
    },
    mediaUrl: String,
    mediaName: String,
    productData: Mixed,
    templateData: Mixed,
    isPrivateNote: { type: Boolean, default: false },
    authorName: String,
  },
  { timestamps: true },
);

// ---------- Team ----------
const AgentSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    avatar: String,
    role: { type: String, enum: ['Admin', 'Agent', 'Viewer'], default: 'Agent' },
    status: { type: String, enum: ['online', 'busy', 'offline'], default: 'offline' },
    conversationsCount: { type: Number, default: 0 },
    avgResponseTime: String,
    resolvedCount: { type: Number, default: 0 },
    csat: { type: Number, default: 5 },
  },
  { timestamps: true },
);

// ---------- Campaigns + templates ----------
const CampaignSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true, index: true },
    templateId: String,
    templateName: String,
    status: {
      type: String,
      enum: ['Completed', 'Running', 'Scheduled', 'Draft'],
      default: 'Draft',
      index: true,
    },
    audienceFilter: String,
    recipientsCount: { type: Number, default: 0 },
    sentCount: { type: Number, default: 0 },
    deliveredCount: { type: Number, default: 0 },
    readCount: { type: Number, default: 0 },
    repliedCount: { type: Number, default: 0 },
    scheduledTime: String,
    scheduledAt: Date,
    stats: {
      type: { sent: Number, delivered: Number, read: Number, failed: Number },
      default: { sent: 0, delivered: 0, read: 0, failed: 0 },
    },
    metaCost: { type: Number, default: 0 },
    platformCost: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const TemplateButtonSchema = new Schema(
  {
    type: { type: String, enum: ['QUICK_REPLY', 'URL', 'PHONE_NUMBER'] },
    text: String,
    value: String,
  },
  { _id: false },
);

const WhatsAppTemplateSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true, unique: true, index: true },
    category: { type: String, enum: ['Marketing', 'Utility', 'Authentication'] },
    status: {
      type: String,
      enum: ['Approved', 'Pending', 'Rejected', 'Draft'],
      default: 'Draft',
      index: true,
    },
    language: { type: String, default: 'en' },
    headerType: { type: String, enum: ['NONE', 'TEXT', 'IMAGE', 'DOCUMENT'] },
    headerText: String,
    body: { type: String, required: true },
    footer: String,
    buttons: { type: [TemplateButtonSchema], default: [] },
  },
  { timestamps: true },
);

// ---------- Chatbot flow builder ----------
const FlowNodeSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    type: {
      type: String,
      enum: [
        'trigger', 'text', 'image', 'buttons', 'list', 'ask_question',
        'condition', 'delay', 'tag_contact', 'assign_agent',
        'http_request', 'ai_agent', 'end',
      ],
      required: true,
    },
    title: { type: String, required: true },
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },
    data: { type: Mixed, default: {} },
  },
  { timestamps: true },
);

const FlowConnectionSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    sourceNodeId: { type: String, required: true, index: true },
    targetNodeId: { type: String, required: true, index: true },
    sourceHandle: String,
  },
  { timestamps: true },
);

// ---------- Catalog ----------
const ProductSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    sku: { type: String, required: true, unique: true, index: true },
    inventory: { type: Number, default: 0 },
    category: { type: String, index: true },
    status: { type: String, enum: ['In Stock', 'Low Stock', 'Out of Stock'], default: 'In Stock' },
    image: String,
    description: String,
  },
  { timestamps: true },
);

// ---------- Misc ----------
const IntegrationSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true, unique: true },
    description: String,
    icon: String,
    category: { type: String, enum: ['Communication', 'E-commerce', 'CRM', 'Productivity', 'Payments'] },
    connected: { type: Boolean, default: false },
    lastSync: String,
    config: Mixed,
  },
  { timestamps: true },
);

const WorkspaceSchema = new Schema(
  {
    name: { type: String, required: true },
    phoneNumber: String,
    wabaId: String,
    plan: { type: String, enum: ['Growth', 'Pro', 'Enterprise'], default: 'Growth' },
    status: { type: String, enum: ['Connected', 'Pending', 'Disconnected'], default: 'Pending' },
    qualityRating: { type: String, enum: ['High', 'Medium', 'Low'], default: 'High' },
  },
  { timestamps: true },
);

const TenantSchema = new Schema(
  {
    name: { type: String, required: true, index: true },
    plan: { type: String, enum: ['Free', 'Growth', 'Pro', 'Enterprise'], default: 'Free' },
    usersCount: { type: Number, default: 1 },
    whatsappStatus: {
      type: String,
      enum: ['Connected', 'Restricted', 'Disconnected'],
      default: 'Disconnected',
    },
    phoneNumber: String,
    wabaId: String,
    messagesSent: { type: Number, default: 0 },
    aiRequests: { type: Number, default: 0 },
    mrr: { type: Number, default: 0 },
    status: { type: String, enum: ['Active', 'Suspended', 'Trial'], default: 'Trial' },
    joinedDate: String,
    qualityRating: { type: String, enum: ['High', 'Medium', 'Low'], default: 'High' },
    ownerEmail: String,
  },
  { timestamps: true },
);

const AuditLogSchema = new Schema(
  {
    adminName: String,
    action: { type: String, index: true },
    targetBusiness: String,
    ipAddress: String,
    details: String,
    level: { type: String, enum: ['info', 'warning', 'critical'], default: 'info' },
  },
  { timestamps: true },
);

const QuickReplySchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    shortcut: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true },
);

// Singleton AI agent config — only one document (key='singleton')
// Singleton AI agent config — one document per business (unique businessId)
const AIAgentConfigSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true, unique: true, sparse: true },
    enabled: { type: Boolean, default: true },
    personality: {
      type: String,
      enum: ['Professional', 'Friendly', 'Technical', 'Empathetic'],
      default: 'Professional',
    },
    responseLength: { type: String, enum: ['Short', 'Balanced', 'Detailed'], default: 'Balanced' },
    language: { type: String, enum: ['Auto detect', 'English', 'Spanish', 'Hindi'], default: 'Auto detect' },
    escalateUncertain: { type: Boolean, default: true },
    confidenceThreshold: { type: Number, default: 0.7 },
    websiteUrl: String,
    lastSyncedWebsite: String,
    faqs: { type: [{ question: String, answer: String }], default: [] },
    documents: {
      type: [{ name: String, size: String, uploadedAt: String, status: String }],
      default: [],
    },
    manualKnowledge: { type: String, default: '' },
  },
  { timestamps: true },
);

export const Contact = mongoose.model('Contact', ContactSchema);
export const Conversation = mongoose.model('Conversation', ConversationSchema);
export const Message = mongoose.model('Message', MessageSchema);
export const Agent = mongoose.model('Agent', AgentSchema);
export const Campaign = mongoose.model('Campaign', CampaignSchema);
export const WhatsAppTemplate = mongoose.model('WhatsAppTemplate', WhatsAppTemplateSchema);
export const FlowNode = mongoose.model('FlowNode', FlowNodeSchema);
export const FlowConnection = mongoose.model('FlowConnection', FlowConnectionSchema);
export const Product = mongoose.model('Product', ProductSchema);
export const Integration = mongoose.model('Integration', IntegrationSchema);
export const Workspace = mongoose.model('Workspace', WorkspaceSchema);
export const Tenant = mongoose.model('Tenant', TenantSchema);
export const AuditLog = mongoose.model('AuditLog', AuditLogSchema);
export const QuickReply = mongoose.model('QuickReply', QuickReplySchema);
export const AIAgentConfig = mongoose.model('AIAgentConfig', AIAgentConfigSchema);

// ---------- Multi-tenancy: businesses + users ----------
const BusinessSchema = new Schema(
  {
    name: { type: String, required: true, index: true },
    whatsappNumber: String,
    wabaId: String,
    phoneNumberId: { type: String, index: true },
    // TODO: encrypt at rest before production use
    accessToken: String,
    plan: { type: String, enum: ['free', 'growth', 'pro'], default: 'free' },
    connectedApps: { type: [Mixed], default: [] },
  },
  { timestamps: true },
);

const UserSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'agent', 'viewer'], default: 'agent' },
    workingHours: Mixed,
  },
  { timestamps: true },
);

export const Business = mongoose.model('Business', BusinessSchema);
export const User = mongoose.model('User', UserSchema);

// ---------- Chatbot flows (unified doc per spec: triggers + embedded definition) ----------
const BotFlowSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    name: { type: String, required: true, index: true },
    triggerKeywords: { type: [String], default: [] },
    isActive: { type: Boolean, default: true, index: true },
    useAiFallback: { type: Boolean, default: false },
    flowDefinition: {
      type: Mixed,
      default: { nodes: [] },
    },
  },
  { timestamps: true },
);

// ---------- AI knowledge base (docs/FAQs/URLs for agent training) ----------
const KnowledgeBaseSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    sourceType: { type: String, enum: ['faq', 'doc_upload', 'url'], required: true },
    content: { type: String, required: true },
    embeddingVector: { type: [Number], default: [] },
  },
  { timestamps: true },
);

// ---------- Campaign recipients (separate collection for large sends) ----------
const CampaignRecipientSchema = new Schema(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', index: true },
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true, index: true },
    contactId: { type: String, index: true },
    status: {
      type: String,
      enum: ['queued', 'sent', 'delivered', 'read', 'failed'],
      default: 'queued',
      index: true,
    },
    sentAt: Date,
  },
  { timestamps: true },
);

export const BotFlow = mongoose.model('BotFlow', BotFlowSchema);
export const KnowledgeBase = mongoose.model('KnowledgeBase', KnowledgeBaseSchema);
export const CampaignRecipient = mongoose.model('CampaignRecipient', CampaignRecipientSchema);
