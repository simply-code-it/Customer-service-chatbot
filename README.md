# Customer Service Chatbot API

A sophisticated Node.js backend service for a customer service chatbot featuring MongoDB persistence, JWT-based authentication with role-based access control (RBAC), and OpenAI API integration for intelligent response generation and intent classification.

## Features

✨ **AI-Powered Chat**
- OpenAI GPT integration for natural language processing
- Intent classification and sentiment analysis
- Intelligent conversation context management
- Automatic escalation for complex issues

🔐 **Security & Authentication**
- JWT-based authentication
- Role-based access control (RBAC) - Customer, Agent, Admin
- Password hashing with bcryptjs
- Token expiration handling

📊 **Ticket Management**
- Create and manage support tickets
- Automatic ticket numbering
- Priority and status tracking
- Agent assignment capabilities

💾 **Data Persistence**
- MongoDB for reliable data storage
- Mongoose ODM for schema validation
- Indexed collections for performance

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB & Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs, helmet, CORS
- **AI**: OpenAI API
- **Development**: nodemon

## Project Structure

```
src/
├── config/
│   └── database.js           # MongoDB connection setup
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── chatController.js     # Chat/conversation handling
│   └── ticketController.js   # Ticket management
├── middleware/
│   ├── authenticate.js       # JWT verification
│   ├── authorize.js          # Role-based authorization
│   └── errorHandler.js       # Global error handling
├── models/
│   ├── User.js              # User schema with roles
│   ├── Conversation.js      # Chat conversation schema
│   ├── Ticket.js            # Support ticket schema
│   └── Intent.js            # Intent definition schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── chatRoutes.js        # Chat endpoints
│   └── ticketRoutes.js      # Ticket endpoints
├── services/
│   ├── authService.js       # Authentication business logic
│   ├── chatService.js       # Chat service logic
│   └── openaiService.js     # OpenAI API integration
├── utils/
│   ├── constants.js         # App-wide constants
│   └── logger.js            # Logging utility
└── server.js                # Express app setup
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- OpenAI API key
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   cd "c:\Users\prade\Desktop\JavaScript\6-projects\resume projects"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```
   MONGODB_URI=mongodb://localhost:27017/customer-chatbot
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_secret_key_here
   OPENAI_API_KEY=your_openai_key_here
   OPENAI_MODEL=gpt-3.5-turbo
   CORS_ORIGIN=http://localhost:3000
   LOG_LEVEL=debug
   ```

5. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

6. **Start the server**
   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

The server will be running at `http://localhost:5000`

## API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "fullName": "John Doe",
  "role": "customer"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": {
    "userId": "...",
    "email": "user@example.com",
    "username": "username",
    "role": "customer",
    "token": "eyJhbGc..."
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "user": {
    "userId": "...",
    "email": "user@example.com",
    "token": "eyJhbGc..."
  }
}
```

#### Verify Token
```http
GET /api/auth/verify
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Token is valid",
  "user": {
    "userId": "...",
    "email": "...",
    "role": "..."
  }
}
```

### Chat Endpoints

#### Start Conversation
```http
POST /api/chat/conversations
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "I need help with my order"
}

