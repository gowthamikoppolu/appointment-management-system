import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockAppointments } from "@/services/MockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, Users, CalendarClock } from "lucide-react";

const statusColors: Record<string, string> = {
  SCHEDULED: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
  RESCHEDULED: "bg-yellow-100 text-yellow-700",
};

// Modified mock data with Indian names
const updatedMockAppointments = mockAppointments.map((apt, index) => {
  const indianDoctors = [
    "Dr. Bhuvanesh",
    "Dr. Shilpa", 
    "Dr. Madhurima",
    "Dr. Greeshma",
    "Dr. Karthik",
    "Dr. Pavan",
    "Dr. Gowthami",
    "Dr. Vyshnavi",
    "Dr. Varshini"
  ];
  
  const indianPatients = [
    "Rajesh Kumar",
    "Priya Sharma", 
    "Arjun Reddy",
    "Sneha Gupta",
    "Venkat Rao",
    "Lakshmi Devi",
    "Ravi Teja",
    "Anjali Singh",
    "Suresh Babu",
    "Divya Nair"
  ];

  const specialties = [
    "Cardiology",
    "Neurology", 
    "Pediatrics",
    "Dermatology",
    "Orthopedics",
    "Ophthalmology",
    "Gynecology",
    "Psychiatry",
    "Dentistry"
  ];

  return {
    ...apt,
    id: `APT${String(index + 1).padStart(3, '0')}`,
    patientName: indianPatients[index % indianPatients.length],
    doctorName: indianDoctors[index % indianDoctors.length],
    specialty: specialties[index % specialties.length],
    patientId: `PAT${String(index + 1).padStart(3, '0')}`,
    doctorId: `DOC${String((index % indianDoctors.length) + 1).padStart(3, '0')}`,
    appointmentTime: index === 0 ? "2026-03-15 09:00:00" :
                     index === 1 ? "2026-03-14 14:30:00" :
                     index === 2 ? "2026-03-16 10:00:00" :
                     index === 3 ? "2026-03-17 11:00:00" :
                     `2026-03-${String(18 + (index % 5)).padStart(2, '0')} 10:00:00`,
    status: index < 4 ? 
            (index === 1 ? "COMPLETED" : "SCHEDULED") : 
            ["SCHEDULED", "COMPLETED", "CANCELLED", "RESCHEDULED"][index % 4]
  };
});

export default function ReceptionistDashboard() {
  const scheduled = updatedMockAppointments.filter((a) => a.status === "SCHEDULED");

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Receptionist Dashboard</h1>
          <p className="text-muted-foreground mt-1">System-wide appointment overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Appointments</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{updatedMockAppointments.length}</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Scheduled</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{scheduled.length}</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CalendarClock className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Patients</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {new Set(updatedMockAppointments.map((a) => a.patientId)).size}
                  </p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">All Appointments</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Specialty</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {updatedMockAppointments.map((apt) => (
                  <TableRow key={apt.id}>
                    <TableCell className="font-medium">{apt.patientName}</TableCell>
                    <TableCell>{apt.doctorName}</TableCell>
                    <TableCell>{apt.specialty}</TableCell>
                    <TableCell>{apt.appointmentTime}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={statusColors[apt.status]}>
                        {apt.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}