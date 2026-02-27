const axios = require('axios');

class OpenAIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    this.maxTokens = parseInt(process.env.OPENAI_MAX_TOKENS) || 500;
    this.baseURL = 'https://api.openai.com/v1';
  }

  async classifyIntent(userMessage, conversationContext = []) {
    try {
      const systemPrompt = `You are a customer service AI classifier. Analyze the user's message and classify it into one of these intents:
      - greeting
      - billing_inquiry
      - technical_support
      - product_information
      - complaint
      - refund_request
      - general_question
      - escalation_required
      
      Respond with JSON: { "intent": "intent_label", "confidence": 0.0-1.0, "reasoning": "brief explanation" }`;

      const messages = [
        ...conversationContext,
        { role: 'user', content: userMessage }
      ];

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages
          ],
          max_tokens: this.maxTokens,
          temperature: 0.3
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const content = response.data.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('Error classifying intent:', error.message);
      throw new Error('Failed to classify intent');
    }
  }

  async generateResponse(userMessage, intent, conversationContext = []) {
    try {
      const systemPrompt = `You are a professional customer service agent. 
      The user's intent is: ${intent}.
      Provide a helpful, empathetic, and concise response. 
      If the issue requires escalation to a human agent, indicate this in your response.`;

      const messages = [
        ...conversationContext,
        { role: 'user', content: userMessage }
      ];

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages
          ],
          max_tokens: this.maxTokens,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Error generating response:', error.message);
      throw new Error('Failed to generate response');
    }
  }

  async analyzeSentiment(message) {
    try {
      const systemPrompt = `Analyze the sentiment of the message. 
      Respond with JSON: { "sentiment": "positive|neutral|negative", "score": -1.0 to 1.0 }`;

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message }
          ],
          max_tokens: 100,
          temperature: 0.3
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const content = response.data.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('Error analyzing sentiment:', error.message);
      return { sentiment: 'neutral', score: 0 };
    }
  }
}

module.exports = new OpenAIService();
