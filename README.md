# Clinic Front Desk Management System

A full-stack application for managing clinic appointments and front desk operations.

## Project Structure

```
clinic-front-desk-main/
├── frontend/          # React + Vite frontend application
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/           # Node.js + Express backend API
│   ├── src/
│   └── package.json
├── package.json       # Root package.json for managing both apps
└── README.md
```

## Quick Start

### Install All Dependencies

```bash
npm run install:all
```

### Development

Run both frontend and backend concurrently:

```bash
npm run dev
```

Or run them separately:

**Frontend** (Vite React App)
```bash
npm run dev:frontend
```
Frontend will be available at: http://localhost:8080

**Backend** (Express API)
```bash
npm run dev:backend
```
Backend will be available at: http://localhost:3000

## Frontend

The frontend is built with:
- React 18
- TypeScript
- Vite
- TailwindCSS
- shadcn/ui components
- React Query

## Backend

The backend is built with:
- Node.js
- Express
- Google Sheets API integration
- RESTful API architecture

**Features:**
- Real-time data sync with Google Sheets
- Date-based appointment filtering
- CORS enabled for frontend communication

See `backend/README.md` and `backend/GOOGLE_SHEETS_SETUP.md` for more details.

## Environment Setup

### Frontend
Create a `.env` file in the `frontend` directory:
```bash
cd frontend
cp .env.example .env
```

Update `VITE_API_URL` if your backend runs on a different port.

### Backend
1. Copy `.env.example` to `.env` in the backend directory
2. Configure Google Sheets credentials (see `backend/GOOGLE_SHEETS_SETUP.md`)

```bash
cd backend
cp .env.example .env
```

**Required Environment Variables:**
- `GOOGLE_SHEET_ID` - Your Google Sheet ID
- Either:
  - `GOOGLE_API_KEY` - Simple API key (for development)
  - OR `GOOGLE_SERVICE_ACCOUNT_EMAIL` + `GOOGLE_PRIVATE_KEY` - Service account (recommended)

See detailed setup instructions in `backend/GOOGLE_SHEETS_SETUP.md`

## Building for Production

### Frontend
```bash
npm run build:frontend
```

Build output will be in `frontend/dist/`

## Technologies Used

### Frontend
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

### Backend
- Node.js
- Express
- RESTful API

## Contributing

1. Clone the repository
2. Install dependencies with `npm run install:all`
3. Create a feature branch
4. Make your changes
5. Submit a pull request

