export interface Appointment {
  id: number;
  name: string;
  phone: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  doctor: string;
  timeOfVisit: string;
  date: string;
}

export const mockAppointments: Appointment[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    age: 45,
    gender: "Male",
    doctor: "Dr. Sharma (General Physician)",
    timeOfVisit: "09:00 AM",
    date: "2025-12-09",
  },
  {
    id: 2,
    name: "Priya Patel",
    phone: "+91 87654 32109",
    age: 32,
    gender: "Female",
    doctor: "Dr. Gupta (Dermatologist)",
    timeOfVisit: "09:30 AM",
    date: "2025-12-09",
  },
  {
    id: 3,
    name: "Amit Singh",
    phone: "+91 76543 21098",
    age: 28,
    gender: "Male",
    doctor: "Dr. Khan (Orthopedic)",
    timeOfVisit: "10:00 AM",
    date: "2025-12-09",
  },
  {
    id: 4,
    name: "Sunita Devi",
    phone: "+91 65432 10987",
    age: 55,
    gender: "Female",
    doctor: "Dr. Sharma (General Physician)",
    timeOfVisit: "10:30 AM",
    date: "2025-12-09",
  },
  {
    id: 5,
    name: "Vikram Mehta",
    phone: "+91 54321 09876",
    age: 40,
    gender: "Male",
    doctor: "Dr. Reddy (Cardiologist)",
    timeOfVisit: "11:00 AM",
    date: "2025-12-09",
  },
  {
    id: 6,
    name: "Ananya Sharma",
    phone: "+91 43210 98765",
    age: 25,
    gender: "Female",
    doctor: "Dr. Gupta (Dermatologist)",
    timeOfVisit: "11:30 AM",
    date: "2025-12-09",
  },
  {
    id: 7,
    name: "Mohammed Ali",
    phone: "+91 32109 87654",
    age: 60,
    gender: "Male",
    doctor: "Dr. Reddy (Cardiologist)",
    timeOfVisit: "12:00 PM",
    date: "2025-12-09",
  },
  {
    id: 8,
    name: "Kavitha Rao",
    phone: "+91 21098 76543",
    age: 35,
    gender: "Female",
    doctor: "Dr. Iyer (Gynecologist)",
    timeOfVisit: "02:00 PM",
    date: "2025-12-09",
  },
  {
    id: 9,
    name: "Suresh Nair",
    phone: "+91 10987 65432",
    age: 50,
    gender: "Male",
    doctor: "Dr. Khan (Orthopedic)",
    timeOfVisit: "02:30 PM",
    date: "2025-12-09",
  },
  {
    id: 10,
    name: "Lakshmi Menon",
    phone: "+91 09876 54321",
    age: 42,
    gender: "Female",
    doctor: "Dr. Sharma (General Physician)",
    timeOfVisit: "03:00 PM",
    date: "2025-12-09",
  },
  // Tomorrow's appointments
  {
    id: 11,
    name: "Ravi Verma",
    phone: "+91 98761 23456",
    age: 38,
    gender: "Male",
    doctor: "Dr. Gupta (Dermatologist)",
    timeOfVisit: "09:00 AM",
    date: "2025-12-10",
  },
  {
    id: 12,
    name: "Meena Kumari",
    phone: "+91 87651 23456",
    age: 48,
    gender: "Female",
    doctor: "Dr. Reddy (Cardiologist)",
    timeOfVisit: "10:00 AM",
    date: "2025-12-10",
  },
  {
    id: 13,
    name: "Arjun Das",
    phone: "+91 76541 23456",
    age: 30,
    gender: "Male",
    doctor: "Dr. Khan (Orthopedic)",
    timeOfVisit: "11:00 AM",
    date: "2025-12-10",
  },
];

export const getAppointmentsByDate = (date: string): Appointment[] => {
  return mockAppointments.filter((apt) => apt.date === date);
};
