import googleSheetsService from '../services/googleSheets.js';

export const getAppointments = async (req, res) => {
  try {
    const { date } = req.query;
    
    let appointments;
    if (date) {
      appointments = await googleSheetsService.getAppointmentsByDate(date);
    } else {
      appointments = await googleSheetsService.getAppointments();
    }

    res.json({
      success: true,
      data: appointments,
      count: appointments.length,
    });
  } catch (error) {
    console.error('Error in getAppointments controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch appointments',
      error: error.message,
    });
  }
};
