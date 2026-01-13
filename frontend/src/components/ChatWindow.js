import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './ChatWindow.css';

function ChatWindow({ chat, token, apiUrl }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Auto-refresh har 3 sekundda
    return () => clearInterval(interval);
  }, [chat.id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/messages/${chat.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    try {
      setLoading(true);
      await axios.post(
        `${apiUrl}/api/send-message`,
        {
          chatId: chat.id,
          text: input,
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setInput('');
      await fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Xabar yuborishda xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>{chat.title}</h2>
        <span className="chat-info-small">
          {chat.isGroup ? '👥 Guruh' : '👤 Odam'}
        </span>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <p className="no-messages">Xabarlar yo\'q</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.out ? 'sent' : 'received'}`}
            >
              <div className="message-content">
                <p className="message-text">{msg.text}</p>
                <span className="message-time">
                  {new Date(msg.date * 1000).toLocaleTimeString('uz-UZ')}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="message-input" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Xabar yozing..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? '📤' : '📨'}
        </button>
      </form>
    </div>
  );
}

export default ChatWindow;
