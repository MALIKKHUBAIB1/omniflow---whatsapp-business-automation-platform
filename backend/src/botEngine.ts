import { BotFlow } from './models.js';

export interface FlowMatch {
  flowId: string;
  flowName: string;
  reply: string;
}

export interface EngineResult {
  match?: FlowMatch;
  aiFallback?: boolean;
}

/**
 * v1 flow engine: keyword match against active bot flows.
 * Returns the first text node's content as the reply.
 * If nothing matches but a flow has useAiFallback, flags AI fallback.
 */
export async function evaluateInbound(
  businessId: string,
  messageText: string,
): Promise<EngineResult> {
  const flows = await BotFlow.find({ businessId, isActive: true });
  const text = messageText.toLowerCase();

  for (const flow of flows) {
    const hit = (flow.triggerKeywords ?? []).some(
      (kw) => kw && text.includes(String(kw).toLowerCase()),
    );
    if (!hit) continue;
    const nodes = (flow.flowDefinition?.nodes ?? []) as Array<{
      id?: string;
      type?: string;
      content?: string;
      next?: string[];
    }>;
    const firstText =
      nodes.find((n) => n.type === 'text' && n.content) ?? nodes.find((n) => n.content);
    if (firstText?.content) {
      return {
        match: { flowId: String(flow._id), flowName: flow.name, reply: firstText.content },
      };
    }
    return { match: { flowId: String(flow._id), flowName: flow.name, reply: '' } };
  }

  if (flows.some((f) => f.useAiFallback)) return { aiFallback: true };
  return {};
}
