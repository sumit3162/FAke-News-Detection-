const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function predictNews(text) {
  const response = await fetch(`${API_BASE}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'Failed to fetch prediction');
  }

  return response.json();
}
