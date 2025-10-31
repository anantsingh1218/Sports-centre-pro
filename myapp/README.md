# Sports Centre Management System

A comprehensive React-based management system for sports centers, built with TypeScript, Vite, and modern UI components.

## Features

- **Student Management**: Track student details and registrations
- **Sports Management**: Manage multiple sports and activities
- **Attendance Tracking**: Record and monitor student attendance
- **Payment Management**: Handle fees and payment tracking
- **Dashboard**: Overview of statistics and recent activities
- **Authentication**: Secure login and registration system

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Routing**: Wouter
- **State Management**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Custom components with Tailwind CSS
- **Icons**: Lucide React

## Required Dependencies

Install the following dependencies to run the application:

### Core Dependencies

```bash
npm install wouter @tanstack/react-query lucide-react react-hook-form @hookform/resolvers zod clsx tailwind-merge class-variance-authority
```

### Individual packages:

- `wouter` - Lightweight routing library
- `@tanstack/react-query` - Data fetching and state management
- `lucide-react` - Icon library
- `react-hook-form` - Form handling
- `@hookform/resolvers` - Form validation resolvers
- `zod` - Schema validation
- `clsx` - Conditional CSS classes
- `tailwind-merge` - Tailwind CSS class merging
- `class-variance-authority` - Component variant management

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install the required additional dependencies:
   ```bash
   npm install wouter @tanstack/react-query lucide-react react-hook-form @hookform/resolvers zod clsx tailwind-merge class-variance-authority
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── dashboard/      # Dashboard-specific components
│   ├── layout/         # Layout components
│   └── ui/            # Base UI components
├── hooks/              # Custom React hooks
├── lib/               # Utility functions and configurations
├── pages/             # Page components
├── shared/            # Shared types and schemas
└── App.tsx            # Main application component
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Authentication

The app includes a complete authentication system with:

- Login/Register forms
- Protected routes
- User session management
- JWT token handling

## Dashboard Features

- Student statistics
- Revenue tracking
- Sport management
- Registration overview
- Export functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
