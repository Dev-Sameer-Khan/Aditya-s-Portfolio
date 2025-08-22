# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Turbo (opens at localhost:3000)
- `npm run build` - Build production version
- `npm start` - Start production server
- `npm run lint` - Run Next.js linting

## Project Architecture

This is a Next.js 15 portfolio website with App Router architecture featuring comprehensive page routing and dynamic content management.

### Core Technologies
- **Next.js 15** with App Router and TypeScript
- **Tailwind CSS v4** for styling with shadcn/ui components
- **GSAP + ScrollTrigger** for advanced animations and scroll-based interactions
- **Three.js** for 3D graphics and WebGL effects
- **Lenis** for smooth scrolling throughout the application

### Page Architecture & Routing

**Main Portfolio Pages**:
- **Home (`/`)** - Hero section with interactive Spotify-like player, draggable with magnetic positioning
- **About (`/about`)** - Personal story with flowing design, animated SVG paths, and scroll-triggered sections
- **Works (`/works`)** - Full-screen project showcase with clip-path animations and hover effects
- **Individual Projects (`/works/[slug]`)** - Dynamic routes for detailed project pages with comprehensive content sections
- **Contact (`/schedule-demo`)** - Booking form with embedded Google Calendar and email functionality
- **Let's Connect (`/join-up`)** - Social media links and contact information with modern card design

**Navigation System**:
- Fixed navbar with blur backdrop and scroll detection
- Mobile-responsive menu with smooth transitions
- Brand logo with animated dot and burst effects
- Direct Gmail integration for contact buttons

### Animation & Interaction System

**GSAP Integration**:
- ScrollTrigger-based animations for section reveals
- Character-by-character text animations using SplitText
- Smooth path drawing animations with strokeDasharray
- Magnetic hover effects and drag-and-drop functionality
- Clip-path animations for image reveals in works section

**Interactive Components**:
- Draggable music player with bounds checking and magnetic snapping
- Auto-gradient backgrounds with moving radial gradients
- Custom cursor with context-aware states
- Smooth scrolling with Lenis integration throughout all pages

### Content Management Architecture

**Works/Projects System**:
- Static project data with structured content (challenge, solution, process, results)
- Dynamic routing for individual project pages (`/works/[slug]`)
- Comprehensive project templates with gallery, tech stack, and metrics
- Hover states with category/year reveal and "View Project" CTA

**Contact & Communication**:
- Google Calendar integration with dynamic URL generation (avoids hydration errors)
- Direct Gmail compose links with pre-filled subjects
- Form handling with API routes for email notifications
- Social media integration with external link management

### Key Features & Components

**Interactive Music Player**: 
- Drag-and-drop with magnetic positioning and bounds checking
- Auto-advance playlist functionality
- Custom audio serving through API routes (`/api/songs`, `/api/song-art`)
- Hover state management to prevent interference during interaction
- Route-aware audio management: automatically pauses and resets when navigating away from home page

**Visual Effects Architecture**:
- Auto-gradient backgrounds with CSS custom properties
- SVG path animations that respond to scroll progress  
- Floating elements with staggered animations
- Glass-morphism effects with backdrop-blur

**Responsive Design Pattern**:
- Mobile-first approach with systematic breakpoint usage
- Container component for consistent max-widths
- Grid systems that adapt from single to multi-column layouts
- Touch-optimized interactions for mobile devices

### API Routes & Data Handling

- `/api/songs` - Audio file serving with proper MIME types and caching headers
- `/api/song-art` - Image serving for album artwork with path traversal protection
- `/api/send-booking-email` - Form submission handling with email integration
- `/api/profiles` - Profile data management

### Styling Architecture

**Design System**:
- Custom fonts: Futura (local), DM Serif Display, Space Mono
- CSS variables for theming with dark mode by default
- shadcn/ui components with "new-york" style configuration
- Consistent spacing and typography scales

**Animation Coordination**:
- Brand elements with CSS custom properties for timing (`--brand-blink`, `--saber-duration`)
- GSAP timeline coordination for complex multi-element animations
- Scroll-based animation triggers with optimized performance

### Development Patterns

**Component Architecture**:
- Client-side rendering for interactive components with "use client" directive
- Server components for static content and SEO optimization
- Ref-based GSAP integration with proper cleanup in useEffect hooks
- Conditional animation setup with element existence checks

**State Management**:
- useState for local component state (form inputs, UI toggles)
- useRouter for programmatic navigation
- Custom event systems for cross-component communication (player hover states)
- Hydration-safe implementations for dynamic content

### Configuration Notes
- TypeScript strict mode enabled with path aliases (@/* maps to src/*)
- Next.js config converted to CommonJS for compatibility
- No test framework currently configured
- Vercel deployment optimized with proper build settings