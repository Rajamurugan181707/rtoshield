import type {
  AnalyticsResponse,
  ApiKeyItem,
  OrderItem,
  ProviderKeyStatus,
  ScoreResponse,
  SecurityStatusResponse,
} from '../types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const { headers, ...rest } = options || {};
  const res = await fetch(url, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getAnalytics: () => request<AnalyticsResponse>('/api/analytics'),
  getOrders: (tier = 'ALL', q = '') =>
    request<{ orders: OrderItem[] }>(
      `/api/orders?tier=${encodeURIComponent(tier)}&q=${encodeURIComponent(q)}`
    ),
  scoreOrder: (
    payload: {
      customerName: string;
      phone: string;
      rawAddress: string;
      pincode: string;
      codAmount: number;
      category?: 'fashion' | 'electronics' | 'beauty' | 'home' | 'other';
      orderHourIst?: number;
    },
    optionalApiKey?: string
  ) =>
    request<ScoreResponse>('/api/v1/score', {
      method: 'POST',
      headers: optionalApiKey ? { 'x-api-key': optionalApiKey } : undefined,
      body: JSON.stringify(payload),
    }),
  scoreBatch: (
    orders: Array<{
      customerName: string;
      phone: string;
      rawAddress: string;
      pincode: string;
      codAmount: number;
    }>
  ) =>
    request<{
      totalProcessed: number;
      highOrCritical: number;
      totalSavingsInr: number;
    }>('/api/v1/score/batch', {
      method: 'POST',
      body: JSON.stringify({ orders }),
    }),
  updateOrderStatus: (id: number, status: OrderItem['status']) =>
    request<{ id: number; status: OrderItem['status'] }>(`/api/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  sendWhatsAppNudge: (id: number) =>
    request<{ id: number; status: string; sent: boolean }>(`/api/orders/${id}/nudge`, {
      method: 'POST',
    }),
  simulateWebhook: () =>
    request<ScoreResponse & { source: string; customerName: string }>('/api/v1/simulate-webhook', {
      method: 'POST',
    }),
  getKeys: () => request<{ keys: ApiKeyItem[] }>('/api/keys'),
  createKey: (name: string, rateLimitRpm = 120) =>
    request<{
      id: number;
      name: string;
      keyPrefix: string;
      rawKey: string;
      scopes: string;
      rateLimitRpm: number;
      notice: string;
    }>('/api/keys', {
      method: 'POST',
      body: JSON.stringify({ name, rateLimitRpm }),
    }),
  revokeKey: (id: number) =>
    request<{ id: number; revoked: boolean }>(`/api/keys/${id}`, {
      method: 'DELETE',
    }),
  getProviderKeyStatus: () => request<ProviderKeyStatus>('/api/config/provider-key'),
  saveProviderKey: (provider: 'gemini' | 'openai', apiKey: string) =>
    request<ProviderKeyStatus>('/api/config/provider-key', {
      method: 'POST',
      body: JSON.stringify({ provider, apiKey }),
    }),
  removeProviderKey: () =>
    request<ProviderKeyStatus>('/api/config/provider-key', {
      method: 'DELETE',
    }),
  getSecurityStatus: () => request<SecurityStatusResponse>('/api/security/status'),
};
