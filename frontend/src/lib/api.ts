const API_BASE = import.meta.env.VITE_API_BASE || '/api/v1';

export function getToken(): string | null {
  return localStorage.getItem('ql32w_token');
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem('ql32w_token', token);
  else localStorage.removeItem('ql32w_token');
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error || `HTTP ${res.status}`);
  }
  return json as T;
}
