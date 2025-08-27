# EsportsHub - React Gaming Platform

A modern, responsive React web application for an esports gaming platform that allows users to discover, register for, and participate in competitive gaming events.

## Features

- 🎮 **Event Discovery**: Browse and search tournaments across multiple games
- 🏆 **Tournament Registration**: One-click registration for events
- 🔍 **Intelligent Search**: AWS Kendra-powered search with natural language support
- 👤 **User Profiles**: Comprehensive player profiles with stats and achievements
- 📱 **Responsive Design**: Mobile-first design with dark theme and orange accents
- ⚡ **Real-time Updates**: Live match tracking and notifications
- 🎯 **Game Integration**: Support for popular esports titles

## Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with custom orange theme
- **Routing**: React Router v6
- **State Management**: React Query for server state
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **API**: Axios for HTTP requests
- **Search**: AWS Kendra integration

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Your .NET backend API running

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your API URL and AWS credentials

5. Start the development server:
   ```bash
   npm start
   ```

The app will open at `http://localhost:3000`.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   ├── common/         # Common components (Navbar, Footer)
│   ├── events/         # Event-related components
│   └── home/           # Homepage components
├── contexts/           # React contexts
├── pages/              # Page components
├── services/           # API services
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Color Scheme

- **Primary Orange**: #FF6B35
- **Secondary Orange**: #FF8C42  
- **Dark Orange**: #E55A2B
- **Background**: #0F0F23 (dark navy)
- **Secondary Background**: #1A1A2E
- **Text**: #FFFFFF (white)
- **Secondary Text**: #B0B0B0

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.