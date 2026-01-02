export const sendChat = async (message: string, history?: Array<{ role: string; content: string }>) => {
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history })
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Chat API failed: ${res.status} ${txt}`);
  }
  return await res.json();
};
