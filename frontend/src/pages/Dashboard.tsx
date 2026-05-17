import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import * as XLSX from "xlsx";
import { useQuery } from "@tanstack/react-query";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "@/hooks/use-toast";
import { Appointment } from "@/data/mockAppointments";
import AppointmentsTable from "@/components/AppointmentsTable";
import { cn } from "@/lib/utils";
import { appointmentsApi } from "@/lib/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Fetch appointments with real-time polling (every 5 seconds)
  const { data: appointments = [], isLoading, error, refetch } = useQuery({
    queryKey: ['appointments', format(selectedDate, "yyyy-MM-dd")],
    queryFn: () => appointmentsApi.getByDate(format(selectedDate, "yyyy-MM-dd")),
    refetchInterval: 5000, // Poll every 5 seconds for real-time updates
    refetchIntervalInBackground: true, // Continue polling when tab is not focused
  });

  // Debug: Log the data
  useEffect(() => {
    console.log('Appointments data:', appointments);
    console.log('Selected date:', format(selectedDate, "yyyy-MM-dd"));
    console.log('Is loading:', isLoading);
    console.log('Error:', error);
  }, [appointments, selectedDate, isLoading, error]);

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
      return;
    }
  }, [navigate]);

  useEffect(() => {
    if (error) {
      toast({
        title: "Error",
        description: "Failed to fetch appointments. Make sure the backend is running.",
        variant: "destructive",
      });
    }
  }, [error]);

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setIsCalendarOpen(false);
      toast({
        title: "Date Selected",
        description: `Showing appointments for ${format(date, "MMMM d, yyyy")}`,
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
    navigate("/");
  };

  const handleDownloadExcel = () => {
    if (appointments.length === 0) {
      toast({
        title: "No Data",
        description: "There are no appointments to download for this date",
        variant: "destructive",
      });
      return;
    }

    // Prepare data for Excel
    const excelData = appointments.map((apt, index) => ({
      "SL No": index + 1,
      Name: apt.name,
      "Phone Number": apt.phone,
      Age: apt.age,
      Gender: apt.gender,
      "Doctor to be Appointed": apt.doctor,
      "Time of Visit": apt.timeOfVisit,
    }));

    // Create workbook and worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Appointments");

    // Set column widths
    worksheet["!cols"] = [
      { wch: 8 },  // SL No
      { wch: 20 }, // Name
      { wch: 18 }, // Phone
      { wch: 6 },  // Age
      { wch: 10 }, // Gender
      { wch: 30 }, // Doctor
      { wch: 14 }, // Time
    ];

    // Generate filename with date
    const filename = `Appointments_${format(selectedDate, "yyyy-MM-dd")}.xlsx`;

    // Download file
    XLSX.writeFile(workbook, filename);

    toast({
      title: "Download Complete",
      description: `${filename} has been downloaded`,
    });
  };

  const username = localStorage.getItem("username") || "Admin";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-clinic-border bg-background sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-clinic-border flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-lg">Clinic Appointment Dashboard</h1>
              <p className="text-sm text-muted-foreground">Welcome, {username}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="clinic-button-outline text-sm px-4 py-2"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 animate-fade-in">
        {/* Controls Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Date Picker */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-foreground">
              Select Date:
            </label>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <button className="clinic-button-outline flex items-center gap-2 text-sm px-4 py-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {format(selectedDate, "MMMM d, yyyy")}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownloadExcel}
            className="clinic-button flex items-center gap-2 text-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Download Appointments (Excel)
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="border border-clinic-border rounded-md p-4">
            <p className="text-sm text-muted-foreground">Total Appointments</p>
            <p className="text-3xl font-bold mt-1">{appointments.length}</p>
          </div>
          <div className="border border-clinic-border rounded-md p-4">
            <p className="text-sm text-muted-foreground">Selected Date</p>
            <p className="text-lg font-semibold mt-1">
              {format(selectedDate, "EEEE, MMMM d")}
            </p>
          </div>
          <div className="border border-clinic-border rounded-md p-4">
            <p className="text-sm text-muted-foreground">Unique Doctors</p>
            <p className="text-3xl font-bold mt-1">
              {new Set(appointments.map((a) => a.doctor)).size}
            </p>
          </div>
        </div>

        {/* Table Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              Appointments for {format(selectedDate, "MMMM d, yyyy")}
            </h2>
            {isLoading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Syncing...</span>
              </div>
            )}
          </div>
          <AppointmentsTable appointments={appointments} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-clinic-border mt-auto py-4">
        <p className="text-center text-sm text-muted-foreground">
          AI Clinic Receptionist Admin Dashboard © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
