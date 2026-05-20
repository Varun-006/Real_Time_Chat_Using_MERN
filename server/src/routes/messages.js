const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { isDBConnected } = require('../db');
const { getMemoryMessages } = require('../memoryStore');

// GET /api/messages — return last 50 messages
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);

    if (isDBConnected()) {
      const messages = await Message.find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
      return res.json(messages.reverse());
    } else {
      const messages = getMemoryMessages().slice(-limit);
      return res.json(messages);
    }
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

module.exports = router;
