import { Router } from 'express';
import { Business, Contact, Conversation, Message } from './models.js';
import { sendTextMessage } from './whatsapp.js';
import { evaluateInbound } from './botEngine.js';

export const webhookRouter = Router();

/** GET /webhooks/whatsapp — Meta verification handshake */
webhookRouter.get('/', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === (process.env.WHATSAPP_VERIFY_TOKEN ?? 'dev-verify-token')) {
    res.status(200).send(challenge ?? '');
    return;
  }
  res.sendStatus(403);
});

interface MetaTextMessage {
  from: string;
  id: string;
  timestamp: string;
  type: string;
  text?: { body: string };
}

/** POST /webhooks/whatsapp — inbound messages + status updates */
webhookRouter.post('/', async (req, res) => {
  // Acknowledge immediately; Meta retries on slow responses
  res.sendStatus(200);
  try {
    await handlePayload(req.body);
  } catch (err) {
    console.error('[webhook]', err);
  }
});

async function handlePayload(payload: any): Promise<void> {
  const entries = payload?.entry ?? [];
  for (const entry of entries) {
    for (const change of entry?.changes ?? []) {
      const value = change?.value;
      if (!value || value.messaging_product !== 'whatsapp') continue;
      const phoneNumberId = value.metadata?.phone_number_id;
      const business = phoneNumberId
        ? await Business.findOne({ phoneNumberId })
        : null;
      if (!business) {
        console.warn(`[webhook] no business for phone_number_id=${phoneNumberId}, skipping`);
        continue;
      }
      const businessId = business._id;

      // Delivery/read status callbacks
      for (const status of value.statuses ?? []) {
        if (status?.id && status?.status) {
          await Message.findOneAndUpdate(
            { waMessageId: status.id, businessId },
            { status: status.status },
          );
        }
      }

      // Inbound messages
      const profileName = value.contacts?.[0]?.profile?.name;
      for (const msg of (value.messages ?? []) as MetaTextMessage[]) {
        if (msg.type !== 'text' || !msg.text?.body) continue;
        await handleInbound(business, String(businessId), msg, profileName);
      }
    }
  }
}

async function handleInbound(
  business: { accessToken?: string | null; phoneNumberId?: string | null },
  businessId: string,
  msg: MetaTextMessage,
  profileName?: string,
): Promise<void> {
  const text = msg.text?.body ?? '';

  // Upsert contact by phone within this business
  const contact =
    (await Contact.findOne({ businessId, phone: msg.from })) ??
    (await Contact.create({
      businessId,
      phone: msg.from,
      name: profileName ?? msg.from,
      stage: 'Lead',
      lastContact: new Date().toISOString(),
    }));

  // Upsert open conversation
  let conversation = await Conversation.findOne({
    businessId,
    contactId: String(contact._id),
    status: { $in: ['open', 'pending', 'bot_handled'] },
  });
  if (!conversation) {
    conversation = await Conversation.create({
      businessId,
      contactId: String(contact._id),
      contactName: contact.name,
      contactPhone: contact.phone,
      status: 'open',
      unreadCount: 0,
    });
  }
  conversation.lastMessage = text;
  conversation.lastMessageTime = new Date().toISOString();
  conversation.unreadCount = (conversation.unreadCount ?? 0) + 1;
  conversation.windowExpiresAt = new Date(Date.now() + 24 * 3600 * 1000);
  await conversation.save();

  await Message.create({
    businessId,
    conversationId: String(conversation._id),
    direction: 'inbound',
    sender: 'customer',
    text,
    timestamp: new Date(Number(msg.timestamp) * 1000).toISOString(),
    waMessageId: msg.id,
  });

  // Bot / AI evaluation
  const result = await evaluateInbound(businessId, text);
  if (result.match?.reply) {
    const send = await sendTextMessage(
      business.accessToken,
      business.phoneNumberId,
      msg.from,
      result.match.reply,
    );
    await Message.create({
      businessId,
      conversationId: String(conversation._id),
      direction: 'outbound',
      sender: 'bot',
      text: result.match.reply,
      timestamp: new Date().toISOString(),
      status: send.ok ? 'sent' : 'failed',
      waMessageId: send.waMessageId,
    });
    conversation.status = 'bot_handled';
    await conversation.save();
  } else if (result.aiFallback) {
    // Phase 3 will plug the AI agent here; for now route to humans
    conversation.status = 'pending';
    await conversation.save();
  }
}
