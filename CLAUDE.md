# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ThinkSmart.AI is an educational Next.js 14 application that teaches critical thinking about AI to teens and kids through interactive modules including video lessons, deepfake detection, AI scenarios, prompt engineering, and an escape room.

## Development Commands

```bash
# Install dependencies
npm install

# Development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Code quality
npm run lint          # Run ESLint
npm run type-check    # TypeScript type checking
npm run format        # Format code with Prettier
npm run format:check  # Check code formatting

# Testing (Jest configured but no test scripts in package.json)
# To add testing, install jest and @testing-library/react, then add test scripts

# Bundle analysis
npm run analyze       # Analyze bundle size
```

## Architecture

### Core Technologies
- **Framework**: Next.js 14 with App Router (app directory structure)
- **Language**: TypeScript with strict mode enabled
- **Styling**: TailwindCSS with custom utilities
- **State Management**: Zustand with persistence (lib/store.ts)
- **Animations**: Framer Motion
- **Forms**: React Hook Form

### Key Architectural Patterns

1. **App Router Structure**: Uses Next.js 14 app directory with page.tsx files for routing
2. **Component Organization**:
   - `components/common/` - Shared components with error boundaries
   - `components/ui/` - Reusable UI primitives
   - `components/layout/` - Layout components
3. **State Management**: Centralized Zustand store (lib/store.ts) handles:
   - User progress tracking
   - Achievement system
   - Game state management
   - Accessibility settings
   - Local storage persistence via zustand/persist
4. **Data Architecture**:
   - Static lesson data in `data/lessons.ts`
   - Scenario data loaded from `public/data/scenarios.json`
   - Deepfake images stored in `public/images/deepfake/`
5. **Type Safety**: All components and utilities use TypeScript interfaces defined in `types/`
6. **Path Aliases**: Uses `@/` prefix for absolute imports (configured in tsconfig.json)

### Module Architecture

Each educational module follows a consistent pattern:
- Page component in `app/[module]/page.tsx`
- Module-specific state managed through Zustand store
- Progress tracking integrated with achievement system
- Client-side rendering with 'use client' directive

### Performance Optimizations
- Image optimization via Next.js Image component
- Code splitting with dynamic imports
- Bundle analysis available via @next/bundle-analyzer
- Spatial partitioning for particle animations (O(n) complexity)

### Security Considerations
- Security headers configured in next.config.js
- No sensitive data in client-side code
- Environment variables for configuration