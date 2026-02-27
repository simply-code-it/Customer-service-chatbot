const express = require('express');
const chatController = require('../controllers/chatController');
const authenticateToken = require('../middleware/authenticate');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Start a new conversation
router.post('/conversations', chatController.startConversation);

// Get all user's conversations
router.get('/conversations', chatController.getUserConversations);

// Get a specific conversation
router.get('/conversations/:conversationId', chatController.getConversation);

// Send a message in a conversation
router.post('/conversations/:conversationId/messages', chatController.sendMessage);

module.exports = router;
