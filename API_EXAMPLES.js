/**
 * API Testing Examples
 * Use these with tools like Postman, Thunder Client, or curl
 */

// ============================================
// 1. AUTHENTICATION ENDPOINTS
// ============================================

// Register a new user
const REGISTER = {
  method: 'POST',
  url: 'http://localhost:5000/api/auth/register',
  headers: {
    'Content-Type': 'application/json'
  },
  body: {
    email: 'customer@example.com',
    username: 'johndoe',
    password: 'SecurePass123!',
    fullName: 'John Doe',
    role: 'customer'
  }
};

// Login user
const LOGIN = {
  method: 'POST',
  url: 'http://localhost:5000/api/auth/login',
  headers: {
    'Content-Type': 'application/json'
  },
  body: {
    email: 'customer@example.com',
    password: 'SecurePass123!'
  }
};

// Verify token
const VERIFY_TOKEN = {
  method: 'GET',
  url: 'http://localhost:5000/api/auth/verify',
  headers: {
    'Authorization': 'Bearer <your_token_here>'
  }
};

// ============================================
// 2. CHAT ENDPOINTS
// ============================================

// Start a new conversation
const START_CONVERSATION = {
  method: 'POST',
  url: 'http://localhost:5000/api/chat/conversations',
  headers: {
    'Authorization': 'Bearer <your_token_here>',
    'Content-Type': 'application/json'
  },
  body: {
    message: 'I need help with my subscription'
  }
};

// Send a message in conversation
const SEND_MESSAGE = {
  method: 'POST',
  url: 'http://localhost:5000/api/chat/conversations/<conversation_id>/messages',
  headers: {
    'Authorization': 'Bearer <your_token_here>',
    'Content-Type': 'application/json'
  },
  body: {
    message: 'Can you help me cancel my subscription?'
  }
};

// Get specific conversation
const GET_CONVERSATION = {
  method: 'GET',
  url: 'http://localhost:5000/api/chat/conversations/<conversation_id>',
  headers: {
    'Authorization': 'Bearer <your_token_here>'
  }
};

// Get all user conversations
const GET_USER_CONVERSATIONS = {
  method: 'GET',
  url: 'http://localhost:5000/api/chat/conversations',
  headers: {
    'Authorization': 'Bearer <your_token_here>'
  }
};

// ============================================
// 3. TICKET ENDPOINTS
// ============================================

// Create a ticket
const CREATE_TICKET = {
  method: 'POST',
  url: 'http://localhost:5000/api/tickets',
  headers: {
    'Authorization': 'Bearer <your_token_here>',
    'Content-Type': 'application/json'
  },
  body: {
    subject: 'Billing Issue - Double Charge',
    description: 'I was charged twice for my monthly subscription on Feb 27',
    priority: 'high',
    category: 'billing'
  }
};

// Get user tickets
const GET_USER_TICKETS = {
  method: 'GET',
  url: 'http://localhost:5000/api/tickets',
  headers: {
    'Authorization': 'Bearer <your_token_here>'
  }
};

// Get specific ticket
const GET_TICKET = {
  method: 'GET',
  url: 'http://localhost:5000/api/tickets/<ticket_id>',
  headers: {
    'Authorization': 'Bearer <your_token_here>'
  }
};

// Update ticket (agent/admin only)
const UPDATE_TICKET = {
  method: 'PATCH',
  url: 'http://localhost:5000/api/tickets/<ticket_id>',
  headers: {
    'Authorization': 'Bearer <agent_token_here>',
    'Content-Type': 'application/json'
  },
  body: {
    status: 'resolved',
    resolution: 'Refunded duplicate charge. Customer has been credited.'
  }
};

// Get all tickets (admin only)
const GET_ALL_TICKETS = {
  method: 'GET',
  url: 'http://localhost:5000/api/admin/tickets',
  headers: {
    'Authorization': 'Bearer <admin_token_here>'
  }
};

// ============================================
// CURL EXAMPLES
// ============================================

/*
// Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@example.com",
    "username":"username",
    "password":"password123",
    "fullName":"John Doe",
    "role":"customer"
  }'

// Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@example.com",
    "password":"password123"
  }'

// Start conversation
curl -X POST http://localhost:5000/api/chat/conversations \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message":"I need help with my order"
  }'

// Create ticket
curl -X POST http://localhost:5000/api/tickets \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "subject":"Issue Title",
    "description":"Detailed description",
    "priority":"medium"
  }'
*/

module.exports = {
  REGISTER,
  LOGIN,
  VERIFY_TOKEN,
  START_CONVERSATION,
  SEND_MESSAGE,
  GET_CONVERSATION,
  GET_USER_CONVERSATIONS,
  CREATE_TICKET,
  GET_USER_TICKETS,
  GET_TICKET,
  UPDATE_TICKET,
  GET_ALL_TICKETS
};
