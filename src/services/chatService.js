const Conversation = require('../models/Conversation');
const openaiService = require('./openaiService');

class ChatService {
  async createConversation(userId, initialMessage) {
    try {
      const conversation = new Conversation({
        userId,
        messages: [{
          role: 'user',
          content: initialMessage,
          timestamp: Date.now()
        }]
      });

      await conversation.save();
      return conversation;
    } catch (error) {
      throw new Error(`Failed to create conversation: ${error.message}`);
    }
  }

  async processMessage(conversationId, userMessage) {
    try {
      // Fetch conversation
      const conversation = await Conversation.findById(conversationId);

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      // Classify intent
      const intentResult = await openaiService.classifyIntent(
        userMessage,
        conversation.messages.slice(-5).map(m => ({
          role: m.role,
          content: m.content
        }))
      );

      // Analyze sentiment
      const sentimentResult = await openaiService.analyzeSentiment(userMessage);

      // Generate AI response
      const aiResponse = await openaiService.generateResponse(
        userMessage,
        intentResult.intent,
        conversation.messages.slice(-5).map(m => ({
          role: m.role,
          content: m.content
        }))
      );

      // Add user message
      conversation.messages.push({
        role: 'user',
        content: userMessage,
        timestamp: Date.now(),
        intent: intentResult.intent,
        sentiment: sentimentResult.sentiment
      });

      // Add assistant message
      conversation.messages.push({
        role: 'assistant',
        content: aiResponse,
        timestamp: Date.now()
      });

      // Check if escalation is needed
      if (intentResult.intent === 'escalation_required' || 
          sentimentResult.sentiment === 'negative' ||
          intentResult.confidence < 0.6) {
        conversation.status = 'escalated';
      }

      await conversation.save();

      return {
        conversationId: conversation._id,
        response: aiResponse,
        intent: intentResult.intent,
        sentiment: sentimentResult.sentiment,
        escalated: conversation.status === 'escalated'
      };
    } catch (error) {
      throw new Error(`Failed to process message: ${error.message}`);
    }
  }

  async getConversation(conversationId) {
    try {
      return await Conversation.findById(conversationId).populate('userId assignedAgent');
    } catch (error) {
      throw new Error(`Failed to fetch conversation: ${error.message}`);
    }
  }

  async getUserConversations(userId) {
    try {
      return await Conversation.find({ userId }).sort({ createdAt: -1 });
    } catch (error) {
      throw new Error(`Failed to fetch conversations: ${error.message}`);
    }
  }
}

module.exports = new ChatService();
