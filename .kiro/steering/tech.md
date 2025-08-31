# Technology Stack & Build System

## Core Technologies
- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Create React App (react-scripts)
- **Styling**: Tailwind CSS with custom theme system
- **Routing**: React Router v6
- **State Management**: React Query for server state, React Context for app state
- **Forms**: React Hook Form for form validation and handling
- **Animations**: Framer Motion for smooth transitions
- **HTTP Client**: Axios (currently mocked for demo)

## Key Dependencies
- `@tanstack/react-query`: Server state management and caching
- `framer-motion`: Animation library for smooth UI transitions
- `react-hook-form`: Form handling with validation
- `axios`: HTTP client for API requests
- `tailwindcss`: Utility-first CSS framework

## Development Commands
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from CRA (irreversible)
npm run eject
```

## Environment Setup
- Copy `.env.example` to `.env` for environment variables
- Requires Node.js 16+ and npm
- Development server runs on `http://localhost:3000`

## Current Architecture Notes
- Mock services are used instead of real API calls for demonstration
- Real backend integration code exists but is commented out
- Auto-login with dummy user data for demo purposes
- React Query configured with 5min stale time, 10min cache time