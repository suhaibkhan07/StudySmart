# Overview

This is a modern e-commerce fashion website built with a full-stack architecture. The application features a minimalist design focused on showcasing clothing products with a clean, editorial-inspired aesthetic. It includes product browsing, detailed product views, shopping cart functionality, contact forms, and newsletter subscription. The site is designed for a contemporary fashion brand targeting style-conscious consumers aged 20-45 who value timeless design and quality craftsmanship.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool and development server
- **Routing**: Wouter for client-side routing with file-based route structure
- **UI Framework**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: Zustand for cart state management with persistence
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with custom CSS variables for theming, Google Fonts integration (Inter, DM Sans, Architects Daughter, Fira Code, Geist Mono)

## Backend Architecture
- **Runtime**: Node.js with Express.js as the web framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for products, cart, contact, and newsletter operations
- **Session Management**: Express sessions with PostgreSQL session storage
- **Development**: Hot module replacement and live reloading in development mode

## Data Storage Solutions
- **Database**: PostgreSQL with Neon Database as the serverless provider
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema**: Structured tables for products, cart items, contacts, and newsletter subscriptions
- **Development Storage**: In-memory storage implementation for development/testing with seeded sample data
- **Migrations**: Drizzle Kit for database schema migrations and management

## Component Architecture
- **Design System**: Modular component library with consistent theming using CSS custom properties
- **Layout Components**: Reusable header, footer, and navigation components
- **Product Components**: Specialized components for product display, cards, and grids
- **Cart System**: Drawer-based shopping cart with real-time updates
- **Form Components**: Contact forms and newsletter subscription with validation

## Build and Development
- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript**: Strict type checking with path aliases for clean imports
- **Development**: Express server with Vite middleware integration for seamless full-stack development
- **Production**: Separate build processes for frontend (static assets) and backend (Node.js bundle)

# External Dependencies

## Database and Storage
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support
- **Connect PG Simple**: PostgreSQL session store for Express sessions

## UI and Design
- **Shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility and flexibility
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Custom font loading (Inter, DM Sans, Architects Daughter, Fira Code, Geist Mono)

## Frontend Libraries
- **React**: Core UI library with TypeScript support
- **Wouter**: Lightweight client-side routing
- **TanStack Query**: Data fetching and caching library
- **Zustand**: Lightweight state management with persistence
- **React Hook Form**: Form handling with validation
- **Date-fns**: Date utility library

## Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast bundler for production builds
- **TypeScript**: Type checking and compilation
- **PostCSS**: CSS processing with Autoprefixer
- **Replit Integration**: Development environment integration with error overlay and cartographer

## Validation and Utilities
- **Zod**: Schema validation library integrated with Drizzle
- **Class Variance Authority**: Utility for managing component variants
- **CLSX**: Conditional CSS class utility
- **Tailwind Merge**: Utility for merging Tailwind classes