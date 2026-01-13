import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './components/Login';
import ChatList from './components/ChatList';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    if (token) {
      fetchChats();
    }
  }, [token]);

  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/chats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setChats(response.data);
    } catch (error) {
      console.error('Error fetching chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
  };

  const handleLogout = () => {
    setToken(null);
    setSelectedChat(null);
    localStorage.removeItem('token');
  };

  if (!token) {
    return <Login onLogin={handleLogin} apiUrl={API_URL} />;
  }

  return (
    <div className="app">
      <div className="container">
        <ChatList
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
          onLogout={handleLogout}
          loading={loading}
          onRefresh={fetchChats}
        />
        {selectedChat && (
          <ChatWindow
            chat={selectedChat}
            token={token}
            apiUrl={API_URL}
          />
        )}
        {!selectedChat && (
          <div className="no-chat">
            <p>Chatni tanlang</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
