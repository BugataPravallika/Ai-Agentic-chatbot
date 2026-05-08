# EduReach Platform - AI Agentic Chatbot

A modern full-stack educational platform featuring an AI-powered chatbot for intelligent learning assistance.

## Project Overview

EduReach is designed to provide an interactive learning experience through an intelligent chatbot that leverages LangChain and Google Generative AI. The platform consists of a robust Node.js backend with MongoDB integration and a responsive frontend.

## Backend Features

- **Authentication System**: User registration, login, and JWT-based authorization
- **Database Integration**: MongoDB with Mongoose ODM for reliable data persistence
- **API Routes**: RESTful API endpoints for authentication and user management
- **Security**: Password hashing, middleware-based authentication, CORS configuration
- **Error Handling**: Centralized error handling middleware
- **Environment Configuration**: Environment-based configuration management

## Tech Stack

### Backend
- **Runtime**: Node.js 25.6.1
- **Framework**: Express 5.2.1
- **Database**: MongoDB 9.2.1
- **Authentication**: JWT, bcryptjs
- **AI Integration**: LangChain, Google Generative AI

### Setup & Installation

#### Prerequisites
- Node.js 24+ installed
- MongoDB Community Edition running locally
- npm or yarn package manager

#### Installation

1. Clone the repository:
```bash
git clone https://github.com/BugataPravallika/Ai-Agentic-chatbot.git
cd Ai-Agentic-chatbot
```

2. Install dependencies:
```bash
cd server
npm install
```

3. Configure environment variables:
```bash
# Create .env file in server directory
PORT=5000
MONGODB_URI=mongodb://localhost:27017/edureach
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

4. Start the development server:
```bash
npm run dev
```

The server will run at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get JWT token
- `GET /api/auth/me` - Get current user profile (requires authentication)

## Project Structure

```
edureach-platform/
├── server/
│   ├── src/
│   │   ├── app.ts              # Express app configuration
│   │   ├── server.ts           # Server entry point
│   │   ├── config/
│   │   │   └── database.config.ts
│   │   ├── controllers/
│   │   │   └── auth.controller.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   └── error-handler.middleware.ts
│   │   ├── models/
│   │   │   └── user.model.ts
│   │   ├── routes/
│   │   │   └── auth.routes.ts
│   │   ├── services/
│   │   ├── utils/
│   │   │   ├── jwt.util.ts
│   │   │   └── password.util.ts
│   │   └── knowledge-base/
│   ├── package.json
│   └── tsconfig.json
```

## Development

### Available Scripts

```bash
# Start development server with file watching
npm run dev

# Build TypeScript
npm run build

# Run production server
npm start
```

## Author

[Pravallika Bugata](https://github.com/BugataPravallika)

## License

MIT
