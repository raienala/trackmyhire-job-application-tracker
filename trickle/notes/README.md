# TrackMyHire - Job Application Tracker SaaS

## Project Overview
TrackMyHire is a modern, all-in-one job search management platform designed for students, recent graduates, and active job seekers. It replaces scattered spreadsheets with a centralized dashboard to track applications, manage resumes, monitor interviews, and stay on top of follow-ups.

## Business Model
- **Free Tier**: Unlimited applications, 3 resume uploads, core tracking features
- **Pro Tier**: $9.99/month or $79/year - Unlimited resumes, full analytics, priority support, data export

## Application Status Pipeline (8 Stages)
1. **Saved** (#6B7280) - Job bookmarked, not yet applied
2. **Applied** (#3B82F6) - Application submitted
3. **Under Review** (#F59E0B) - Employer reviewing application
4. **Interview Scheduled** (#8B5CF6) - Interview confirmed
5. **Final Round** (#EC4899) - Advanced to final interviews
6. **Offer Received** (#10B981) - Job offer extended
7. **Rejected** (#EF4444) - Application unsuccessful
8. **Archived** (#9CA3AF) - Removed from active view

## Current Implementation Status

### ✅ Completed Pages
- **Landing Page** (`index.html`) - Marketing homepage with hero, features, pricing, testimonials
- **Sign Up** (`signup.html`) - User registration with validation
- **Login** (`login.html`) - User authentication
- **Dashboard** (`dashboard.html`) - Main overview with KPIs and charts

### 🚧 Pages To Be Built
- Applications Page - Browse/filter/manage all job applications
- Resume Manager - Upload and organize multiple resume versions
- Interview Tracker - Log interviews, rounds, and results
- Follow-Up Reminders - Manage follow-up tasks
- Company Insights - Save company research notes
- Analytics Page (Pro) - Data-driven insights and charts

## Database Schema (Trickle Database)

### Tables to Create
1. **users** - User accounts and profiles
2. **job_applications** - All job application records
3. **resumes** - Resume file management
4. **interviews** - Interview tracking
5. **follow_up_reminders** - Reminder management
6. **company_insights** - Company research notes

## Technology Stack
- React 18 (production CDN)
- TailwindCSS for styling
- Chart.js for data visualization
- Lucide Icons (static font)
- Trickle Database for data persistence
- Supabase Auth for user authentication

## Color Theme
- Primary: #3B82F6 (Blue)
- Secondary: #EFF6FF (Light Blue)
- Accent: #10B981 (Green)
- Text Primary: #111827
- Text Secondary: #6B7280

## Key Features
- Supabase authentication with email verification
- 8-stage application pipeline tracking
- Multiple resume version management with tags
- Interview logging with rounds and results
- Smart follow-up reminders
- Company research repository
- Visual analytics dashboard (Pro)

## Authentication Flow
1. User signs up with email/password via Supabase Auth
2. Verification email sent to user
3. User clicks verification link in email
4. Redirected to `/onauthsuccess` page
5. Session created and user data synced with Trickle Database
6. Redirected to dashboard

## Next Steps
1. Set up database tables using `database_table_edit` tool
2. Build Applications page with full CRUD operations
3. Implement Resume Manager with file upload
4. Create Interview Tracker
5. Add Follow-Up Reminders system
6. Build Company Insights page
7. Implement Pro-tier Analytics dashboard
8. Add data export functionality (Pro)

## Notes
- Multi-page application (MPA) architecture
- No backend code - frontend only with Trickle Database
- Mobile-responsive design
- Free tier allows 3 resume uploads, Pro is unlimited
