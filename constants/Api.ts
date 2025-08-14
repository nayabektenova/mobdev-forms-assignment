// constants/Api.ts
export const API_BASE = "http://localhost:4000";

// same IP Expo shows at start (yours might differ)

  // On a real device, replace with your machine's LAN IP:
  // e.g. 'http://192.168.0.12:4000'

export async function api(path: string, opts: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}
