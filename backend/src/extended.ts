import { Router } from 'express';
import {
  BotFlow,
  Business,
  Campaign,
  CampaignRecipient,
  Contact,
  Conversation,
  KnowledgeBase,
  Message,
  User,
} from './models.js';
import { requireAuth } from './auth.js';
import type { AuthPayload } from './auth.js';
import { createCrudRouter } from './utils/crud.js';
import { sendTextMessage } from './whatsapp.js';

// ---------- Business (own business only) ----------
export const businessRouter = Router();
businessRouter.use(requireAuth);

businessRouter.get('/', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const business = await Business.findById(auth.businessId);
    if (!business) {
      res.status(404).json({ error: 'Business not found' });
      return;
    }
    res.json({ data: business });
  } catch (err) {
    next(err);
  }
});

businessRouter.patch('/', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const body = { ...(req.body ?? {}) };
    delete body.plan; // plan changes go through billing, not this endpoint
    const business = await Business.findByIdAndUpdate(auth.businessId, body, {
      new: true,
      runValidators: true,
    });
    res.json({ data: business });
  } catch (err) {
    next(err);
  }
});

/** POST /api/business/connect-whatsapp — { wabaId, phoneNumberId, accessToken, whatsappNumber } */
businessRouter.post('/connect-whatsapp', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const { wabaId, phoneNumberId, accessToken, whatsappNumber } = req.body ?? {};
    const business = await Business.findByIdAndUpdate(
      auth.businessId,
      { wabaId, phoneNumberId, accessToken, whatsappNumber },
      { new: true, runValidators: true },
    );
    res.json({ data: business });
  } catch (err) {
    next(err);
  }
});

/** POST /api/business/integrations/:type/connect — { credentials } */
businessRouter.post('/integrations/:type/connect', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const business = await Business.findById(auth.businessId);
    if (!business) {
      res.status(404).json({ error: 'Business not found' });
      return;
    }
    const apps = (business.connectedApps ?? []).filter(
      (a: any) => a?.type !== req.params.type,
    );
    apps.push({ type: req.params.type, credentials: req.body?.credentials ?? {}, connectedAt: new Date() });
    business.connectedApps = apps;
    await business.save();
    res.json({ data: business });
  } catch (err) {
    next(err);
  }
});

// ---------- Bot flows ----------
export const botFlowRouter = createCrudRouter(BotFlow, {
  searchFields: ['name'],
  businessScoped: true,
});

/** POST /api/bot-flows/:id/toggle — flip (or set) isActive */
botFlowRouter.post('/:id/toggle', requireAuth, async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const flow = await BotFlow.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!flow) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    flow.isActive = typeof req.body?.isActive === 'boolean' ? req.body.isActive : !flow.isActive;
    await flow.save();
    res.json({ data: flow });
  } catch (err) {
    next(err);
  }
});

// ---------- Knowledge base (AI agent training) ----------
export const knowledgeRouter = createCrudRouter(KnowledgeBase, {
  searchFields: ['content'],
  businessScoped: true,
});

// ---------- Contact extras: bulk import + tags ----------
export const contactExtraRouter = Router();
contactExtraRouter.use(requireAuth);

/** POST /api/contacts/import — { contacts: [{ name, phone, ... }] } */
contactExtraRouter.post('/import', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const rows = Array.isArray(req.body?.contacts) ? req.body.contacts : [];
    if (!rows.length) {
      res.status(400).json({ error: 'contacts array is required' });
      return;
    }
    const docs = rows
      .filter((c: any) => c?.phone)
      .map((c: any) => ({ ...c, businessId: auth.businessId, stage: c.stage ?? 'Lead' }));
    const inserted = await Contact.insertMany(docs, { ordered: false });
    res.status(201).json({ data: { inserted: inserted.length, skipped: rows.length - docs.length } });
  } catch (err) {
    next(err);
  }
});

/** POST /api/contacts/:id/tags — { add: [], remove: [] } */
contactExtraRouter.post('/:id/tags', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const contact = await Contact.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!contact) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const tags = new Set(contact.tags ?? []);
    for (const t of req.body?.add ?? []) tags.add(String(t));
    for (const t of req.body?.remove ?? []) tags.delete(String(t));
    contact.tags = [...tags];
    await contact.save();
    res.json({ data: contact });
  } catch (err) {
    next(err);
  }
});

