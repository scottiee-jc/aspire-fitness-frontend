# Aspire Fitness Frontend - Project Instructions

This is a React TypeScript fitness tracking application built with Vite and Tailwind CSS.

## Project Setup Checklist

- [x] Verify copilot-instructions.md exists
- [x] Scaffold React TypeScript project with Vite
- [x] Create base components structure
- [x] Configure Tailwind CSS styling
- [x] Create TypeScript types and interfaces
- [x] Install dependencies and compile
- [x] Create dev server task
- [x] Update documentation

## Project Overview

A modern fitness application frontend with the following features:
- User dashboard for fitness tracking
- Workout logging and history
- Progress visualization
- Exercise database with multiple categories
- Responsive design with Tailwind CSS
- Sample data for demonstration

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Type Safety**: TypeScript with strict mode enabled

## File Structure

Key directories:
- `src/components/` - Reusable UI components (Button, Card, Header, etc.)
- `src/pages/` - Page-level components (Dashboard)
- `src/hooks/` - Custom React hooks (useFitnessData)
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions (formatters, statistics)
- `src/context/` - Context providers (prepared for future use)

## Running the Application

### Development Server
```bash
npm run dev
```
Runs the dev server at http://localhost:5173 with HMR enabled.

Can also run via VS Code task: `npm: dev`

### Build for Production
```bash
npm run build
```

### Type Checking
```bash
npm run type-check
```

## Components Available

1. **Header** - Navigation header with app branding
2. **Dashboard** - Main dashboard page with stats and workout list
3. **UserProfile** - User information card with BMI calculation
4. **StatsOverview** - Grid of fitness statistics
5. **WorkoutList** - List of workouts with details
6. **Button** - Customizable button with variants
7. **Card** - Generic card wrapper component

## Development Guidelines

- Use type-only imports for TypeScript types (`import type { User }`)
- Components are functional components with hooks
- State management uses useState and custom hooks
- All styling is via Tailwind CSS utility classes
- Sample data loads on app initialization for demo purposes

## Next Steps for Enhancement

- Add user authentication
- Connect to backend API for data persistence
- Implement advanced analytics with charts
- Add workout templates and exercise database
- Implement user settings and preferences
- Add email notifications for streaks
