# Customer Service Chatbot - Copilot Instructions

## Project Overview
A Node.js backend service for a customer service chatbot with MongoDB database, JWT authentication with role-based access control, and OpenAI API integration for intelligent response generation.

## Tech Stack
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with role-based access control (RBAC)
- **AI**: OpenAI API for intent classification and response generation
- **Environment Management**: dotenv for configuration

## Key Components
- `/src/models` - MongoDB schemas (User, Conversation, Ticket, Intent)
- `/src/controllers` - Request handlers for chat, user, and ticket endpoints
- `/src/routes` - API route definitions
- `/src/middleware` - JWT authentication and RBAC authorization
- `/src/services` - OpenAI integration and business logic
- `/src/config` - Database and OpenAI configuration
- `/src/utils` - Helper functions and constants

## Setup Instructions
1. Install dependencies: `npm install`
2. Create `.env` file from `.env.example`
3. Add your MongoDB URI, OpenAI API key, and JWT secret
4. Start development server: `npm run dev`
5. Production build: `npm start`

## Available Scripts
- `npm run dev` - Start with nodemon (development)
- `npm start` - Start production server
- `npm test` - Run tests
