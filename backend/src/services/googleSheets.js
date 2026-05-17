import { google } from 'googleapis';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

class GoogleSheetsService {
  constructor() {
    this.sheets = null;
    this.initPromise = this.initialize();
  }

  async initialize() {
    try {
      console.log('Initializing Google Sheets service...');
      console.log('GOOGLE_SHEET_ID:', process.env.GOOGLE_SHEET_ID ? '✓ Set' : '✗ Not set');
      console.log('GOOGLE_API_KEY:', process.env.GOOGLE_API_KEY ? '✓ Set' : '✗ Not set');
      console.log('GOOGLE_SERVICE_ACCOUNT_EMAIL:', process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ? '✓ Set' : '✗ Not set');

      // Using Service Account (recommended for production)
      if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
        console.log('Using Service Account authentication...');
        const auth = new google.auth.GoogleAuth({
          credentials: {
            client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
            private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
          },
          scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        });

        this.sheets = google.sheets({ version: 'v4', auth });
        console.log('✓ Google Sheets service initialized with Service Account');
      } 
      // Using API Key (simpler but less secure)
      else if (process.env.GOOGLE_API_KEY) {
        console.log('Using API Key authentication...');
        this.sheets = google.sheets({
          version: 'v4',
          auth: process.env.GOOGLE_API_KEY,
        });
        console.log('✓ Google Sheets service initialized with API Key');
      } else {
        console.error('✗ No Google API credentials configured');
        console.error('Please set either:');
        console.error('  - GOOGLE_API_KEY (simpler, for public sheets)');
        console.error('  - GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY (more secure)');
      }
    } catch (error) {
      console.error('✗ Error initializing Google Sheets service:', error.message);
    }
  }

  async ensureInitialized() {
    await this.initPromise;
    if (!this.sheets) {
      throw new Error('Google Sheets service not initialized. Check your environment variables.');
    }
  }

  async getAppointments() {
    try {
      await this.ensureInitialized();

      const spreadsheetId = process.env.GOOGLE_SHEET_ID;
      
      if (!spreadsheetId) {
        throw new Error('GOOGLE_SHEET_ID not configured in environment variables');
      }

      console.log(`Fetching appointments from sheet: ${spreadsheetId}`);
      
      // Adjust the range based on your sheet structure
      // Assuming columns: Name, Phone, Age, Gender, Doctor, Time, Date
      const range = 'Sheet1!A2:G'; // Starting from row 2 (skipping header)

      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range,
      });

      const rows = response.data.values || [];
      
      console.log(`✓ Fetched ${rows.length} rows from Google Sheet`);
      
      // Transform sheet data to appointment format
      const appointments = rows.map((row, index) => {
        // Try to normalize the date to YYYY-MM-DD format
        let normalizedDate = row[6] || new Date().toISOString().split('T')[0];
        
        // If date looks like "23rd dec" or similar, try to parse it
        if (normalizedDate && !normalizedDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
          console.warn(`Date format warning: "${normalizedDate}" should be YYYY-MM-DD format`);
          // Keep original format for now but warn the user
        }
        
        return {
          id: index + 1,
          name: row[0] || '',
          phone: row[1] || '',
          age: parseInt(row[2]) || 0,
          gender: row[3] || 'Other',
          doctor: row[4] || '',
          timeOfVisit: row[5] || '',
          date: normalizedDate,
        };
      });

      return appointments;
    } catch (error) {
      console.error('Error fetching appointments from Google Sheets:', error.message);
      if (error.message.includes('Unable to parse range')) {
        console.error('Sheet name might be incorrect. Check if your sheet is named "Sheet1"');
      }
      throw error;
    }
  }

  async getAppointmentsByDate(dateStr) {
    try {
      const allAppointments = await this.getAppointments();
      console.log(`Filtering for date: ${dateStr}`);
      console.log(`Available dates in sheet:`, allAppointments.map(apt => apt.date));
      
      const filtered = allAppointments.filter(apt => apt.date === dateStr);
      console.log(`✓ Found ${filtered.length} appointments for ${dateStr}`);
      
      return filtered;
    } catch (error) {
      console.error('Error filtering appointments by date:', error.message);
      throw error;
    }
  }
}

export default new GoogleSheetsService();
