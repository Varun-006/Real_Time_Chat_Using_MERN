require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { connectDB } = require('./db');
const messagesRouter = require('./routes/messages');
const { registerSocketHandlers } = require('./socket/handler');

const app = express();
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/messages', messagesRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Socket.io
registerSocketHandlers(io);

// Connect DB then start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  httpServer.listen(PORT, () => {
    console.log(`🚀 ChatX server running on http://localhost:${PORT}`);
  });
});
