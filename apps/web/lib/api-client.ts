import { API_URL } from './constants';

interface RequestOptions {
  method?: string;
  body?: unknown;
  token?: string;
  workspaceId?: string;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (options.token) headers['Authorization'] = `Bearer ${options.token}`;
  if (options.workspaceId) headers['x-workspace-id'] = options.workspaceId;

  const res = await fetch(`${API_URL}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message ?? 'Request failed');
  }

  return res.json() as Promise<T>;
}

export const apiClient = {
  auth: {
    login: (email: string, password: string) =>
      request<{ accessToken: string; refreshToken: string }>('/auth/login', {
        method: 'POST',
        body: { email, password },
      }),
    register: (data: { name: string; email: string; password: string; workspaceName: string }) =>
      request<{ accessToken: string; refreshToken: string }>('/auth/register', {
        method: 'POST',
        body: data,
      }),
    me: (token: string) => request<{ id: string; email: string; name: string }>('/auth/me', { token }),
  },
  analytics: {
    dashboard: (token: string, workspaceId: string) =>
      request('/analytics/dashboard', { token, workspaceId }),
    timeseries: (token: string, workspaceId: string) =>
      request('/analytics/timeseries', { token, workspaceId }),
  },
  posts: {
    list: (token: string, workspaceId: string) =>
      request('/posts', { token, workspaceId }),
    create: (token: string, data: unknown) =>
      request('/posts', { method: 'POST', token, body: data }),
  },
  channels: {
    list: (token: string, workspaceId: string) =>
      request('/channels', { token, workspaceId }),
    connect: (token: string, data: unknown) =>
      request('/channels/connect', { method: 'POST', token, body: data }),
    disconnect: (token: string, id: string, workspaceId: string) =>
      request(`/channels/${id}`, { method: 'DELETE', token, workspaceId }),
  },
  ai: {
    generate: (token: string, data: unknown) =>
      request('/ai/generate', { method: 'POST', token, body: data }),
  },
  assets: {
    list: (token: string, workspaceId: string) =>
      request('/assets', { token, workspaceId }),
  },
};
