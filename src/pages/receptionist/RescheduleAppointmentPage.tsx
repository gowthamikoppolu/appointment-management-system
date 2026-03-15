import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { mockAppointments } from "@/services/MockData";
import { toast } from "sonner";
import { CalendarClock, CheckCircle2 } from "lucide-react";

// Updated appointments with Indian names
const updatedMockAppointments = mockAppointments.map((apt, index) => {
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

  // Create specific appointments matching the pattern from receptionist dashboard
  const appointmentData = [
    { patient: "Rajesh Kumar", doctor: "Dr. Bhuvanesh", specialty: "Cardiology", time: "2026-03-15 09:00:00" },
    { patient: "Priya Sharma", doctor: "Dr. Shilpa", specialty: "Neurology", time: "2026-03-14 14:30:00" },
    { patient: "Arjun Reddy", doctor: "Dr. Madhurima", specialty: "Pediatrics", time: "2026-03-16 10:00:00" },
    { patient: "Sneha Gupta", doctor: "Dr. Greeshma", specialty: "Dermatology", time: "2026-03-17 11:00:00" },
    { patient: "Venkat Rao", doctor: "Dr. Karthik", specialty: "Orthopedics", time: "2026-03-18 09:30:00" },
    { patient: "Lakshmi Devi", doctor: "Dr. Gowthami", specialty: "Gynecology", time: "2026-03-19 14:00:00" },
    { patient: "Ravi Teja", doctor: "Dr. Pavan", specialty: "Ophthalmology", time: "2026-03-20 11:30:00" },
    { patient: "Anjali Singh", doctor: "Dr. Vyshnavi", specialty: "Psychiatry", time: "2026-03-21 15:00:00" },
    { patient: "Suresh Babu", doctor: "Dr. Varshini", specialty: "Dentistry", time: "2026-03-22 10:30:00" }
  ];

  const data = appointmentData[index % appointmentData.length];
  
  return {
    ...apt,
    id: index + 1,
    patientName: data.patient,
    doctorName: data.doctor,
    specialty: data.specialty,
    appointmentTime: data.time,
    patientId: `PAT${String(index + 1).padStart(3, '0')}`,
    doctorId: `DOC${String((index % indianDoctors.length) + 1).padStart(3, '0')}`,
    status: index === 1 ? "COMPLETED" : "SCHEDULED" // Only second one is completed, rest are scheduled
  };
});

export default function RescheduleAppointmentPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  // Filter only SCHEDULED appointments for rescheduling
  const scheduledAppointments = updatedMockAppointments.filter((a) => a.status === "SCHEDULED");

  const handleReschedule = () => {
    if (!selectedId || !newDate || !newTime) {
      toast.error("Please select an appointment and set a new date/time");
      return;
    }

    const selectedAppointment = updatedMockAppointments.find(a => a.id === selectedId);
    
    toast.success(
      <div className="space-y-1">
        <p className="font-semibold">✅ Appointment Rescheduled Successfully!</p>
        <p className="text-sm">Patient: {selectedAppointment?.patientName}</p>
        <p className="text-sm">Doctor: {selectedAppointment?.doctorName}</p>
        <p className="text-sm">New Date: {newDate} | New Time: {newTime}</p>
      </div>
    );
    
    setSelectedId(null);
    setNewDate("");
    setNewTime("");
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  return (
    <DashboardLayout>
      <div className="space-y-6 p-4 md:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Reschedule Appointment</h1>
          <p className="text-muted-foreground mt-1">Select an appointment to reschedule</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Appointments List */}
          <div className="lg:col-span-2 space-y-3">
            {scheduledAppointments.length > 0 ? (
              scheduledAppointments.map((apt) => (
                <Card
                  key={apt.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedId === apt.id 
                      ? "border-blue-500 ring-2 ring-blue-200 bg-blue-50" 
                      : "hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedId(apt.id)}
                >
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      {/* Avatar with initials */}
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                        {apt.patientName.split(' ').map(n => n[0]).join('')}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900">{apt.patientName}</span>
                          <span className="text-gray-400">→</span>
                          <span className="font-medium text-blue-600">{apt.doctorName}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Badge variant="outline" className="bg-gray-50">
                            {apt.specialty}
                          </Badge>
                          <span className="text-gray-500">{apt.appointmentTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    {selectedId === apt.id && (
                      <CheckCircle2 className="h-6 w-6 text-blue-600" />
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center">
                <CalendarClock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No scheduled appointments found</p>
                <p className="text-sm text-gray-400 mt-1">All appointments are completed or cancelled</p>
              </Card>
            )}
          </div>

          {/* Reschedule Form */}
          <Card className="h-fit sticky top-6 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
              <CardTitle className="text-lg">New Schedule</CardTitle>
              <p className="text-xs text-blue-100">Update appointment date and time</p>
            </CardHeader>
            <CardContent className="space-y-5 p-5">
              {selectedId ? (
                <>
                  {/* Selected Appointment Summary */}
                  {updatedMockAppointments.find(a => a.id === selectedId) && (
                    <div className="bg-blue-50 p-3 rounded-lg mb-2">
                      <p className="text-xs text-gray-500 mb-1">Rescheduling for:</p>
                      <p className="font-medium text-sm">
                        {updatedMockAppointments.find(a => a.id === selectedId)?.patientName}
                      </p>
                      <p className="text-xs text-gray-600">
                        with {updatedMockAppointments.find(a => a.id === selectedId)?.doctorName}
                      </p>
                    </div>
                  )}

                  {/* New Date */}
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-sm font-medium">New Date</Label>
                    <Input 
                      id="date"
                      type="date" 
                      value={newDate} 
                      onChange={(e) => setNewDate(e.target.value)}
                      min={today}
                      className="bg-white border-gray-200"
                    />
                  </div>

                  {/* New Time */}
                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-sm font-medium">New Time</Label>
                    <Input 
                      id="time"
                      type="time" 
                      value={newTime} 
                      onChange={(e) => setNewTime(e.target.value)}
                      className="bg-white border-gray-200"
                      min="09:00"
                      max="18:00"
                    />
                    <p className="text-xs text-gray-400 mt-1">9 AM to 6 PM only</p>
                  </div>

                  {/* Reschedule Button */}
                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-5"
                    onClick={handleReschedule}
                    disabled={!newDate || !newTime}
                  >
                    Confirm Reschedule
                  </Button>
                </>
              ) : (
                <div className="py-8 text-center">
                  <div className="bg-gray-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <CalendarClock className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 mb-1">No appointment selected</p>
                  <p className="text-sm text-gray-400">Select an appointment from the list to reschedule</p>
                </div>
              )}

              <p className="text-xs text-center text-gray-400 mt-4">
                * Patient will be notified via SMS about the reschedule
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <Card className="bg-blue-50 border-blue-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-blue-600">Scheduled</p>
              <p className="text-xl font-bold text-blue-700">{scheduledAppointments.length}</p>
            </CardContent>
          </Card>
          <Card className="bg-yellow-50 border-yellow-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-yellow-600">Today's Appointments</p>
              <p className="text-xl font-bold text-yellow-700">3</p>
            </CardContent>
          </Card>
          <Card className="bg-purple-50 border-purple-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-purple-600">Available Slots</p>
              <p className="text-xl font-bold text-purple-700">12</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}