const chatService = require('../services/chatService');

class ChatController {
  async startConversation(req, res, next) {
    try {
      const { message } = req.body;
      const userId = req.user.userId;

      if (!message) {
        return res.status(400).json({
          message: 'Initial message is required'
        });
      }

      const conversation = await chatService.createConversation(userId, message);

      res.status(201).json({
        message: 'Conversation started',
        conversation
      });
    } catch (error) {
      next(error);
    }
  }

  async sendMessage(req, res, next) {
    try {
      const { conversationId } = req.params;
      const { message } = req.body;

      if (!message) {
        return res.status(400).json({
          message: 'Message is required'
        });
      }

      const result = await chatService.processMessage(conversationId, message);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async getConversation(req, res, next) {
    try {
      const { conversationId } = req.params;
      const conversation = await chatService.getConversation(conversationId);

      if (!conversation) {
        return res.status(404).json({
          message: 'Conversation not found'
        });
      }

      res.status(200).json({
        success: true,
        conversation
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserConversations(req, res, next) {
    try {
      const userId = req.user.userId;
      const conversations = await chatService.getUserConversations(userId);

      res.status(200).json({
        success: true,
        count: conversations.length,
        conversations
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ChatController();
