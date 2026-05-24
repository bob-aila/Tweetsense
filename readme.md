# SentimentAI - Twitter & Reddit Analytics

## Overview

SentimentAI is a real-time sentiment analysis platform for social media streams, specifically Twitter and Reddit. The application analyzes text content using the AFINN-165 sentiment analysis algorithm to classify posts as positive, negative, or neutral. It provides a dashboard for visualizing sentiment trends, manual text analysis capabilities, and a live monitoring feed for Twitter searches.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling

**Routing**: wouter for client-side routing (lightweight alternative to React Router)

**State Management**: TanStack Query (React Query) for server state management and data fetching

**Key Design Decisions**:
- Component-based architecture with reusable UI components from shadcn/ui
- Custom theme using CSS variables for dark analytics-focused aesthetic
- Client-side routing with three main pages: Dashboard, Manual Analysis, and Live Monitor
- Real-time data visualization using recharts library

### Backend Architecture

**Server Framework**: Express.js running on Node.js

**Language**: TypeScript with ES modules

**API Design**: RESTful endpoints for Twitter search and sentiment analysis

**Key Design Decisions**:
- Separation of concerns with dedicated modules for Twitter API integration, sentiment analysis, and storage
- In-memory storage using a custom MemStorage class (no database persistence in current implementation)
- Middleware for JSON parsing and request logging
- Static file serving for production builds

### Data Storage

**Current Implementation**: In-memory storage using Map data structures

**Database Schema**: Drizzle ORM configured with PostgreSQL schema definition (database not actively used)

**Rationale**: The application currently uses in-memory storage for simplicity, but includes Drizzle ORM configuration with a users table schema, suggesting future database integration plans. The schema includes basic user authentication structure with username and password fields.

### Authentication & Authorization

**Current State**: Authentication infrastructure is partially implemented but not actively used

**Components**:
- User schema defined in Drizzle with id, username, and password fields
- Storage interface includes user CRUD methods
- No active authentication middleware or session management in routes

**Design Note**: The codebase includes foundations for user authentication (schema, storage methods) but the current routes don't enforce authentication, suggesting this is a planned feature.

## External Dependencies

### Third-Party APIs

**Twitter API v2**: 
- Used for recent tweet search endpoint (`/2/tweets/search/recent`)
- Requires bearer token authentication
- Fetches tweet metadata including text, author info, timestamps, and engagement metrics
- Configured for up to 100 tweets per request

### Third-Party Libraries

**Sentiment Analysis**:
- `sentiment` npm package for AFINN-165 based text analysis
- Provides sentiment scoring, word tokenization, and positive/negative word identification
- Used both client-side and server-side for consistent analysis

**UI Components**:
- Radix UI primitives for accessible component foundations
- Lucide React for iconography
- Recharts for data visualization (bar charts, pie charts)
- Framer Motion for animations

**Development Tools**:
- Replit-specific plugins for development banner, error overlay, and cartographer
- Custom Vite plugin for meta image URL updates

### Database Service

**Neon Serverless PostgreSQL**:
- Configured via `@neondatabase/serverless` package
- Connection via DATABASE_URL environment variable
- Drizzle ORM for schema management and migrations
- Not actively used in current implementation (in-memory storage preferred)

### Build & Development

**Vite Configuration**:
- Custom meta images plugin for OpenGraph tag updates
- Development mode includes HMR and Replit-specific tooling
- Production build outputs to dist/public directory

**esbuild**:
- Server-side bundling with selective dependency bundling
- Allowlist of specific dependencies to reduce cold start times
- External dependencies excluded from bundle for efficiency
