import React, { useState } from 'react';
import { sendChat } from '../services/aiService';

export default function ChatWidget() {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages(m => [...m, { sender: 'user', text: userText }]);
    setInput('');
    setLoading(true);
    try {
      const history = messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }));
      const { reply } = await sendChat(userText, history as any);
      setMessages(m => [...m, { sender: 'bot', text: reply || 'Sem resposta' }]);
    } catch (e: any) {
      setMessages(m => [...m, { sender: 'bot', text: `Erro: ${e?.message || 'unknown'}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: '1px solid rgba(255,255,255,0.06)', padding: 12, borderRadius: 8, width: 360 }}>
      <div style={{ maxHeight: 300, overflow: 'auto', marginBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ margin: '6px 0' }}>
            <strong>{m.sender === 'user' ? 'Você' : 'Assistente'}:</strong>
            <div>{m.text}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} style={{ flex: 1 }} placeholder="Envie sua mensagem" />
        <button onClick={send} disabled={loading}>
          {loading ? '...' : 'Enviar'}
        </button>
      </div>
    </div>
  );
}
