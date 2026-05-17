# Clinic Front Desk - Frontend

A modern React application for managing clinic appointments and front desk operations.

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable component library
- **React Query** - Data fetching and state management
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- npm or bun package manager

### Installation

```bash
npm install
# or
bun install
```

### Development

Start the development server:

```bash
npm run dev
# or
bun run dev
```

The application will be available at http://localhost:8080

### Building

Build for production:

```bash
npm run build
# or
bun run build
```

Preview production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   └── ...
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── data/            # Mock data and constants
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## API Integration

The frontend is configured to connect to the backend API at:
- Development: http://localhost:3000
- Production: Configure via environment variables

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting: `npm run lint`
4. Build to ensure no errors: `npm run build`
5. Submit a pull request
