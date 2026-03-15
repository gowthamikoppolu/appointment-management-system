import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CalendarDays, 
  Clock, 
  User, 
  Phone, 
  Calendar, 
  X,
  Heart,
  Activity,
  Stethoscope,
  Users,
  CalendarCheck,
  AlertCircle,
  CheckCircle2
} from "lucide-react";

// Sample appointments data with Indian names
const initialAppointments = [
  {
    id: 101,
    patientId: 201,
    patientName: "Rajesh Kumar",
    doctorId: 10,
    doctorName: "Dr. Bhuvanesh",
    appointmentTime: "2026-03-17 09:30:00",
    status: "SCHEDULED",
    type: "Check-up",
    phone: "+91 98765 43210",
    age: 45,
    gender: "Male",
    bloodGroup: "O+"
  },
  {
    id: 102,
    patientId: 202,
    patientName: "Priya Sharma",
    doctorId: 10,
    doctorName: "Dr. Bhuvanesh",
    appointmentTime: "2026-03-18 11:00:00",
    status: "SCHEDULED",
    type: "Follow-up",
    phone: "+91 98765 43211",
    age: 32,
    gender: "Female",
    bloodGroup: "A+"
  },
  {
    id: 103,
    patientId: 203,
    patientName: "Arjun Reddy",
    doctorId: 10,
    doctorName: "Dr. Bhuvanesh",
    appointmentTime: "2026-03-19 14:30:00",
    status: "SCHEDULED",
    type: "Consultation",
    phone: "+91 98765 43212",
    age: 28,
    gender: "Male",
    bloodGroup: "B+"
  },
  {
    id: 104,
    patientId: 204,
    patientName: "Sneha Gupta",
    doctorId: 10,
    doctorName: "Dr. Bhuvanesh",
    appointmentTime: "2026-03-20 16:45:00",
    status: "SCHEDULED",
    type: "Check-up",
    phone: "+91 98765 43213",
    age: 29,
    gender: "Female",
    bloodGroup: "AB+"
  },
  {
    id: 105,
    patientId: 205,
    patientName: "Venkat Rao",
    doctorId: 10,
    doctorName: "Dr. Bhuvanesh",
    appointmentTime: "2026-03-21 10:15:00",
    status: "SCHEDULED",
    type: "Follow-up",
    phone: "+91 98765 43214",
    age: 52,
    gender: "Male",
    bloodGroup: "O-"
  },
  {
    id: 106,
    patientId: 206,
    patientName: "Lakshmi Devi",
    doctorId: 10,
    doctorName: "Dr. Bhuvanesh",
    appointmentTime: "2026-03-22 09:00:00",
    status: "SCHEDULED",
    type: "Consultation",
    phone: "+91 98765 43215",
    age: 41,
    gender: "Female",
    bloodGroup: "B-"
  }
];

