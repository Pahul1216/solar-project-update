const express = require('express');
const { 
  chatLimiter,
  createConversation,
  getConversationHistory,
  sendMessage,
  getUserConversations
} = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply rate limiting to all chat routes
router.use(chatLimiter);

// All routes require authentication
router.use(authMiddleware);

// Chat routes
router.post('/conversations', createConversation);
router.get('/conversations', getUserConversations);
router.get('/conversations/:conversationId', getConversationHistory);
router.post('/messages', sendMessage);

module.exports = router;