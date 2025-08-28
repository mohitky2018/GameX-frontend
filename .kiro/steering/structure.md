# Project Structure & Organization

## Directory Structure
```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication-related components
│   ├── common/         # Shared components (Navbar, Footer, SearchBar)
│   ├── events/         # Event-specific components
│   └── home/           # Homepage-specific components
├── contexts/           # React Context providers
├── data/               # Static/dummy data for demo
├── pages/              # Route-level page components
├── services/           # API services and business logic
├── types/              # TypeScript type definitions
└── utils/              # Utility functions (when needed)
```

## Component Organization Patterns
- **Feature-based grouping**: Components organized by domain (auth, events, home)
- **Common components**: Shared UI elements in `components/common/`
- **Page components**: Top-level route components in `pages/`
- **Context providers**: Global state management in `contexts/`

## Naming Conventions
- **Components**: PascalCase with descriptive names (`EventCard.tsx`, `LoginModal.tsx`)
- **Files**: Match component names exactly
- **Hooks**: Custom hooks prefixed with `use` (`useAuth`, `useTheme`)
- **Types**: PascalCase interfaces in `types/index.ts`
- **Services**: camelCase with Service suffix (`authService`, `eventService`)

## Import Patterns
- Relative imports for local files (`../contexts/AuthContext`)
- Absolute imports from `src/` root when needed
- Type imports explicitly marked with `import type`
- Context hooks exported alongside providers

## Styling Architecture
- **Tailwind CSS**: Utility-first approach with custom theme
- **Theme system**: Dark/light mode with CSS custom properties
- **Component classes**: Defined in `@layer components` in index.css
- **Theme utilities**: `theme-*` classes for consistent theming
- **Color system**: Orange primary (#FF6B35) with dark navy backgrounds

## State Management Strategy
- **Server state**: React Query for API data and caching
- **Authentication**: React Context with useReducer pattern
- **Theme**: React Context for dark/light mode
- **Local state**: useState for component-specific state
- **Forms**: React Hook Form for validation and submission