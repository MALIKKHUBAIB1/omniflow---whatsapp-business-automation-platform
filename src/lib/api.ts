/**
 * Typed fetch client for the separate OmniFlow backend.
 * Set NEXT_PUBLIC_API_URL=http://localhost:4000 in .env.local
 *
 * Static/demo mode (e.g. GitHub Pages): when NEXT_PUBLIC_API_URL is not set,
 * or the backend is unreachable, calls resolve with empty/demo data instead
 * of throwing, so the UI keeps working standalone on mock data
 * (src/data/mockData.ts via AppContext). Real persistence, WhatsApp
 * webhooks, auth and AI calls require the backend to be deployed and
 * NEXT_PUBLIC_API_URL pointed at it.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const isDemoMode = !API_URL;
const BASE = (API_URL ?? '').replace(/\/$/, '');

export interface Page<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

function demoResponse<T>(path: string, init?: RequestInit): T {
  const method = init?.method ?? 'GET';
  if (method === 'GET' && !/\/api\/[^/]+\/[^/]+/.test(path)) {
    return { data: [], page: 1, limit: 50, total: 0 } as T;
  }
  let body: Record<string, unknown> = {};
  try {
    body = init?.body ? JSON.parse(init.body as string) : {};
  } catch {
    body = {};
  }
  const id = (body.id as string) ?? path.split('/').pop() ?? 'demo';
  return { data: { ...body, id } } as T;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (isDemoMode) return demoResponse<T>(path, init);
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error((body as { error?: string }).error ?? `API ${res.status}`);
    }
    return res.json() as Promise<T>;
  } catch {
    // Backend unreachable (e.g. static hosting): fall back to demo data.
    return demoResponse<T>(path, init);
  }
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
