import { Router } from 'express';
import {
  AIAgentConfig,
  Agent,
  AuditLog,
  Campaign,
  Contact,
  Conversation,
  FlowConnection,
  FlowNode,
  Integration,
  Message,
  Product,
  QuickReply,
  Tenant,
  WhatsAppTemplate,
  Workspace,
} from './models.js';
import { createCrudRouter } from './utils/crud.js';
import { authRouter } from './authRoutes.js';
import {
  analyticsRouter,
  botFlowRouter,
  businessRouter,
  campaignExtraRouter,
  catalogRouter,
  contactExtraRouter,
  conversationExtraRouter,
  knowledgeRouter,
} from './extended.js';
import { requireAuth } from './auth.js';
import type { AuthPayload } from './auth.js';

export const apiRouter = Router();

// --- Auth (signup creates business + admin, login, me) ---
apiRouter.use('/auth', authRouter);

// --- Own business + WhatsApp connection + integrations ---
apiRouter.use('/business', businessRouter);

// --- CRM / inbox (tenant-scoped: callers only see their own business data) ---
apiRouter.use(
  '/contacts',
  createCrudRouter(Contact, { searchFields: ['name', 'phone', 'email', 'company'], businessScoped: true }),
);
apiRouter.use(
  '/conversations',
  createCrudRouter(Conversation, { searchFields: ['contactName', 'contactPhone', 'lastMessage'], businessScoped: true }),
);
apiRouter.use(
  '/messages',
  createCrudRouter(Message, { searchFields: ['text', 'conversationId'], businessScoped: true }),
);

// Nested: /api/conversations/:id/messages (tenant-scoped)
const nestedMessages = Router({ mergeParams: true });
nestedMessages.use(requireAuth);
nestedMessages.get('/', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const conv = await Conversation.findOne({ _id: String(req.params.id), businessId: auth.businessId });
    if (!conv) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const items = await Message.find({ conversationId: String(req.params.id) }).sort('createdAt');
    res.json({ data: items });
  } catch (err) {
    next(err);
  }
});
nestedMessages.post('/', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const conv = await Conversation.findOne({ _id: String(req.params.id), businessId: auth.businessId });
    if (!conv) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const item = await Message.create({ ...req.body, conversationId: String(req.params.id), businessId: auth.businessId });
    await Conversation.findByIdAndUpdate(String(req.params.id), {
      lastMessage: item.text,
      lastMessageTime: new Date().toISOString(),
    });
    res.status(201).json({ data: item });
  } catch (err) {
    next(err);
  }
});
apiRouter.use('/conversations/:id/messages', nestedMessages);
apiRouter.use('/conversations', conversationExtraRouter);
apiRouter.use('/contacts', contactExtraRouter);
apiRouter.use('/campaigns', campaignExtraRouter);
apiRouter.use('/bot-flows', botFlowRouter);
apiRouter.use('/knowledge-base', knowledgeRouter);
apiRouter.use('/catalog', catalogRouter);
apiRouter.use('/analytics', analyticsRouter);

// --- Team / agents ---
apiRouter.use('/agents', createCrudRouter(Agent, { searchFields: ['name', 'email'], businessScoped: true }));

// --- Campaigns + templates ---
apiRouter.use('/campaigns', createCrudRouter(Campaign, { searchFields: ['name', 'templateName'], businessScoped: true }));
apiRouter.use(
  '/templates',
  createCrudRouter(WhatsAppTemplate, { searchFields: ['name', 'body'], businessScoped: true }),
);

// --- Chatbot flow builder ---
apiRouter.use('/flow-nodes', createCrudRouter(FlowNode, { searchFields: ['title', 'type'], businessScoped: true }));
apiRouter.use('/flow-connections', createCrudRouter(FlowConnection, { businessScoped: true }));

// --- Catalog ---
apiRouter.use(
  '/products',
  createCrudRouter(Product, { searchFields: ['name', 'sku', 'category'], businessScoped: true }),
);

// --- Misc resources ---
apiRouter.use('/integrations', createCrudRouter(Integration, { searchFields: ['name'], businessScoped: true }));
apiRouter.use('/workspaces', createCrudRouter(Workspace, { searchFields: ['name', 'phoneNumber'] }));
apiRouter.use('/tenants', createCrudRouter(Tenant, { searchFields: ['name', 'ownerEmail'] }));
apiRouter.use('/audit-logs', createCrudRouter(AuditLog, { searchFields: ['action', 'targetBusiness'] }));
apiRouter.use('/quick-replies', createCrudRouter(QuickReply, { searchFields: ['title', 'shortcut'], businessScoped: true }));

// --- AI agent config (one per business) ---
const aiAgent = Router();
aiAgent.use(requireAuth);
aiAgent.get('/', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const doc =
      (await AIAgentConfig.findOne({ businessId: auth.businessId })) ??
      (await AIAgentConfig.create({ businessId: auth.businessId }));
    res.json({ data: doc });
  } catch (err) {
    next(err);
  }
});
aiAgent.patch('/', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const body = { ...(req.body ?? {}) };
    delete body.businessId;
    delete body.key;
    const doc = await AIAgentConfig.findOneAndUpdate(
      { businessId: auth.businessId },
      { ...body, businessId: auth.businessId },
      { new: true, upsert: true, runValidators: true },
    );
    res.json({ data: doc });
  } catch (err) {
    next(err);
  }
});
apiRouter.use('/ai-agent', aiAgent);
