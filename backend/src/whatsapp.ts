/**
 * Minimal Meta WhatsApp Cloud API client.
 * If the business has no accessToken configured, sends are stubbed
 * (logged + reported) so the full pipeline works without credentials.
 */

const GRAPH_VERSION = process.env.WHATSAPP_GRAPH_VERSION ?? 'v21.0';

export interface SendResult {
  ok: boolean;
  stubbed: boolean;
  waMessageId?: string;
  error?: string;
}

export async function sendTextMessage(
  accessToken: string | undefined | null,
  phoneNumberId: string | undefined | null,
  to: string,
  text: string,
): Promise<SendResult> {
  if (!accessToken || !phoneNumberId) {
    console.log(`[whatsapp:stub] to=${to} text=${text.slice(0, 120)}`);
    return { ok: true, stubbed: true, waMessageId: `stub-${Date.now()}` };
  }
  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to,
          type: 'text',
          text: { body: text },
        }),
      },
    );
    const body = (await res.json().catch(() => ({}))) as {
      messages?: Array<{ id: string }>;
      error?: { message: string };
    };
    if (!res.ok) {
      return { ok: false, stubbed: false, error: body.error?.message ?? `HTTP ${res.status}` };
    }
    return { ok: true, stubbed: false, waMessageId: body.messages?.[0]?.id };
  } catch (err) {
    return { ok: false, stubbed: false, error: (err as Error).message };
  }
}