const statusColors: Record<string, string> = {
  SCHEDULED: "bg-blue-100 text-blue-700 border-blue-200",
  COMPLETED: "bg-green-100 text-green-700 border-green-200",
  CANCELLED: "bg-red-100 text-red-700 border-red-200",
  RESCHEDULED: "bg-yellow-100 text-yellow-700 border-yellow-200",
  IN_PROGRESS: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function DoctorAppointmentsPage() {
  const [selectedApt, setSelectedApt] = useState<any>(null);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [newDateTime, setNewDateTime] = useState("");

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  const handleReschedule = () => {
    if (newDateTime && selectedApt) {
      const formattedDateTime = newDateTime.replace("T", " ") + ":00";
      
      const updatedAppointments = appointments.map(apt => 
        apt.id === selectedApt.id 
          ? { ...apt, appointmentTime: formattedDateTime, status: "RESCHEDULED" }
          : apt
      );
      
      setAppointments(updatedAppointments);
      
      setSelectedApt({
        ...selectedApt,
        appointmentTime: formattedDateTime,
        status: "RESCHEDULED"
      });
      
      setShowRescheduleModal(false);
      setNewDateTime("");
      
      alert("Appointment rescheduled successfully!");
    } else {
      alert("Please select a new date and time");
    }
  };

  const handleCancel = () => {
    if (selectedApt) {
      const updatedAppointments = appointments.map(apt =>
        apt.id === selectedApt.id
          ? { ...apt, status: "CANCELLED" }
          : apt
      );
      
      setAppointments(updatedAppointments);
      
      setSelectedApt({
        ...selectedApt,
        status: "CANCELLED"
      });
      
      setShowCancelModal(false);
      
      alert("Appointment cancelled successfully!");
    }
  };

  const closeRescheduleModal = () => {
    setShowRescheduleModal(false);
    setNewDateTime("");
  };

  const closeCancelModal = () => {
    setShowCancelModal(false);
  };

  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(apt => 
    apt.appointmentTime.startsWith(today)
  ).length;

  const nextAppointment = appointments
    .filter(apt => apt.status === "SCHEDULED")
    .sort((a, b) => a.appointmentTime.localeCompare(b.appointmentTime))[0];

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          {/* Header with gradient */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-green-500 to-emerald-600 p-8 text-white shadow-lg mb-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-16 -mb-16"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, Dr. Bhuvanesh</h1>
                  <p className="text-blue-100 text-lg">Manage your appointments and patient care</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <Badge className="bg-white text-blue-600 px-4 py-2 text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date().toLocaleDateString('en-IN', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards with green/blue theme */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <CalendarDays className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Appointments</p>
                    <p className="text-2xl font-bold text-gray-800">{appointments.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-green-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-full">
                    <Activity className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Today</p>
                    <p className="text-2xl font-bold text-gray-800">{todayAppointments}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-emerald-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-100 rounded-full">
                    <CalendarCheck className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">This Week</p>
                    <p className="text-2xl font-bold text-gray-800">{appointments.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-cyan-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-cyan-100 rounded-full">
                    <Heart className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Next Patient</p>
                    <p className="text-xl font-bold text-gray-800 truncate">
                      {nextAppointment?.patientName || "None"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Appointments List */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <div className="p-1.5 bg-blue-500 rounded">
                  <Users className="h-4 w-4 text-white" />
                </div>
                Upcoming Appointments
              </h2>
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <Card 
                    key={apt.id} 
                    className={`cursor-pointer hover:shadow-xl transition-all border-l-4 transform hover:scale-[1.02] ${
                      apt.status === "CANCELLED" ? "border-l-red-500 opacity-60" : 
                      apt.status === "RESCHEDULED" ? "border-l-yellow-500" : 
                      "border-l-blue-500"
                    } ${selectedApt?.id === apt.id ? 'ring-2 ring-blue-400 shadow-lg' : ''}`}
                    onClick={() => setSelectedApt(apt)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {/* Avatar with gradient */}
                          <div className={`h-14 w-14 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                            apt.status === "CANCELLED" ? "bg-gradient-to-br from-gray-500 to-gray-600" :
                            apt.status === "RESCHEDULED" ? "bg-gradient-to-br from-yellow-500 to-orange-500" :
                            "bg-gradient-to-br from-blue-500 to-green-500"
                          }`}>
                            {getInitials(apt.patientName)}
                          </div>
                          
                          {/* Patient Info */}
                          <div>
                            <h3 className="font-semibold text-lg text-gray-800">{apt.patientName}</h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-blue-500" />
                                {apt.appointmentTime.split(' ')[0]}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3 text-green-500" />
                                {apt.appointmentTime.split(' ')[1]}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3 text-emerald-500" />
                                {apt.phone}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                                {apt.gender}, {apt.age} yrs
                              </Badge>
                              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                                {apt.bloodGroup}
                              </Badge>
                              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 text-xs">
                                {apt.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        
                        {/* Status Badge */}
                        <Badge className={statusColors[apt.status]}>
                          {apt.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right Column - Patient Details */}
            <div className="lg:col-span-1">
              {selectedApt ? (
                <Card className="sticky top-6 border-t-4 border-t-blue-500 shadow-xl">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-semibold flex items-center gap-2">
                        <div className="p-1.5 bg-green-500 rounded">
                          <User className="h-4 w-4 text-white" />
                        </div>
                        Appointment Details
                      </h2>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setSelectedApt(null)}
                        className="hover:bg-red-50 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Patient Header */}
                    <div className="text-center mb-6">
                      <div className="h-24 w-24 bg-gradient-to-br from-blue-500 via-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-3 shadow-lg">
                        {getInitials(selectedApt.patientName)}
                      </div>
                      <h3 className="font-bold text-xl text-gray-800">{selectedApt.patientName}</h3>
                      <p className="text-gray-500">Patient ID: {selectedApt.patientId}</p>
                    </div>

                    {/* Details Grid */}
                    <div className="space-y-3">
                      <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg border border-blue-100">
                        <p className="text-xs text-blue-600 mb-1 flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> Appointment Time
                        </p>
                        <p className="font-semibold text-gray-800">{selectedApt.appointmentTime}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Status</p>
                          <Badge className={statusColors[selectedApt.status]}>
                            {selectedApt.status}
                          </Badge>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Type</p>
                          <p className="font-semibold text-sm">{selectedApt.type}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Doctor</p>
                          <p className="font-semibold text-sm text-blue-600">{selectedApt.doctorName}</p>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Contact</p>
                          <p className="font-semibold text-sm">{selectedApt.phone}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Gender/Age</p>
                          <p className="font-semibold text-sm">{selectedApt.gender}, {selectedApt.age}y</p>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Blood Group</p>
                          <p className="font-semibold text-sm text-green-600">{selectedApt.bloodGroup}</p>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500 mb-1">Appointment ID</p>
                        <p className="font-semibold text-sm text-gray-600">#{selectedApt.id}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-6">
                      <Button 
                        className="flex-1 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white shadow-md"
                        onClick={() => setShowRescheduleModal(true)}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Reschedule
                      </Button>
                      <Button 
                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-md"
                        onClick={() => setShowCancelModal(true)}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="sticky top-6 border-2 border-dashed border-blue-200 bg-gradient-to-br from-blue-50 to-green-50">
                  <CardContent className="p-12 text-center">
                    <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <User className="h-10 w-10 text-blue-400" />
                    </div>
                    <h3 className="font-semibold text-gray-700 mb-2">No Appointment Selected</h3>
                    <p className="text-sm text-gray-500 mb-4">Select an appointment from the list to view details</p>
                    <Activity className="h-8 w-8 text-green-300 mx-auto animate-pulse" />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Reschedule Modal */}
          {showRescheduleModal && selectedApt && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border-t-4 border-t-blue-500">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <div className="p-1.5 bg-blue-500 rounded">
                    <Calendar className="h-4 w-4 text-white" />
                  </div>
                  Reschedule Appointment
                </h3>
                
                <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-gray-600">
                    <span className="font-semibold">Patient:</span> {selectedApt.patientName}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Current:</span> {selectedApt.appointmentTime}
                  </p>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select New Date & Time
                  </label>
                  <input 
                    type="datetime-local"
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                    value={newDateTime}
                    onChange={(e) => setNewDateTime(e.target.value)}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
                    onClick={handleReschedule}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Confirm
                  </Button>
                  <Button 
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                    onClick={closeRescheduleModal}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Cancel Modal */}
          {showCancelModal && selectedApt && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border-t-4 border-t-red-500">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-600">
                  <div className="p-1.5 bg-red-500 rounded">
                    <AlertCircle className="h-4 w-4 text-white" />
                  </div>
                  Cancel Appointment
                </h3>
                
                <div className="mb-6 p-3 bg-red-50 rounded-lg">
                  <p className="text-gray-600 mb-2">Are you sure you want to cancel this appointment?</p>
                  <p className="font-semibold text-lg text-gray-800">{selectedApt.patientName}</p>
                  <p className="text-gray-600">{selectedApt.appointmentTime}</p>
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white"
                    onClick={handleCancel}
                  >
                    Yes, Cancel
                  </Button>
                  <Button 
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                    onClick={closeCancelModal}
                  >
                    No, Keep it
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-gray-500">
            <div className="flex items-center justify-center gap-2">
              <Heart className="h-3 w-3 text-green-500" />
              <span>{appointments.length} total appointments • {todayAppointments} today</span>
              <Heart className="h-3 w-3 text-blue-500" />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}