// ---------- Conversation extras: reply, Copilot, notes ----------
export const conversationExtraRouter = Router();
conversationExtraRouter.use(requireAuth);

/** POST /api/conversations/:id/reply — { text } → sends via WhatsApp Cloud API */
conversationExtraRouter.post('/:id/reply', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const { text } = req.body ?? {};
    if (!text) {
      res.status(400).json({ error: 'text is required' });
      return;
    }
    const conv = await Conversation.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!conv) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const business = await Business.findById(auth.businessId);
    const agentUser = await User.findById(auth.sub);
    const send = await sendTextMessage(
      business?.accessToken,
      business?.phoneNumberId,
      conv.contactPhone ?? '',
      String(text),
    );
    const message = await Message.create({
      businessId: auth.businessId,
      conversationId: String(conv._id),
      direction: 'outbound',
      sender: 'agent',
      authorName: agentUser?.name,
      text: String(text),
      timestamp: new Date().toISOString(),
      status: send.ok ? 'sent' : 'failed',
      waMessageId: send.waMessageId,
    });
    conv.lastMessage = String(text);
    conv.lastMessageTime = new Date().toISOString();
    await conv.save();
    res.status(201).json({ data: { message, provider: send } });
  } catch (err) {
    next(err);
  }
});

/** POST /api/conversations/:id/suggest-reply — AI Copilot (heuristic until Claude is wired) */
conversationExtraRouter.post('/:id/suggest-reply', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const conv = await Conversation.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!conv) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const history = await Message.find({
      businessId: auth.businessId,
      conversationId: String(conv._id),
    })
      .sort('-createdAt')
      .limit(8);
    const lastInbound = [...history].reverse().find((m) => m.direction === 'inbound')?.text ?? '';
    const name = conv.contactName?.split(' ')[0] ?? 'there';
    res.json({
      data: {
        suggestions: [
          `Hi ${name}, thanks for reaching out! "${lastInbound.slice(0, 80)}" — let me look into this for you right away.`,
          `Just checking on this for you, ${name} — I'll have an update here shortly. Is there anything else I can help with meanwhile?`,
          `Thanks for your patience, ${name}! If this is resolved, just let me know — otherwise I'm happy to keep helping.`,
        ],
        source: 'heuristic',
        note: 'Wire the Claude API to replace these with generated suggestions.',
      },
    });
  } catch (err) {
    next(err);
  }
});

/** POST /api/conversations/:id/notes — { text } (private agent note) */
conversationExtraRouter.post('/:id/notes', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const { text } = req.body ?? {};
    if (!text) {
      res.status(400).json({ error: 'text is required' });
      return;
    }
    const conv = await Conversation.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!conv) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    conv.set('notes', [
      ...((conv.toObject().notes ?? []) as unknown as Array<Record<string, unknown>>),
      { authorId: auth.sub, text: String(text), createdAt: new Date() },
    ]);
    await conv.save();
    res.status(201).json({ data: conv.get('notes') });
  } catch (err) {
    next(err);
  }
});

// ---------- Campaign send + stats ----------
export const campaignExtraRouter = Router();
campaignExtraRouter.use(requireAuth);

/**
 * POST /api/campaigns/:id/send — fan out to recipients.
 * Simulated provider send (stubbed) unless the business has Meta
 * credentials AND body { real: true }. Stats mirror to legacy counters.
 */
campaignExtraRouter.post('/:id/send', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const campaign = await Campaign.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!campaign) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const contactIds: string[] | undefined = req.body?.contactIds;
    const contacts = contactIds?.length
      ? await Contact.find({ businessId: auth.businessId, _id: { $in: contactIds } })
      : await Contact.find({ businessId: auth.businessId }).limit(100000);
    await CampaignRecipient.deleteMany({ campaignId: campaign._id });
    const business = await Business.findById(auth.businessId);
    const useReal = req.body?.real === true && !!business?.accessToken;
    let sent = 0;
    let failed = 0;
    const recipientDocs = [];
    for (const c of contacts) {
      let status: 'sent' | 'failed' = 'sent';
      if (useReal) {
        const r = await sendTextMessage(
          business?.accessToken,
          business?.phoneNumberId,
          c.phone ?? '',
          campaign.templateName ? `[${campaign.templateName}] ${campaign.name}` : campaign.name,
        );
        status = r.ok ? 'sent' : 'failed';
      }
      if (status === 'sent') sent++;
      else failed++;
      recipientDocs.push({
        businessId: auth.businessId,
        campaignId: campaign._id,
        contactId: String(c._id),
        status,
        sentAt: new Date(),
      });
    }
    if (recipientDocs.length) await CampaignRecipient.insertMany(recipientDocs);
    campaign.stats = { sent, delivered: 0, read: 0, failed };
    campaign.sentCount = sent;
    campaign.deliveredCount = 0;
    campaign.readCount = 0;
    campaign.repliedCount = 0;
    campaign.status = 'Completed';
    await campaign.save();
    res.json({ data: { campaign, stats: campaign.stats, stubbed: !useReal } });
  } catch (err) {
    next(err);
  }
});

