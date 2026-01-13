import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

function Login({ onLogin, apiUrl }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${apiUrl}/api/login`, {
        password,
      });

      if (response.data.token) {
        onLogin(response.data.token);
      }
    } catch (err) {
      setError('Parol noto\'g\'ri');
      setPassword('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>📱 Telegram Chat</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Parolni kiriting"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Kirish...' : 'Kirish'}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default Login;
