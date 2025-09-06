# Overview

This is a full-stack React application built with Express.js and TypeScript that manages financial transactions. The application features a mobile-first user interface that displays transaction history with editing capabilities. Users can view and modify transaction details like amounts, descriptions, and timestamps through an intuitive interface.

The system is designed as a single-page application with a clean, modern UI using shadcn/ui components and Tailwind CSS for styling. The backend provides RESTful API endpoints for transaction management operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Mobile-First Design**: Responsive design optimized for mobile devices with status bar and header components

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API endpoints following standard HTTP methods
- **Request Handling**: Express middleware for JSON parsing, URL encoding, and request logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Mode**: Integrated with Vite for hot reloading in development

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Centralized schema definitions with Zod validation
- **Migrations**: Database migrations managed through Drizzle Kit
- **Development Storage**: In-memory storage implementation for development/testing
- **Connection**: Neon Database serverless PostgreSQL for production

## Authentication and Authorization
- **Session Management**: Uses connect-pg-simple for PostgreSQL session storage
- **User Schema**: Defined user table with username/password authentication
- **No Authentication UI**: Authentication endpoints defined but no frontend implementation yet

## API Structure
- **Transaction Management**: 
  - GET /api/transactions - Retrieve all transactions
  - GET /api/transactions/:id - Get single transaction
  - PATCH /api/transactions/:id - Update transaction details
- **Data Validation**: Request validation using Zod schemas
- **Error Responses**: Consistent JSON error responses with appropriate HTTP status codes
- **Type Safety**: Shared TypeScript types between frontend and backend

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe ORM for database operations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Utility for creating variant-based component APIs

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and compilation
- **ESBuild**: Production bundling for server code
- **Replit Integration**: Development environment plugins and error handling

## Frontend Libraries
- **TanStack React Query**: Server state management and data fetching
- **Wouter**: Lightweight routing library
- **React Hook Form**: Form state management with validation
- **date-fns**: Date manipulation and formatting utilities
- **clsx & tailwind-merge**: Utility functions for conditional styling