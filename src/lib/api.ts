/**
 * Typed fetch client for the separate OmniFlow backend.
 * Set NEXT_PUBLIC_API_URL=http://localhost:4000 in .env.local
 */

const BASE = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000').replace(/\/$/, '');

export interface Page<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error ?? `API ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  list: <T>(resource: string, params?: Record<string, string | number>) => {
    const qs = params ? `?${new URLSearchParams(params as Record<string, string>)}` : '';
    return request<Page<T>>(`/api/${resource}${qs}`);
  },
  get: <T>(resource: string, id: string) => request<{ data: T }>(`/api/${resource}/${id}`),
  create: <T>(resource: string, body: unknown) =>
    request<{ data: T }>(`/api/${resource}`, { method: 'POST', body: JSON.stringify(body) }),
  update: <T>(resource: string, id: string, body: unknown) =>
    request<{ data: T }>(`/api/${resource}/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  remove: (resource: string, id: string) =>
    request<{ data: { id: string } }>(`/api/${resource}/${id}`, { method: 'DELETE' }),
};

// Resource names match backend/src/routes.ts
export const resources = {
  contacts: 'contacts',
  conversations: 'conversations',
  messages: 'messages',
  agents: 'agents',
  campaigns: 'campaigns',
  templates: 'templates',
  flowNodes: 'flow-nodes',
  flowConnections: 'flow-connections',
  products: 'products',
  integrations: 'integrations',
  workspaces: 'workspaces',
  tenants: 'tenants',
  auditLogs: 'audit-logs',
  quickReplies: 'quick-replies',
  botFlows: 'bot-flows',
  knowledgeBase: 'knowledge-base',
} as const;
