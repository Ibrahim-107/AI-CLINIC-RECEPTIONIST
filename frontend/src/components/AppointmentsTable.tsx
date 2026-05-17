import { Appointment } from "@/data/mockAppointments";

interface AppointmentsTableProps {
  appointments: Appointment[];
}

const AppointmentsTable = ({ appointments }: AppointmentsTableProps) => {
  if (appointments.length === 0) {
    return (
      <div className="text-center py-12 border border-clinic-border rounded-md">
        <svg
          className="mx-auto h-12 w-12 text-muted-foreground"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="mt-4 text-muted-foreground">No appointments scheduled for this date</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border border-clinic-border">
      <table className="clinic-table">
        <thead>
          <tr>
            <th className="w-16">SL No</th>
            <th>Name</th>
            <th>Phone Number</th>
            <th className="w-20">Age</th>
            <th className="w-24">Gender</th>
            <th>Doctor to be Appointed</th>
            <th className="w-28">Time of Visit</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appointment, index) => (
            <tr key={appointment.id} className="transition-colors">
              <td className="text-center font-medium">{index + 1}</td>
              <td className="font-medium">{appointment.name}</td>
              <td>{appointment.phone}</td>
              <td className="text-center">{appointment.age}</td>
              <td>{appointment.gender}</td>
              <td>{appointment.doctor}</td>
              <td className="font-medium">{appointment.timeOfVisit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentsTable;
