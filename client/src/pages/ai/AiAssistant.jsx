import { useEffect, useRef, useState } from 'react';
import apiClient from '../../api/client';

export default function AiAssistant() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  async function loadConversations() {
    const { data } = await apiClient.get('/ai/conversations');
    setConversations(data);
    return data;
  }

  useEffect(() => { loadConversations(); }, []);

  useEffect(() => {
    if (!activeId) { setMessages([]); return; }
    apiClient.get(`/ai/conversations/${activeId}/messages`).then(({ data }) => setMessages(data));
  }, [activeId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleNewConversation() {
    const { data } = await apiClient.post('/ai/conversations', { title: 'New conversation' });
    setConversations((prev) => [data, ...prev]);
    setActiveId(data.id);
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;
    let conversationId = activeId;
    if (!conversationId) {
      const { data } = await apiClient.post('/ai/conversations', { title: input.slice(0, 40) });
      setConversations((prev) => [data, ...prev]);
      conversationId = data.id;
      setActiveId(conversationId);
    }
    setSending(true);
    try {
      const { data } = await apiClient.post(`/ai/conversations/${conversationId}/messages`, { content: input });
      setMessages((prev) => [...prev, data.userMessage, data.assistantMessage]);
      setInput('');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>AI Assistant</h2>
        <p className="page-description">Ask questions about HR policies, your data, or general assistance.</p>
      </div>

      <div className="ai-layout">
        <div className="ai-sidebar">
          <button className="btn-primary btn-block" onClick={handleNewConversation}>+ New Chat</button>
          <div className="ai-conversation-list">
            {conversations.map((c) => (
              <button
                key={c.id}
                className={`ai-conversation-item ${c.id === activeId ? 'active' : ''}`}
                onClick={() => setActiveId(c.id)}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        <div className="ai-chat">
          <div className="ai-messages">
            {messages.length === 0 && <div className="empty-state">Start a conversation with the AI Assistant.</div>}
            {messages.map((m) => (
              <div key={m.id} className={`ai-message ${m.role}`}>
                <div className="ai-message-bubble">{m.content}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <form className="ai-input-row" onSubmit={handleSend}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={sending}
            />
            <button className="btn-primary" type="submit" disabled={sending}>Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}
