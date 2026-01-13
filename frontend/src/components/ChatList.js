import React from 'react';
import './ChatList.css';

function ChatList({ chats, selectedChat, onSelectChat, onLogout, loading, onRefresh }) {
  return (
    <div className="chat-list">
      <div className="chat-list-header">
        <h2>Suhbatlar</h2>
        <div className="header-buttons">
          <button onClick={onRefresh} disabled={loading} className="refresh-btn">
            🔄
          </button>
          <button onClick={onLogout} className="logout-btn">
            🚪
          </button>
        </div>
      </div>

      <div className="chats">
        {loading && <p className="loading">Yuklanyapti...</p>}
        {!loading && chats.length === 0 && <p className="empty">Suhbatlar topilmadi</p>}
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${selectedChat?.id === chat.id ? 'active' : ''}`}
            onClick={() => onSelectChat(chat)}
          >
            <div className="chat-info">
              <h3>{chat.title}</h3>
              <span className="chat-type">{chat.isGroup ? '👥' : '👤'}</span>
            </div>
            {chat.unreadCount > 0 && (
              <span className="unread-badge">{chat.unreadCount}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChatList;
