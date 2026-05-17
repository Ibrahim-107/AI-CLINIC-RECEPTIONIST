# Clinic Backend API

Backend service that syncs appointment data from Google Sheets in real-time.

## Features

- Real-time Google Sheets integration
- RESTful API endpoints
- Date-based filtering
- CORS enabled
- Auto-refresh support

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Google Sheets (IMPORTANT):
   - Follow the detailed guide in `GOOGLE_SHEETS_SETUP.md`
   - Create `.env` file from `.env.example`
   - Add your Google Sheets credentials

3. Start the development server:
```bash
npm run dev
```

## API Endpoints

### GET /api/health
Health check endpoint
```bash
curl http://localhost:3000/api/health
```

### GET /api/appointments
Get all appointments from Google Sheet
```bash
curl http://localhost:3000/api/appointments
```

### GET /api/appointments?date=YYYY-MM-DD
Get appointments for a specific date
```bash
curl http://localhost:3000/api/appointments?date=2025-12-09
```

## Google Sheets Format

Your sheet should have these columns (starting from row 2):

| Name | Phone | Age | Gender | Doctor | Time | Date |
|------|-------|-----|--------|--------|------|------|
| John Doe | +91 98765 43210 | 45 | Male | Dr. Smith | 09:00 AM | 2025-12-09 |

See `GOOGLE_SHEETS_SETUP.md` for complete setup instructions.

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `GOOGLE_SHEET_ID` - Your Google Sheet ID (required)
- `GOOGLE_API_KEY` - API key for simple authentication
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` - Service account email (recommended)
- `GOOGLE_PRIVATE_KEY` - Service account private key (recommended)

## Development

The backend automatically syncs with Google Sheets. Any changes made to the sheet will be reflected in the API responses immediately.

## Troubleshooting

See `GOOGLE_SHEETS_SETUP.md` for common issues and solutions.
