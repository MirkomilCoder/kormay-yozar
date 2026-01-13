import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { TelegramClient } from 'gramjs';
import { StringSession } from 'gramjs/sessions';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// Session storage
let client = null;
let isConnected = false;

// Telegram Client Config
const apiId = parseInt(process.env.TELEGRAM_API_ID);
const apiHash = process.env.TELEGRAM_API_HASH;
const phoneNumber = process.env.TELEGRAM_PHONE;

// Initialize Telegram Client
async function initTelegramClient() {
  try {
    let sessionString = '';
    
    // Try to load existing session
    try {
      sessionString = fs.readFileSync('./session.json', 'utf-8');
    } catch (e) {
      console.log('No existing session found, will create new one');
    }

    const stringSession = new StringSession(sessionString);
    
    client = new TelegramClient(stringSession, apiId, apiHash, {
      connectionRetries: 5,
    });

    await client.start({
      phoneNumber: phoneNumber,
      password: async () => {
        // Return password if 2FA enabled
        return prompt('Enter 2FA password if needed: ');
      },
      onError: (err) => console.log('Auth error:', err),
    });

    // Save session
    fs.writeFileSync('./session.json', client.session.save());
    isConnected = true;
    console.log('Telegram client connected!');
  } catch (error) {
    console.error('Failed to initialize Telegram client:', error);
  }
}

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    jwt.verify(token, SECRET_KEY);
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Login endpoint
app.post('/api/login', (req, res) => {
  const { password } = req.body;
  
  // Simple password check (in production, use proper authentication)
  if (password === process.env.SECRET_KEY) {
    const token = jwt.sign({ authenticated: true }, SECRET_KEY, { expiresIn: '7d' });
    return res.json({ token });
  }
  
  return res.status(401).json({ error: 'Invalid password' });
});

// Get chats
app.get('/api/chats', verifyToken, async (req, res) => {
  try {
    if (!isConnected || !client) {
      return res.status(500).json({ error: 'Telegram client not connected' });
    }

    const dialogs = await client.getDialogs({ limit: 20 });
    
    const chats = dialogs.map(dialog => ({
      id: dialog.id,
      title: dialog.title,
      isGroup: dialog.isGroup,
      isUser: dialog.isUser,
      unreadCount: dialog.unreadCount,
    }));

    res.json(chats);
  } catch (error) {
    console.error('Error fetching chats:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get messages from chat
app.get('/api/messages/:chatId', verifyToken, async (req, res) => {
  try {
    if (!isConnected || !client) {
      return res.status(500).json({ error: 'Telegram client not connected' });
    }

    const { chatId } = req.params;
    const limit = req.query.limit || 30;

    const messages = await client.getMessages(parseInt(chatId), { limit: parseInt(limit) });
    
    const formattedMessages = messages.map(msg => ({
      id: msg.id,
      text: msg.text,
      date: msg.date,
      fromId: msg.fromId,
      replyToMsgId: msg.replyToMsgId,
      out: msg.out, // true if sent by user
    })).reverse();

    res.json(formattedMessages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: error.message });
  }
});

// Send message
app.post('/api/send-message', verifyToken, async (req, res) => {
  try {
    if (!isConnected || !client) {
      return res.status(500).json({ error: 'Telegram client not connected' });
    }

    const { chatId, text } = req.body;

    if (!chatId || !text) {
      return res.status(400).json({ error: 'chatId and text required' });
    }

    const result = await client.sendMessage(parseInt(chatId), {
      message: text,
    });

    res.json({
      success: true,
      messageId: result.id,
    });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    telegramConnected: isConnected,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  initTelegramClient();
});
