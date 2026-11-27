export async function sendChatMessage(message, history, provider) {
  const response = await fetch('/api/chat', {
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
