# Google Sheets Setup Guide

## Option 1: Using API Key (Simple, Read-Only)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Sheets API
4. Create credentials → API Key
5. Make your Google Sheet public (Share → Anyone with the link can view)
6. Copy your Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`
7. Add to `.env`:
   ```
   GOOGLE_SHEET_ID=your_sheet_id_here
   GOOGLE_API_KEY=your_api_key_here
   ```

## Option 2: Using Service Account (Recommended for Production)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Sheets API
4. Create credentials → Service Account
5. Create a key for the service account (JSON format)
6. Download the JSON file
7. Share your Google Sheet with the service account email
8. Add to `.env`:
   ```
   GOOGLE_SHEET_ID=your_sheet_id_here
   GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key\n-----END PRIVATE KEY-----\n"
   ```

## Google Sheet Format

Your Google Sheet should have these columns (in order):

| Name | Phone | Age | Gender | Doctor | Time | Date |
|------|-------|-----|--------|--------|------|------|
| John Doe | +91 98765 43210 | 45 | Male | Dr. Smith | 09:00 AM | 2025-12-09 |

### Column Details:
- **Name**: Patient's full name
- **Phone**: Phone number with country code
- **Age**: Patient's age (number)
- **Gender**: Male, Female, or Other
- **Doctor**: Doctor's name and specialization
- **Time**: Appointment time (e.g., "09:00 AM")
- **Date**: Date in YYYY-MM-DD format

## Testing

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Create `.env` file from `.env.example`

3. Start the server:
   ```bash
   npm run dev
   ```

4. Test the endpoint:
   ```bash
   curl http://localhost:3000/api/appointments
   ```

## Troubleshooting

### Error: "Failed to fetch appointments"
- Check that the Google Sheet ID is correct
- Verify API key or service account has access to the sheet
- Make sure the sheet is shared properly

### Error: "Invalid credentials"
- Check that private key is properly formatted with `\n` for newlines
- Verify service account email is correct
- Ensure the Google Sheets API is enabled in your project

### No data returned
- Verify the sheet has data starting from row 2
- Check the range in `googleSheets.js` matches your sheet name
- Make sure date format in sheet matches YYYY-MM-DD
