import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { 
  CalendarDays, 
  Clock, 
  Users, 
  UserPlus,
  Activity,
  ChevronRight,
  Stethoscope,
  Bell,
  CheckCircle2,
  XCircle,
  Heart,
  FileText,
  Calendar
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [available, setAvailable] = useState(true);

  const appointments = [
    { name: "Tharun", time: "09:00 AM", type: "Check-up", status: "waiting" },
    { name: "Pavan", time: "10:30 AM", type: "Follow-up", status: "scheduled" },
    { name: "Nikhith", time: "11:45 AM", type: "Consultation", status: "scheduled" }
  ];

  const recentPatients = [
    { name: "Tharun", time: "2 days ago", condition: "Hypertension" },
    { name: "Pavan", time: "Yesterday", condition: "Diabetes" },
    { name: "Nikhith", time: "Today", condition: "Migraine" }
  ];

  const handleAddRecord = (name: string) => {
    toast.success(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-green-500 rounded-full">
          <FileText className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">Adding Record</p>
          <p className="text-xs text-gray-500">Creating medical record for {name}</p>
        </div>
      </div>
    );
    navigate(`/doctor/add-record?patient=${name}`);
  };

  const handleNewAppointment = () => {
    toast.info(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-blue-500 rounded-full">
          <Calendar className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">New Appointment</p>
          <p className="text-xs text-gray-500">Creating new appointment</p>
        </div>
      </div>
    );
    navigate("/doctor/new-appointment");
  };

  const handlePatientList = () => {
    toast.info(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-blue-500 rounded-full">
          <Users className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">Loading Patients</p>
          <p className="text-xs text-gray-500">Fetching patient list</p>
        </div>
      </div>
    );
    navigate("/doctor/patients");
  };

  const handlePatientClick = (name: string) => {
    toast.info(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-blue-500 rounded-full">
          <Activity className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">Viewing Patient</p>
          <p className="text-xs text-gray-500">Loading {name}'s details</p>
        </div>
      </div>
    );
    navigate(`/doctor/patient/${name}`);
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50">
        <div className="p-4 md:p-6 max-w-5xl mx-auto">
          {/* Header with gradient */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-green-500 to-emerald-600 p-8 text-white shadow-lg mb-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-16 -mb-16"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Stethoscope className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, Dr. Bhuvanesh</h1>
                    <p className="text-blue-100 text-lg">Manage your patients and appointments</p>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                    <div className={`h-3 w-3 rounded-full ${available ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                    <span className="text-white font-medium">{available ? "Available" : "Not Available"}</span>
                  </div>
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    onClick={() => setAvailable(!available)}
                    className="bg-white text-white-600 hover:bg-white-50"
                  >
                    {available ? "Go Offline" : "Go Online"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <CalendarDays className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Today</p>
                    <p className="text-2xl font-bold text-gray-800">3</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-green-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Completed</p>
                    <p className="text-2xl font-bold text-gray-800">1</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-emerald-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <Users className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Patients</p>
                    <p className="text-2xl font-bold text-gray-800">3</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-amber-500 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Waiting</p>
                    <p className="text-2xl font-bold text-gray-800">2</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Today's Schedule */}
          <Card className="border-t-4 border-t-blue-500 shadow-xl mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <div className="p-1.5 bg-blue-500 rounded">
                    <CalendarDays className="h-5 w-5 text-white" />
                  </div>
                  Today's Schedule
                </h2>
                <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                  3 Appointments
                </Badge>
              </div>
              
              <div className="space-y-3">
                {appointments.map((apt, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-md transition-all bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        apt.status === 'waiting' 
                          ? 'bg-amber-100' 
                          : 'bg-green-100'
                      }`}>
                        <span className="font-bold text-gray-700">
                          {apt.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-800">{apt.name}</span>
                          <Badge className={
                            apt.status === 'waiting' 
                              ? 'bg-amber-100 text-amber-700 border-amber-200'
                              : 'bg-blue-100 text-blue-700 border-blue-200'
                          }>
                            {apt.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <Clock className="h-3 w-3 text-blue-500" />
                            {apt.time}
                          </span>
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <Heart className="h-3 w-3 text-green-500" />
                            {apt.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => handleAddRecord(apt.name)}
                      className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Add Record
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
                <Button 
                  onClick={handleNewAppointment}
                  className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  New Appointment
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handlePatientList}
                  className="border-2 border-blue-200 text-white-600 hover:bg-blue-50"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Patient List
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Patients */}
          <Card className="border-t-4 border-t-green-500 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <div className="p-1.5 bg-green-500 rounded">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  Recent Patients
                </h2>
                <Badge className="bg-green-100 text-green-700 border-green-200">
                  Last 3 visits
                </Badge>
              </div>
              
              <div className="space-y-3">
                {recentPatients.map((patient, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 hover:border-green-200 hover:shadow-md transition-all bg-white cursor-pointer group"
                    onClick={() => handlePatientClick(patient.name)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-bold">
                        {patient.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                            {patient.name}
                          </span>
                          <Badge variant="outline" className="border-green-200 text-green-600">
                            {patient.condition}
                          </Badge>
                        </div>
                        <span className="text-sm text-gray-500">{patient.time}</span>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                ))}
              </div>

              <div className="mt-4 text-center">
                <Button 
                  variant="link" 
                  onClick={handlePatientList}
                  className="text-white-600 hover:text-white-600"
                >
                  View all patients
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Bell className="h-4 w-4 text-blue-500" />
              <span>3 reminders</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-gray-300"></div>
            <div className="flex items-center gap-1">
              <Activity className="h-4 w-4 text-green-500" />
              <span>Updated just now</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}