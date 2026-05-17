# Quick Start: Real-time Google Sheets Integration

This guide will help you connect your clinic dashboard to Google Sheets for real-time appointment updates.

## 🚀 Quick Setup (5 minutes)

### Step 1: Prepare Your Google Sheet

1. Create a new Google Sheet or use existing one
2. Set up columns in this exact order (Row 1 should be headers):

```
| Name | Phone | Age | Gender | Doctor | Time | Date |
```

3. Add some sample data:
```
| John Doe | +91 98765 43210 | 45 | Male | Dr. Smith (Cardiology) | 09:00 AM | 2025-12-09 |
| **Jane Smith | +91 98765 43211 | 32 | Female | Dr. Kumar (Dermatology) | 10:00 AM | 2025-12-09 |**
```

4. Make the sheet publicly viewable:
   - Click "Share" button
   - Change to "Anyone with the link"
   - Set permission to "Viewer"

5. Copy the Sheet ID from URL:
   ```
   https://docs.google.com/spreadsheets/d/[THIS_IS_YOUR_SHEET_ID]/edit
   ```

### Step 2: Get Google API Key

1. Go to https://console.cloud.google.com/
2. Create a new project (or select existing)
3. Click "Enable APIs and Services"
4. Search for "Google Sheets API" and enable it
5. Go to "Credentials" → "Create Credentials" → "API Key"
6. Copy your API key

### Step 3: Configure Backend

1. Navigate to backend folder:
```bash
cd backend
```

2. Create `.env` file:
```bash
copy .env.example .env
```

3. Edit `.env` and add your credentials:
```
PORT=3000
NODE_ENV=development

GOOGLE_SHEET_ID=your_sheet_id_from_step_1
GOOGLE_API_KEY=your_api_key_from_step_2
```

4. Install dependencies and start:
```bash
npm install
npm run dev
```

You should see: `Server is running on port 3000`

### Step 4: Configure Frontend

1. Open a new terminal and navigate to frontend:
```bash
cd frontend
```

2. Create `.env` file:
```bash
copy .env.example .env
```

3. Install dependencies and start:
```bash
npm install
npm run dev
```

You should see: `Local: http://localhost:8080`

### Step 5: Test It!

1. Open http://localhost:8080 in your browser
2. Login with any credentials (for demo)
3. You should see appointments from your Google Sheet!
4. **Try this**: Edit a row in your Google Sheet
5. Within 5 seconds, the dashboard will automatically update! 🎉

## ✅ How It Works

- **Backend** fetches data from Google Sheets every time the frontend requests it
- **Frontend** polls the backend every 5 seconds for updates
- Any changes in Google Sheet → Appear in dashboard within 5 seconds!

## 🔧 Troubleshooting

### "Failed to fetch appointments"
- Make sure backend is running on port 3000
- Check that Google Sheet is publicly accessible
- Verify GOOGLE_SHEET_ID and GOOGLE_API_KEY in backend/.env

### No data showing
- Check that your sheet name is "Sheet1" (or update the range in backend/src/services/googleSheets.js)
- Verify data starts from Row 2 (Row 1 is headers)
- Check date format is YYYY-MM-DD

### Backend won't start
```bash
cd backend
npm install
npm run dev
```

### Frontend won't start
```bash
cd frontend
npm install
npm run dev
```

## 📝 Adding New Appointments

Simply add a new row to your Google Sheet with the required columns. The dashboard will automatically show it within 5 seconds!

## 🎯 Next Steps

- For production, use Service Account instead of API Key (see `backend/GOOGLE_SHEETS_SETUP.md`)
- Customize polling interval in `frontend/src/pages/Dashboard.tsx` (currently 5000ms)
- Add more fields to your sheet and update the code accordingly

## 💡 Tips

- Keep your Google Sheet organized with consistent date formats
- Use data validation in Google Sheets for Gender column (Male/Female/Other)
- Consider using time formatting in Google Sheets for consistent display
- Back up your sheet regularly

Enjoy your real-time clinic dashboard! 🏥✨
