# Overview

This is a full-stack e-commerce application built with React and Express.js, designed as a product catalog with shopping functionality. The application features a customer-facing storefront and an admin panel for product management. Users can browse products, view details, leave ratings, and contact sellers via WhatsApp integration. Admins can manage products, ratings, and system settings through a protected admin interface accessible via PIN authentication.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client uses a modern React setup with TypeScript and Vite as the build tool. The UI is built with shadcn/ui components and Tailwind CSS for styling, following a component-based architecture with clear separation between pages and reusable components.

**Key Frontend Patterns:**
- Component composition with shadcn/ui primitives
- React Query for server state management and caching
- Custom hooks for business logic (admin authentication, mobile detection, flash sale timer)
- Modal-based interactions for product details, forms, and authentication
- Responsive design with mobile-first approach

**State Management:**
- React Query handles all server state and API caching
- Local state managed with React hooks
- Admin authentication state persisted in memory with keyboard shortcut activation

## Backend Architecture

The server follows a RESTful API design using Express.js with TypeScript. The architecture separates concerns between routing, storage, and server configuration.

**API Structure:**
- RESTful endpoints for products (`/api/products`)
- RESTful endpoints for ratings (`/api/ratings`) 
- Settings management (`/api/settings`)
- CRUD operations with proper HTTP status codes
- Request logging middleware for API monitoring

**Storage Layer:**
- Abstracted storage interface (`IStorage`) for flexibility
- In-memory storage implementation with sample data
- Database schema defined with Drizzle ORM for future PostgreSQL migration
- Structured data models for products, ratings, users, and settings

## Data Models

**Products:** Support name, description, pricing (original/discount), images, flags (bestseller, flash sale), and custom WhatsApp messages.

**Ratings:** Link to products with user name, rating score (1-5), and message.

**Settings:** Key-value store for system configuration (WhatsApp number, etc.).

**Users:** Basic user structure for future authentication expansion.

## Authentication & Security

Admin access uses PIN-based authentication (hardcoded: "210381") activated via keyboard shortcut (Ctrl+Alt). No traditional user authentication is implemented - the focus is on catalog browsing and admin management.

## Build & Development

The application uses a monorepo structure with shared TypeScript types and schemas. Vite handles client-side bundling with React Fast Refresh, while the server uses tsx for TypeScript execution in development. Production builds compile both client and server assets.

# External Dependencies

## Database
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments
- Database URL configuration required via environment variables

## UI Framework
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI primitives for accessibility and functionality
- **Lucide React**: Icon library for consistent iconography

## State Management & API
- **@tanstack/react-query**: Server state management and data fetching
- **React Hook Form**: Form validation and management
- **Zod**: Schema validation for type safety

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS & Autoprefixer**: CSS processing and browser compatibility

## Communication
- **WhatsApp Integration**: Direct messaging functionality via WhatsApp Web URLs for customer contact

## Styling & Fonts
- **Google Fonts**: Typography (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **CSS Variables**: Design system with light/dark theme support
- **Font Awesome**: Icon library for admin interface

## Session Management
- **connect-pg-simple**: PostgreSQL session store for future session management
- **Express Session**: Session middleware setup prepared for authentication expansion