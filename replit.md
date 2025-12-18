# Nexus AI Solutions - AI IT Startup Web Application

## Overview
A production-ready AI-powered IT startup web application featuring:
- User authentication with JWT tokens
- AI chatbot for IT/DevOps queries using OpenAI's GPT-5
- User dashboard with chat history management
- Contact form system for inquiries
- Admin panel for managing users and contacts
- Modern responsive UI with professional IT startup branding

## Architecture

### Frontend (client/)
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack React Query
- **Styling**: Tailwind CSS with shadcn/ui components
- **Theme**: Dark/light mode with ThemeProvider
- **Authentication**: AuthContext with JWT localStorage

### Backend (server/)
- **Framework**: Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **AI Integration**: OpenAI GPT-5 for chat responses

### Shared (shared/)
- **schema.ts**: Drizzle schemas for users, chat_sessions, contacts
- Type definitions and Zod validation schemas

## Key Files
- `client/src/App.tsx` - Main app with routing
- `client/src/lib/auth.tsx` - Authentication context
- `client/src/lib/theme.tsx` - Theme provider
- `client/src/pages/` - All page components
- `server/routes.ts` - API endpoints
- `server/storage.ts` - Database storage layer
- `server/db.ts` - Database connection
- `shared/schema.ts` - Data models

## API Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PATCH /api/users/profile` - Update profile
- `POST /api/chat` - Send chat message
- `GET /api/chat/history` - Get chat sessions
- `DELETE /api/chat/session/:id` - Delete session
- `POST /api/contact` - Submit contact form
- `GET /api/admin/stats` - Admin stats
- `GET /api/admin/users` - List users
- `GET /api/admin/contacts` - List contacts

## User Preferences
- Design follows Linear/Vercel/Stripe-inspired aesthetic
- Inter font for UI, Space Grotesk for headings
- Blue primary color (hue 217)
- Consistent spacing and minimal design

## Recent Changes
- December 18, 2025: Initial implementation completed
  - Full authentication flow with JWT
  - AI chat with OpenAI integration
  - PostgreSQL database with Drizzle ORM
  - All pages implemented with shadcn/ui components