/** GET /api/campaigns/:id/stats */
campaignExtraRouter.get('/:id/stats', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const campaign = await Campaign.findOne({ _id: req.params.id, businessId: auth.businessId });
    if (!campaign) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const breakdown = await CampaignRecipient.aggregate([
      { $match: { campaignId: campaign._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    res.json({ data: { campaign, stats: campaign.stats, breakdown } });
  } catch (err) {
    next(err);
  }
});

// ---------- Catalog sync (stub for Shopify/Woo sources) ----------
export const catalogRouter = Router();
catalogRouter.use(requireAuth);

/** POST /api/catalog/sync/:source — e.g. shopify, woo */
catalogRouter.post('/sync/:source', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const business = await Business.findById(auth.businessId);
    const app = (business?.connectedApps ?? []).find(
      (a: any) => a?.type === req.params.source,
    );
    res.json({
      data: {
        source: req.params.source,
        connected: !!app,
        synced: 0,
        stubbed: true,
        note: app
          ? 'Source is connected; real product pull is not implemented yet.'
          : `Connect ${req.params.source} first via POST /api/business/integrations/${req.params.source}/connect.`,
      },
    });
  } catch (err) {
    next(err);
  }
});

// ---------- Analytics ----------
export const analyticsRouter = Router();
analyticsRouter.use(requireAuth);

/** GET /api/analytics/overview */
analyticsRouter.get('/overview', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const mongoose = (await import('mongoose')).default;
    const bid = new mongoose.Types.ObjectId(String(auth.businessId));
    const [contacts, convStatus, msgDir, campaigns] = await Promise.all([
      Contact.countDocuments({ businessId: bid }),
      Conversation.aggregate([
        { $match: { businessId: bid } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Message.aggregate([
        { $match: { businessId: bid } },
        { $group: { _id: '$direction', count: { $sum: 1 } } },
      ]),
      Campaign.find({ businessId: bid }),
    ]);
    const sentTotal = campaigns.reduce((s, c) => s + (c.sentCount ?? 0), 0);
    const readTotal = campaigns.reduce((s, c) => s + (c.readCount ?? 0), 0);
    res.json({
      data: {
        contacts,
        conversationsByStatus: Object.fromEntries(
          (convStatus as Array<{ _id: string; count: number }>).map((r) => [r._id ?? 'unknown', r.count]),
        ),
        messagesByDirection: Object.fromEntries(
          (msgDir as Array<{ _id: string; count: number }>).map((r) => [r._id ?? 'unknown', r.count]),
        ),
        campaigns: campaigns.length,
        campaignMessagesSent: sentTotal,
        campaignMessagesRead: readTotal,
      },
    });
  } catch (err) {
    next(err);
  }
});

/** GET /api/analytics/agents — message-based leaderboard */
analyticsRouter.get('/agents', async (req: any, res: any, next: any) => {
  try {
    const auth = req.auth as AuthPayload;
    const mongoose = (await import('mongoose')).default;
    const bid = new mongoose.Types.ObjectId(String(auth.businessId));
    const leaderboard = await Message.aggregate([
      { $match: { businessId: bid, direction: 'outbound', sender: 'agent' } },
      { $group: { _id: '$authorName', messagesSent: { $sum: 1 } } },
      { $sort: { messagesSent: -1 } },
      { $limit: 20 },
    ]);
    res.json({ data: { leaderboard } });
  } catch (err) {
    next(err);
  }
});
