# Efficient IT Consulting - Enterprise IT Services Platform

## Overview

This is a full-stack web application for **Efficient IT Consulting**, an enterprise IT services company offering staffing, consulting, outsourcing, and training solutions. The platform serves as a marketing website with lead generation capabilities and an admin dashboard for managing submissions and advertisements.

The application is built as a modern React SPA with an Express backend, designed to present a premium, professional image aligned with Fortune 500 consulting firms while capturing leads through training registrations and contact forms.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (November 8, 2025)

**Advertisement Image Upload System** (Latest):
- Changed advertisement system from URL-based images to file upload capability
- Integrated Multer middleware for secure multipart file handling with validation:
  - File type restrictions: PNG, JPEG, WebP only
  - File size limit: 5MB maximum
  - Comprehensive error handling with meaningful user feedback
- Image upload features in admin panel:
  - File selection with hidden input triggered by styled button
  - Real-time image preview after file selection
  - Remove image functionality before submission
  - FormData submission instead of JSON for multipart uploads
- Backend file management:
  - Files stored in `uploads/ads/` directory with unique UUID filenames
  - Static file serving configured at `/uploads` route
  - Automatic file cleanup on advertisement deletion
  - Proper error handling with shared cleanup helper
- Schema update: Changed from `imageUrl` (text) to `imagePath` (local file path)
- All uploaded images display on public home page via served static paths
- Real-time cache invalidation ensures ads appear/disappear immediately when created, toggled, or deleted

**Advertisement Management System**:
- Implemented complete advertisement upload and management functionality in admin panel
- Added "Create New Advertisement" form with proper validation using React Hook Form + Zod schemas
- Form fields: Title (required), Position/Category (required), Image Upload (optional), Active status toggle
- Created `AdvertisementsSection` component that displays active ads on the home page under "Current Opportunities"
- Added public API endpoint `/api/public/advertisements` that returns only active advertisements
- Implemented server-side filtering via `storage.getActiveAdvertisements()` method for security
- Responsive grid layout (1 column mobile, 2 tablet, 3 desktop) for advertisement cards
- Admin can toggle active status and delete advertisements from the dashboard

**Production Authentication Fix**:
- Added `app.set('trust proxy', 1)` to fix session cookie issues behind Replit's reverse proxy
- Sessions now persist correctly in production deployments
- Secure cookies properly set when deployed to eitconsult.replit.app

**Mobile Responsiveness Improvements**:
- Updated HeroSection with improved responsive padding and text sizing (text-3xl sm:text-4xl md:text-5xl lg:text-6xl)
- Reduced minimum hero height on mobile (85vh on mobile, 90vh on larger screens)
- Made CTA buttons full-width on mobile, auto-width on larger screens
- Improved AdminDashboard header layout for mobile (stacked on small screens, row on larger)
- Enhanced ContactPage and RegistrationPage with better mobile padding and responsive text sizes
- Added responsive gaps and grid layouts across dashboard statistics

**Admin Dashboard Enhancements**:
- Added skeleton loading states for registrations and contacts tabs
- Implemented error handling with clear error messages and recovery options
- Improved empty state messaging to clarify that submissions will appear when received
- Loading states use pulse animations and prevent confusion between loading vs. empty states

**UI Updates**:
- Removed admin login link from footer as requested (not visible to public visitors)
- Maintained enterprise aesthetic across all responsive breakpoints

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite as the build tool.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router. The application follows a page-based architecture with routes for:
- Public marketing pages (Home, Staffing, Consulting, Outsourcing, Training, Roles, Contact)
- Registration flow for training programs
- Admin authentication and dashboard

**State Management**: TanStack Query (React Query) for server state management with aggressive caching strategies (staleTime: Infinity). Local component state handled with React hooks.

**UI Component Library**: shadcn/ui components built on Radix UI primitives, providing accessible, customizable components following the "new-york" style variant. Custom design system with Tailwind CSS for styling.

**Design System**: Professional enterprise design inspired by Accenture, Deloitte Digital, Stripe, and Linear. Typography uses Inter font family with a strict hierarchy system. Color scheme based on HSL variables with support for light/dark themes. Layout uses a 12-column grid system with max-width containers (7xl for full sections, 6xl for content-heavy, 4xl for text).

**Form Handling**: React Hook Form with Zod schema validation for type-safe form submissions.

### Backend Architecture

**Framework**: Express.js server with TypeScript, running in ESM mode.

**Session Management**: Express-session with in-memory session storage. Sessions configured with httpOnly cookies and environment-based secure flags. User authentication tracked via `req.session.userId`.

**API Design**: RESTful API with the following endpoints:
- `/api/training-registrations` - POST (public), GET/GET:id (admin-only)
- `/api/contact-submissions` - POST (public), GET/GET:id/PATCH:id (admin-only)
- `/api/advertisements` - POST/GET/PATCH/DELETE (admin-only)
- `/api/public/advertisements` - GET (public, returns only active ads)
- `/api/auth/login` - POST for admin authentication
- `/api/auth/logout` - POST for admin logout
- `/api/admin/stats` - GET dashboard statistics

**Authentication**: Simple session-based authentication with bcrypt password hashing. `requireAuth` middleware protects admin-only routes by checking for `req.session.userId`.

**Data Storage**: Currently using in-memory storage (`MemStorage` class) with maps for users, training registrations, contact submissions, and advertisements. Includes a default admin user initialized on startup. The storage interface (`IStorage`) is abstracted to allow future database implementation.

**Development Server**: Vite middleware integrated into Express for HMR and development builds. Production builds serve static files from dist/public.

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL (Neon serverless) with schema defined in `shared/schema.ts`.

