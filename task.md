# Redesign Checklist — Neo-Brutalist & Dual-Theme System

## Phase 1: Global Styles & Theme Settings
- `[x]` Update `frontend/src/app/globals.css` with Neo-Brutalist utility classes and theme-sensitive CSS variables
- `[x]` Define dark and light mode color schemes and offset shadow styles in Tailwind v4 theme

## Phase 2: Navigation & Shell Layouts
- `[x]` Update `frontend/src/app/layout.tsx` to inject the blocking theme-detecting script in the head to prevent FOIT
- `[x]` Redesign `frontend/src/components/Navbar.tsx` (Add theme toggle button and brutalist sidebar menu)
- `[x]` Redesign `frontend/src/components/Footer.tsx` into a high-contrast layout

## Phase 3: Home Page Sections Redesign
- `[x]` Redesign `frontend/src/components/Hero.tsx`
- `[x]` Redesign `frontend/src/components/About.tsx`
- `[x]` Redesign `frontend/src/components/Services.tsx`
- `[x]` Redesign `frontend/src/components/Projects.tsx`
- `[x]` Redesign `frontend/src/components/TechStack.tsx`
- `[x]` Redesign `frontend/src/components/Process.tsx`
- `[x]` Redesign `frontend/src/components/Founders.tsx`
- `[x]` Redesign `frontend/src/components/Testimonials.tsx`

## Phase 4: Estimate & Lead Submissions
- `[x]` Redesign `frontend/src/components/PricingCTA.tsx` and `frontend/src/components/BudgetEstimator.tsx`
- `[x]` Redesign `frontend/src/components/Contact.tsx` (Booking form, grids, calendar picker)

## Phase 5: Admin Panel Redesign
- `[x]` Redesign `frontend/src/app/admin/layout.tsx` (Sidebar, theme toggle, header)
- `[x]` Redesign `frontend/src/app/admin/login/page.tsx`
- `[x]` Redesign `frontend/src/app/admin/page.tsx` and `frontend/src/app/admin/AdminDashboardClient.tsx`
- `[x]` Redesign admin sub-pages (leads, consultations, projects, founders, services, testimonials, settings)

## Phase 6: Verification
- `[x]` Run TypeScript checks
- `[x]` Perform a full production build (`npm run build`)
- `[x]` Double check local styles and theme toggle persistence
