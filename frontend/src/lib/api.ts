const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const appointmentsApi = {
  getAll: async () => {
    console.log('Fetching all appointments from:', `${API_BASE_URL}/appointments`);
    const response = await fetch(`${API_BASE_URL}/appointments`);
    if (!response.ok) {
      throw new Error('Failed to fetch appointments');
    }
    const data = await response.json();
    console.log('API Response (all):', data);
    return data.data;
  },

  getByDate: async (date: string) => {
    const url = `${API_BASE_URL}/appointments?date=${date}`;
    console.log('Fetching appointments by date from:', url);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch appointments');
    }
    const data = await response.json();
    console.log('API Response (by date):', data);
    return data.data;
  },
};
