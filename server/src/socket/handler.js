const Message = require('../models/Message');
const { isDBConnected } = require('../db');
const { addMemoryMessage, getMemoryMessages } = require('../memoryStore');

// Track connected users: socketId -> username
const connectedUsers = new Map();

// Helper: save message (DB or memory)
const saveMessage = async ({ username, text }) => {
  if (isDBConnected()) {
    const msg = await Message.create({ username, text });
    return { _id: msg._id, username: msg.username, text: msg.text, createdAt: msg.createdAt };
  } else {
    const msg = { _id: Date.now() + Math.random(), username, text, createdAt: new Date().toISOString() };
    addMemoryMessage(msg);
    return msg;
  }
};

const registerSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    socket.on('join', (username) => {
      connectedUsers.set(socket.id, username);
      console.log(`👤 ${username} joined (${socket.id})`);
      io.emit('online_count', connectedUsers.size);
      socket.broadcast.emit('system_message', {
        text: `${username} joined the chat`,
        type: 'join',
      });
    });

    socket.on('message', async ({ username, text }) => {
      if (!username || !text || text.trim().length === 0) return;
      try {
        const message = await saveMessage({ username, text: text.trim() });
        io.emit('message', message);
      } catch (err) {
        console.error('Error saving message:', err);
        socket.emit('error_message', 'Failed to send message');
      }
    });

    socket.on('typing', (username) => {
      socket.broadcast.emit('typing', username);
    });

    socket.on('stop_typing', (username) => {
      socket.broadcast.emit('stop_typing', username);
    });

    socket.on('disconnect', () => {
      const username = connectedUsers.get(socket.id);
      connectedUsers.delete(socket.id);
      console.log(`🔴 ${username || 'Unknown'} disconnected (${socket.id})`);
      io.emit('online_count', connectedUsers.size);
      if (username) {
        socket.broadcast.emit('system_message', {
          text: `${username} left the chat`,
          type: 'leave',
        });
      }
    });
  });
};

module.exports = { registerSocketHandlers };
