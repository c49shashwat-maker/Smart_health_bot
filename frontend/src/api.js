const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function sendChatMessage(message, history, provider) {
  const url = API_BASE.endsWith('/') 
    ? `${API_BASE}chat` 
    : (API_BASE.endsWith('/api') ? `${API_BASE}/chat` : `${API_BASE}/api/chat`);

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history, provider }),
  });

  if (!response.ok) {
    let detail = `Server error (${response.status})`;
    try { const d = await response.json(); detail = d.detail || detail; } catch {}
    if (response.status === 503) throw new Error(`API key not configured — ${detail}`);
    if (response.status === 401) throw new Error(`Invalid API key — ${detail}`);
    if (response.status === 429) throw new Error(`Rate limit reached — ${detail}`);
    throw new Error(detail);
  }
  return response.json();
}