Response: 201 Created
{
  "message": "Conversation started",
  "conversation": {
    "_id": "...",
    "userId": "...",
    "messages": [...],
    "status": "active"
  }
}
```

#### Send Message
```http
POST /api/chat/conversations/:conversationId/messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "Can you help me track my order?"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "conversationId": "...",
    "response": "I'll help you track your order...",
    "intent": "order_tracking",
    "sentiment": "neutral",
    "escalated": false
  }
}
```

#### Get Conversation
```http
GET /api/chat/conversations/:conversationId
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "conversation": {
    "_id": "...",
    "userId": "...",
    "messages": [...],
    "status": "active",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

#### Get User Conversations
```http
GET /api/chat/conversations
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "count": 5,
  "conversations": [...]
}
```

### Ticket Endpoints

#### Create Ticket
```http
POST /api/tickets
Authorization: Bearer <token>
Content-Type: application/json

{
  "subject": "Billing Issue",
  "description": "I was charged twice for my subscription",
  "priority": "high",
  "category": "billing",
  "conversationId": "..."
}

Response: 201 Created
{
  "message": "Ticket created successfully",
  "ticket": {
    "_id": "...",
    "ticketNumber": "TKT-1708960000000-1",
    "userId": "...",
    "subject": "Billing Issue",
    "status": "open",
    "priority": "high"
  }
}
```

#### Get User Tickets
```http
GET /api/tickets
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "count": 3,
  "tickets": [...]
}
```

#### Get Specific Ticket
```http
GET /api/tickets/:ticketId
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "ticket": {
    "_id": "...",
    "ticketNumber": "TKT-...",
    "subject": "...",
    "status": "open"
  }
}
```

#### Update Ticket (Agent/Admin)
```http
PATCH /api/tickets/:ticketId
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "resolved",
  "resolution": "Issue refunded successfully"
}

Response: 200 OK
{
  "message": "Ticket updated successfully",
  "ticket": {...}
}
```

#### Get All Tickets (Admin Only)
```http
GET /api/admin/tickets
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "count": 42,
  "tickets": [...]
}
```

## Authentication & Authorization

### User Roles

1. **Customer**: Regular users who can chat and create tickets
2. **Agent**: Support staff who can handle escalated issues and update tickets
3. **Admin**: Full system access

### JWT Token Structure

```json
{
  "userId": "...",
  "email": "user@example.com",
  "username": "username",
  "role": "customer",
  "iat": 1708960000,
  "exp": 1709565000
}
```

### Using Tokens

Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## OpenAI Integration

The chatbot uses OpenAI's API for:
- **Intent Classification**: Categorizes user messages (greeting, billing, support, etc.)
- **Sentiment Analysis**: Determines user mood (positive, neutral, negative)
- **Response Generation**: Creates intelligent, context-aware responses

### Intents Supported

- `greeting` - User greeting
- `billing_inquiry` - Questions about billing
- `technical_support` - Technical issues
- `product_information` - Product details
- `complaint` - Customer complaints
- `refund_request` - Refund requests
- `general_question` - General questions
- `escalation_required` - Issues needing human agent

### Automatic Escalation

Messages are automatically escalated to agents when:
- Intent confidence is low (<60%)
- Sentiment is negative
- Intent is explicitly `escalation_required`

## Error Handling

The API provides consistent error responses:

```json
{
  "error": {
    "message": "Error description",
    "status": 400,
    "timestamp": "2024-02-27T10:30:00.000Z"
  }
}
```

### Common Error Codes

- `400` - Bad Request (missing required fields)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

## Development

### Running Tests
```bash
npm test
```

### Database Seeding

Create initial intents (recommended):

```javascript
const Intent = require('./src/models/Intent');

const intents = [
  {
    label: 'billing_inquiry',
    description: 'Customer asking about bills or payments',
    examples: ['How much was I charged?', 'Why is my bill so high?']
  },
  // ... more intents
];

Intent.insertMany(intents);
```

### Debugging

Enable debug logging by setting `LOG_LEVEL=debug` in `.env`

```javascript
// In any file
const logger = require('./utils/logger');
logger.debug('Message', { data: 'value' });
```

## Best Practices

1. **Security**
   - Always use HTTPS in production
   - Rotate JWT secrets regularly
   - Use strong, unique passwords
   - Keep OpenAI API key secure

2. **Performance**
   - Index frequently queried fields in MongoDB
   - Cache conversation contexts
   - Implement rate limiting for API calls

3. **Monitoring**
   - Set up error tracking (Sentry, etc.)
   - Monitor OpenAI API usage
   - Track conversation metrics

4. **Scalability**
   - Use MongoDB Connection Pooling
   - Implement job queues for async tasks
   - Consider microservices for high load

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running. If using Atlas, check connection string and IP whitelist.

### OpenAI API Error
```
Error: Invalid API key
```
**Solution**: Verify `OPENAI_API_KEY` is correct in `.env`

### CORS Error
**Solution**: Update `CORS_ORIGIN` in `.env` to match your frontend URL

### JWT Token Expired
**Solution**: Implement token refresh mechanism or ask user to login again

## Future Enhancements

- [ ] WebSocket support for real-time conversations
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Integration with other AI models
- [ ] Voice message support
- [ ] File upload handling
- [ ] Advanced conversation routing
- [ ] Conversation templates

## License

MIT

## Support

For issues and questions, please create a GitHub issue or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: February 2024
