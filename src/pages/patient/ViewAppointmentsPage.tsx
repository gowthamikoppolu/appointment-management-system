import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Building2, IndianRupee, User, Phone, Mail } from "lucide-react";
import { toast } from "sonner";

// Appointment type - Book page తో exactly same
interface Appointment {
  id: string;
  doctorId: number;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  patientName: string;
  patientPhone: string;
  hospital: string;
  location: string;
  consultationFee: number;
  type: 'video' | 'clinic';
  bookedAt: string;
}

export default function ViewAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Load appointments from localStorage
  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    try {
      const saved = localStorage.getItem('appointments');
      
      if (saved) {
        const appointmentsList = JSON.parse(saved);
        console.log('Loaded appointments:', appointmentsList);
        
        // Ensure it's an array and sort by date (newest first)
        if (Array.isArray(appointmentsList)) {
          const sorted = appointmentsList.sort((a, b) => 
            new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime()
          );
          setAppointments(sorted);
        } else {
          setAppointments([appointmentsList]);
        }
      } else {
        setAppointments([]);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  // Cancel appointment
  const cancelAppointment = (id: string) => {
    try {
      const updated = appointments.map(apt => 
        apt.id === id ? { ...apt, status: 'cancelled' } : apt
      );
      setAppointments(updated);
      localStorage.setItem('appointments', JSON.stringify(updated));
      toast.success('Appointment cancelled successfully');
    } catch (error) {
      toast.error('Failed to cancel appointment');
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  // Format time
  const formatTime = (timeString: string) => {
    try {
      // If time is in HH:MM format
      if (timeString.includes(':')) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
      }
      return timeString;
    } catch {
      return timeString;
    }
  };

  // Status badge colors
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'scheduled': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Get type icon and text
  const getTypeDisplay = (type: 'video' | 'clinic') => {
    return type === 'video' ? 'Video Call' : 'In-person';
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-8 flex justify-center items-center min-h-[60vh]">
          <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-4 max-w-4xl mx-auto">
        {/* Header with Stats */}
        <div className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">My Appointments</h1>
              <p className="text-gray-500">
                You have {appointments.length} appointment{appointments.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            {/* Quick Stats */}
            {appointments.length > 0 && (
              <div className="flex gap-2">
                <div className="bg-blue-50 px-3 py-1 rounded-full">
                  <span className="text-sm font-medium text-blue-600">
                    {appointments.filter(a => a.status === 'scheduled').length} Upcoming
                  </span>
                </div>
                <div className="bg-green-50 px-3 py-1 rounded-full">
                  <span className="text-sm font-medium text-green-600">
                    {appointments.filter(a => a.status === 'completed').length} Completed
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Appointments List */}
        <div className="space-y-4">
          {appointments.length > 0 ? (
            appointments.map((apt) => (
              <Card key={apt.id} className="hover:shadow-md transition-shadow overflow-hidden">
                {/* Colored top border based on status */}
                <div className={`h-1 w-full ${
                  apt.status === 'scheduled' ? 'bg-blue-500' :
                  apt.status === 'completed' ? 'bg-green-500' : 'bg-red-500'
                }`} />
                
                <CardContent className="p-5">
                  {/* Status Badge and Fee */}
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="secondary" className={getStatusColor(apt.status)}>
                      {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                    </Badge>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">{getTypeDisplay(apt.type)}</span>
                      <span className="flex items-center text-gray-700 font-medium">
                        <IndianRupee className="h-4 w-4" />
                        {apt.consultationFee}
                      </span>
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="mb-3">
                    <h3 className="font-semibold text-lg">{apt.doctorName}</h3>
                    <p className="text-sm text-blue-600">{apt.specialty}</p>
                  </div>

                  {/* Patient Info */}
                  <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Patient Details</p>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3 text-gray-400" />
                        {apt.patientName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3 text-gray-400" />
                        {apt.patientPhone}
                      </span>
                    </div>
                  </div>

                  {/* Date and Time */}
                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{formatDate(apt.date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{formatTime(apt.time)}</span>
                    </div>
                  </div>

                  {/* Hospital and Location */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <span className="font-medium">{apt.hospital}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{apt.location}</span>
                    </div>
                  </div>

                  {/* Booking Info */}
                  <div className="mb-4 text-xs text-gray-400">
                    Booked on: {new Date(apt.bookedAt).toLocaleString('en-IN')}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-3 border-t">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        toast.info(
                          <div className="space-y-2">
                            <p className="font-semibold">Appointment Details</p>
                            <p className="text-sm"><span className="font-medium">ID:</span> {apt.id}</p>
                            <p className="text-sm"><span className="font-medium">Doctor:</span> {apt.doctorName}</p>
                            <p className="text-sm"><span className="font-medium">Specialty:</span> {apt.specialty}</p>
                            <p className="text-sm"><span className="font-medium">Date:</span> {formatDate(apt.date)} at {formatTime(apt.time)}</p>
                            <p className="text-sm"><span className="font-medium">Hospital:</span> {apt.hospital}</p>
                            <p className="text-sm"><span className="font-medium">Patient:</span> {apt.patientName}</p>
                            <p className="text-sm"><span className="font-medium">Phone:</span> {apt.patientPhone}</p>
                          </div>
                        );
                      }}
                    >
                      View Details
                    </Button>
                    
                    {apt.status === 'scheduled' && (
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => cancelAppointment(apt.id)}
                      >
                        Cancel Appointment
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="bg-blue-50 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="h-10 w-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Appointments Yet</h3>
                <p className="text-gray-500 mb-6">Book your first appointment with our top doctors</p>
                <Button 
                  onClick={() => window.location.href = '/patient/book-appointment'}
                  className="bg-blue-600 hover:bg-blue-700 px-8"
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Summary Footer */}
        {appointments.length > 0 && (
          <div className="mt-6 text-center text-sm text-gray-400">
            <p>Total spent: ₹{appointments.reduce((sum, apt) => sum + apt.consultationFee, 0)}</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}