**Database Schema**:
- `users` - Admin authentication (id, username, password)
- `training_registrations` - Training course signups (contact info, course selection, experience level, payment amount)
- `contact_submissions` - General inquiry forms (contact info, subject, message, status tracking)
- `advertisements` - Job/service advertisements (title, position, image, active status)

**Migration Strategy**: Drizzle Kit for schema migrations with push-based deployment (`npm run db:push`).

**Connection**: Uses Neon serverless PostgreSQL with WebSocket connections. Database credentials configured via `DATABASE_URL` environment variable.

**Note**: The application currently uses in-memory storage in the server implementation. Database integration is configured but not actively used in the runtime code - this allows for easy transition to persistent storage.

### Authentication and Authorization

**Admin Authentication**: Username/password authentication with bcrypt hashing (10 rounds). Sessions stored server-side with 24-hour expiration. Default admin credentials created on server initialization.

**Authorization Pattern**: Middleware-based route protection (`requireAuth`) that checks for valid session. Returns 401 for unauthorized access.

**Password Security**: Passwords hashed using bcrypt before storage. Plain-text passwords never stored. Verification performed via `bcrypt.compare()`.

**Session Security**: HttpOnly cookies prevent XSS attacks. Secure flag enabled in production. Session secrets should be configured via `SESSION_SECRET` environment variable (defaults to dev secret).

### External Dependencies

**Database**: Neon Serverless PostgreSQL via `@neondatabase/serverless` package. Requires `DATABASE_URL` environment variable.

**UI Components**: 
- Radix UI primitives for accessible component foundations
- Lucide React for iconography
- React Icons (specifically Simple Icons) for technology partner logos

**Styling**: 
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer for CSS processing
- Custom CSS variables for theming and design tokens

**Development Tools**:
- Vite for fast development and optimized production builds
- Replit-specific plugins for error overlays, cartographer, and dev banners
- TypeScript for type safety across frontend and backend

**Form Validation**: Zod schemas for runtime type validation, integrated with React Hook Form via `@hookform/resolvers`.

**Asset Management**: Static images stored in `attached_assets/generated_images/` directory, imported via Vite's asset handling.

## Feature Documentation

### Contact Form Data Flow

The contact form on `/contact` page captures customer inquiries and stores them in the admin panel for management:

1. **User Submission**: When users fill out the contact form at `/contact`, they provide:
   - Full name
   - Email address
   - Phone number (optional)
   - Subject
   - Message

2. **Data Storage**: Form submissions are stored in the backend via the `/api/contact-submissions` POST endpoint and saved in memory storage (can be migrated to database).

3. **Admin Access**: Submissions are accessible in the Admin Dashboard at `/admin/dashboard` under the "Contact Submissions" tab. Admins can:
   - View all contact submissions
   - See submission details (name, email, phone, subject, message)
   - Track status (new/in-progress/resolved)
   - Update status as they process inquiries

4. **Email Notifications**: Currently, submissions do NOT automatically send emails to admin@eitconsult.com. This feature can be added using an email service integration (e.g., SendGrid, Mailgun, or SMTP) if needed.

**Note**: To add email notifications, you would need to:
- Install an email service package
- Configure SMTP credentials or API keys
- Add email sending logic in the contact submission endpoint
- Send notification emails to admin@eitconsult.com when forms are submitted

### Training Registration Data Flow

Training registrations work similarly to contact forms:
- Users register at `/registration`
- Data is stored via `/api/training-registrations` POST endpoint
- Admins view and manage registrations in the Admin Dashboard

### Advertisement Management Data Flow

The advertisement system allows admins to create and manage promotional content displayed on the home page:

1. **Admin Creates Advertisement**: In the Admin Dashboard (`/admin/dashboard`), navigate to the "Advertisements" tab and fill out the form:
   - **Title** (required): e.g., "Senior Full Stack Developer"
   - **Position/Category** (required): e.g., "Remote - Full Time"
   - **Image Upload** (optional): Upload an image file (PNG, JPEG, or WebP, max 5MB)
   - **Active Status** (toggle): Whether the ad should be displayed publicly

2. **Image Upload Process**: 
   - Click "Select Image" button to choose a file
   - Preview appears immediately after selection
   - Option to remove image before submission
   - Form submits as multipart/form-data to handle file uploads
   - Backend validates file type and size using Multer middleware
   - Files stored in `uploads/ads/` with unique UUID filenames
   - Validation errors return clear 400 responses with actionable messages

3. **Data Storage**: Form submissions are validated using Zod schemas and stored via `/api/advertisements` POST endpoint in the in-memory storage (can be migrated to database). Uploaded images are stored on disk with paths saved in the database.

4. **Public Display**: Active advertisements are displayed on the home page under the "Current Opportunities" section via `/api/public/advertisements` GET endpoint. The public endpoint uses `storage.getActiveAdvertisements()` to return only active ads server-side for security. Images are served via the static `/uploads` route.

5. **Admin Management**: Admins can:
   - Toggle advertisements active/inactive (immediately appears/disappears from home page)
   - Delete advertisements (automatically removes image file from disk)
   - View all advertisements (both active and inactive)

6. **Cache Invalidation**: All advertisement mutations (create, toggle, delete) invalidate both admin and public TanStack Query caches, ensuring the home page immediately reflects changes.

7. **File Cleanup**: When an advertisement is deleted, the associated image file is automatically removed from the server's filesystem to prevent orphaned files.

**Note**: The "Apply Now" button on advertisement cards directs visitors to the contact form page.

### Admin Dashboard

Default admin credentials (should be changed in production):
- Username: `admin`
- Password: `admin123`

The dashboard provides:
- Overview statistics (total registrations, pending contacts, active ads)
- Training registrations management
- Contact submissions management and status tracking
- Advertisement creation and management with real-time updates