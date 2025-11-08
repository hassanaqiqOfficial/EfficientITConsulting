# Efficient IT Consulting - Enterprise IT Services Platform

## Overview

This is a full-stack web application for Efficient IT Consulting, an enterprise IT services company. The platform provides a marketing website with lead generation capabilities through training registrations and contact forms, and an admin dashboard for managing submissions and advertisements. It aims to present a professional image, consistent with Fortune 500 consulting firms, while efficiently capturing and managing client leads.

## Recent Changes (November 8, 2025)

**Dynamic Content Management System** (Latest):
- Added full admin panel CMS for IT Trainings and IT Roles with database integration
- Database schema expanded:
  - `trainings` table: icon, title, description, duration, level, active status
  - `it_roles` table: icon, category, title, description, skills array, active status
- Admin Dashboard now has 5 management tabs:
  - Overview (statistics dashboard)
  - Registrations (training registration submissions)
  - Contacts (contact form submissions)
  - Advertisements (banner ads management)
  - **Trainings (create/edit/delete IT training programs)** - NEW
  - **IT Roles (create/edit/delete IT staffing roles)** - NEW
- Public-facing pages (Training, IT Roles) now fetch live data from API
- Icon mapping system: stores icon names as strings, renders as Lucide components
- Form validation with react-hook-form + zod for all admin forms
- Mutations properly invalidate both admin and public TanStack Query caches
- Skills stored as string arrays for IT Roles with comma-separated input UI

**Consulting Page Service Expansion**:
- Expanded consulting services from 6 to 10 comprehensive offerings
- Added specific services requested: VAPT, Oracle consultation, web/mobile development, incident response
- Services now include:
  - Cyber Security VAPT Services (vulnerability assessment and penetration testing)
  - Cyber Security Compliance Audit (security audits and compliance)
  - Web & Mobile App Development (custom software product development)
  - Incident Response & Management (security incident response)
  - Oracle Consultation & Implementation (Oracle database services)
  - Data Management & Modernization (data systems optimization)
  - Infrastructure Optimization (IT infrastructure enhancement)
  - Cloud Migration & Strategy (AWS, Azure, GCP)
  - Technology Implementation (technology adoption guidance)
  - Business Continuity Planning (disaster recovery)
- Each service has distinct icon for visual differentiation
- Aligns with home page features and client testimonials

**Client Testimonials Enhancement**:
- Added testimonial about Cyber Security VAPT (Vulnerability Assessment and Penetration Testing) services
  - Features Chief Information Security Officer from SecureBank Financial
  - Highlights vulnerability identification, security audit, penetration testing, and compliance
- Added testimonial about Software Product Development services
  - Features CEO from HealthTech Innovations
  - Emphasizes end-to-end development, mobile/web applications, and scalable solutions
- Increased total testimonials from 3 to 5 for better variety and credibility
- Testimonials carousel now showcases expertise in cyber security and development

**IT Consulting Service Updates**:
- Updated IT Consulting service card features on home page with specific offerings:
  - Cyber Security Compliance Audit
  - Vulnerability Assessment
  - Web/Mobile App Development
  - Incident Response
- Replaced generic features with actionable, specific service descriptions
- Better alignment with technology expertise showcased on the page

**Technology Expertise Showcase**:
- Added "Technology Expertise" section to home page featuring industry buzz words
- Displays 22 expertise area badges including Silicon Valley Talent, Cyber Security, Website Development, Mobile App Development, Oracle Consultation, and more
- Updated hero subtitle to prominently feature key terms
- Enhances SEO and showcases comprehensive technology capabilities

**Custom Branding Integration**:
- Added custom company icon as browser favicon
- Replaced generic logo with custom "EFFICIENT IT CONSULTING" branding in navigation
- Fixed routing structure to ensure Navigation appears on all public pages

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build**: React 18 with TypeScript, using Vite.
**Routing**: Client-side routing with Wouter for public marketing pages, registration flows, and admin authentication/dashboard.
**State Management**: TanStack Query for server state management with aggressive caching (staleTime: Infinity), and React hooks for local component state.
**UI & Styling**: shadcn/ui components built on Radix UI primitives, styled with Tailwind CSS. The design system is professional, inspired by leading consulting firms, utilizing Inter font, a HSL-based color scheme with light/dark themes, and a responsive 12-column grid layout.
**Form Handling**: React Hook Form with Zod for type-safe form validation and submissions.
**Branding**: Custom company icon as favicon and logo in navigation for consistent branding.
**Responsiveness**: Enhanced mobile responsiveness across all key pages and dashboard elements.

### Backend Architecture

**Framework**: Express.js server with TypeScript, running in ESM mode.
**Session Management**: Express-session with in-memory storage, httpOnly cookies, and environment-based secure flags.
**API Design**: RESTful API supporting public and admin-only endpoints for training registrations, contact submissions, advertisements, and authentication.
**Authentication**: Simple session-based authentication with bcrypt for password hashing. `requireAuth` middleware protects admin routes.
**Data Storage**: Currently uses in-memory storage (`MemStorage`) for users, training registrations, contact submissions, and advertisements. Designed with an abstracted `IStorage` interface for future database integration.
**Advertisement Image Upload**: Multer middleware handles multipart file uploads for advertisements, including file type/size validation (PNG, JPEG, WebP; max 5MB). Images are stored in `uploads/ads/` with unique UUIDs and served statically. Automatic cleanup of image files on ad deletion.

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL (Neon serverless).
**Database Schema**: Defines tables for `users` (admin), `training_registrations`, `contact_submissions`, and `advertisements`.
**Migration**: Drizzle Kit for schema migrations.
**Connection**: Uses Neon serverless PostgreSQL via `DATABASE_URL`.
**Note**: Database integration is configured but current runtime uses in-memory storage.

### Authentication and Authorization

**Admin Authentication**: Username/password authentication with bcrypt hashing (10 rounds). Server-side sessions with 24-hour expiration.
**Authorization**: Middleware-based route protection (`requireAuth`) for admin-only access.
**Security**: Bcrypt for password hashing, httpOnly cookies for session security, secure flag enabled in production.

### Feature Specifications

**Contact Form**: Captures user inquiries (name, email, phone, subject, message) via `/api/contact-submissions` and stores them for admin review. Admins can view and update submission status.
**Training Registration**: Allows users to register for training programs, storing details via `/api/training-registrations` for admin management.
**Advertisement Management**: Admin panel for creating, updating, and deleting advertisements. Features image upload with real-time preview, active status toggling, and automatic file cleanup. Active ads are displayed on the public home page, served via `/api/public/advertisements`.
**Admin Dashboard**: Provides overview statistics, management for registrations, contact submissions, and advertisements. Includes loading states and error handling.

## External Dependencies

**Database**: Neon Serverless PostgreSQL (`@neondatabase/serverless`).
**UI Components**: Radix UI primitives, Lucide React for iconography, React Icons (Simple Icons).
**Styling**: Tailwind CSS, PostCSS with Autoprefixer.
**Development Tools**: Vite, Replit-specific plugins (error overlays, cartographer, dev banners), TypeScript.
**Form Validation**: Zod schemas (`@hookform/resolvers`).