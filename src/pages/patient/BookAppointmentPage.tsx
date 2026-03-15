import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  GraduationCap, 
  Languages, 
  Stethoscope,
  IndianRupee,
  Video,
  Building2,
  CheckCircle2,
  User,
  Phone,
  X
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

// Types
interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualifications: string[];
  experience: number;
  rating: number;
  totalPatients: number;
  location: string;
  city: string;
  hospital: string;
  consultationFee: number;
  languages: string[];
  about: string;
  availability: string;
}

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
  consultationFee: number;
  type: 'video' | 'clinic';
  bookedAt: string;
}

// Doctors Data
const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Vimala",
    specialty: "Cardiologist",
    qualifications: ["MBBS", "MD", "DM Cardiology"],
    experience: 15,
    rating: 4.9,
    totalPatients: 12500,
    location: "Jubilee Hills",
    city: "Hyderabad",
    hospital: "Apollo Hospitals",
    consultationFee: 1200,
    languages: ["Telugu", "English", "Hindi"],
    about: "Senior Cardiologist specializing in interventional cardiology and heart failure management.",
    availability: "Mon-Sat, 10 AM - 4 PM"
  },
  {
    id: 2,
    name: "Dr. Sumalatha",
    specialty: "Neurologist",
    qualifications: ["MBBS", "MD", "DM Neurology"],
    experience: 12,
    rating: 4.8,
    totalPatients: 8900,
    location: "Banjara Hills",
    city: "Hyderabad",
    hospital: "Yashoda Hospitals",
    consultationFee: 1500,
    languages: ["Telugu", "English", "Tamil"],
    about: "Expert neurologist specializing in stroke management and epilepsy treatment.",
    availability: "Mon-Fri, 9 AM - 5 PM"
  },
  {
    id: 3,
    name: "Dr. Harshitha",
    specialty: "Pediatrician",
    qualifications: ["MBBS", "MD Pediatrics"],
    experience: 8,
    rating: 4.7,
    totalPatients: 6500,
    location: "Gachibowli",
    city: "Hyderabad",
    hospital: "Rainbow Children's Hospital",
    consultationFee: 900,
    languages: ["Telugu", "English", "Hindi"],
    about: "Dedicated pediatrician with expertise in newborn care and childhood vaccinations.",
    availability: "Mon-Sat, 9 AM - 3 PM"
  },
  {
    id: 4,
    name: "Dr. Reddy",
    specialty: "Dermatologist",
    qualifications: ["MBBS", "MD Dermatology"],
    experience: 10,
    rating: 4.6,
    totalPatients: 7800,
    location: "Madhapur",
    city: "Hyderabad",
    hospital: "Care Hospitals",
    consultationFee: 1000,
    languages: ["Telugu", "English"],
    about: "Specializes in cosmetic dermatology and laser treatments.",
    availability: "Tue-Sat, 11 AM - 6 PM"
  },
  {
    id: 5,
    name: "Dr. Karthik",
    specialty: "Orthopedic",
    qualifications: ["MBBS", "MS Ortho"],
    experience: 14,
    rating: 4.9,
    totalPatients: 11200,
    location: "Hitech City",
    city: "Hyderabad",
    hospital: "KIMS Hospitals",
    consultationFee: 1300,
    languages: ["Telugu", "English", "Kannada"],
    about: "Joint replacement specialist with expertise in knee and hip replacements.",
    availability: "Mon-Sat, 10 AM - 5 PM"
  },
  {
    id: 6,
    name: "Dr. Pavan",
    specialty: "Ophthalmologist",
    qualifications: ["MBBS", "MS Ophthalmology"],
    experience: 9,
    rating: 4.7,
    totalPatients: 7200,
    location: "Ameerpet",
    city: "Hyderabad",
    hospital: "LV Prasad Eye Institute",
    consultationFee: 850,
    languages: ["Telugu", "English", "Hindi"],
    about: "Retina specialist with expertise in cataract surgery.",
    availability: "Mon-Fri, 9 AM - 4 PM"
  },
  {
    id: 7,
    name: "Dr. Gowthami",
    specialty: "Gynecologist",
    qualifications: ["MBBS", "MD"],
    experience: 11,
    rating: 4.8,
    totalPatients: 9500,
    location: "Secunderabad",
    city: "Hyderabad",
    hospital: "Fernandez Hospital",
    consultationFee: 1100,
    languages: ["Telugu", "English", "Tamil"],
    about: "Experienced gynecologist specializing in high-risk pregnancies.",
    availability: "Mon-Sat, 10 AM - 4 PM"
  },
  {
    id: 8,
    name: "Dr. Vyshnavi",
    specialty: "Psychiatrist",
    qualifications: ["MBBS", "MD Psychiatry"],
    experience: 7,
    rating: 4.8,
    totalPatients: 4300,
    location: "Kondapur",
    city: "Hyderabad",
    hospital: "Mind Wellness Clinic",
    consultationFee: 1200,
    languages: ["Telugu", "English", "Hindi"],
    about: "Mental health specialist focusing on anxiety and depression.",
    availability: "Mon-Fri, 10 AM - 7 PM"
  },
  {
    id: 9,
    name: "Dr. Varshini",
    specialty: "Dentist",
    qualifications: ["BDS", "MDS Orthodontics"],
    experience: 6,
    rating: 4.7,
    totalPatients: 5100,
    location: "Kukatpally",
    city: "Hyderabad",
    hospital: "Smile Dental Clinic",
    consultationFee: 600,
    languages: ["Telugu", "English"],
    about: "Orthodontist specializing in braces and aligners.",
    availability: "Mon-Sat, 9 AM - 8 PM"
  }
];

// Time slots
const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "02:00 PM",
  "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
  "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM"
];

export default function BookAppointmentPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [consultationType, setConsultationType] = useState<'video' | 'clinic'>('video');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookedAppointment, setBookedAppointment] = useState<Appointment | null>(null);

  // Filter doctors based on search
  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Get initials from name
  const getInitials = (name: string) => {
    return name
      .replace('Dr. ', '')
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Render star rating
  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-3 w-3 ${
              star <= Math.floor(rating) 
                ? 'text-yellow-400 fill-current' 
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-xs font-medium">{rating}</span>
      </div>
    );
  };

  // Validate phone number
  const isValidPhone = (phone: string) => {
    return /^\d{10}$/.test(phone);
  };

  // Reset form
  const resetForm = () => {
    setSelectedDoctor(null);
    setSelectedDate("");
    setSelectedTime("");
    setPatientName("");
    setPatientPhone("");
    setConsultationType('video');
  };

  // Handle booking
  const handleBooking = () => {
    // Validation
    if (!selectedDoctor) {
      toast.error("Please select a doctor");
      return;
    }
    if (!selectedDate) {
      toast.error("Please select a date");
      return;
    }
    if (!selectedTime) {
      toast.error("Please select a time");
      return;
    }
    if (!patientName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!isValidPhone(patientPhone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    // Create appointment
    const newAppointment: Appointment = {
      id: `APT${Date.now()}`,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: selectedDate,
      time: selectedTime,
      status: 'scheduled',
      patientName: patientName.trim(),
      patientPhone: patientPhone,
      hospital: selectedDoctor.hospital,
      consultationFee: selectedDoctor.consultationFee,
      type: consultationType,
      bookedAt: new Date().toISOString()
    };

    // Get existing appointments from localStorage
    const existingAppointments = localStorage.getItem('appointments');
    const appointments = existingAppointments ? JSON.parse(existingAppointments) : [];
    
    // Add new appointment
    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    // Show confirmation
    setBookedAppointment(newAppointment);
    setShowConfirmation(true);
    
    // Show success message
    toast.success("Appointment booked successfully!");
    
    // Reset form
    resetForm();
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50">
        <div className="p-4 md:p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Book Appointment</h1>
            <p className="text-gray-600 mt-1">Choose from Hyderabad's best doctors</p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search by doctor, specialty, hospital, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-6 text-lg bg-white border-gray-200 rounded-xl"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Doctors List */}
            <div className="lg:col-span-2 space-y-4">
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <Card 
                    key={doctor.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedDoctor?.id === doctor.id 
                        ? 'border-blue-500 ring-2 ring-blue-200 bg-blue-50' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedDoctor(doctor)}
                  >
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        {/* Avatar */}
                        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                          {getInitials(doctor.name)}
                        </div>

                        {/* Doctor Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap justify-between items-start gap-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                              <p className="text-sm text-blue-600">{doctor.specialty}</p>
                            </div>
                            {renderRating(doctor.rating)}
                          </div>

                          {/* Qualifications */}
                          <div className="flex flex-wrap gap-1 mt-1">
                            {doctor.qualifications.map((qual, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {qual}
                              </Badge>
                            ))}
                          </div>

                          {/* Details */}
                          <div className="grid grid-cols-2 gap-2 mt-2 text-xs text-gray-600">
                            <div className="flex items-center gap-1">
                              <GraduationCap className="h-3 w-3" />
                              <span>{doctor.experience} years</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <IndianRupee className="h-3 w-3" />
                              <span>₹{doctor.consultationFee}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span className="truncate">{doctor.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Languages className="h-3 w-3" />
                              <span className="truncate">{doctor.languages[0]}</span>
                            </div>
                          </div>

                          {/* Hospital */}
                          <div className="mt-2 flex items-center gap-1 text-xs">
                            <Building2 className="h-3 w-3 text-gray-400" />
                            <span className="text-gray-600 truncate">{doctor.hospital}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="p-8 text-center">
                  <Stethoscope className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No doctors found</p>
                  <p className="text-sm text-gray-400 mt-1">Try adjusting your search</p>
                </Card>
              )}
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-1">
              {selectedDoctor ? (
                <Card className="sticky top-6">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                    <CardTitle className="text-lg flex justify-between items-center">
                      <span>Book Appointment</span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setSelectedDoctor(null)}
                        className="h-8 w-8 p-0 text-white hover:bg-white/20"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </CardTitle>
                    <p className="text-xs text-blue-100">{selectedDoctor.name}</p>
                  </CardHeader>
                  
                  <CardContent className="p-4 space-y-4">
                    {/* Doctor Summary */}
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm">{selectedDoctor.specialty}</p>
                          <p className="text-xs text-gray-600">{selectedDoctor.hospital}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">₹{selectedDoctor.consultationFee}</p>
                          <p className="text-xs text-gray-500">Fee</p>
                        </div>
                      </div>
                    </div>

                    {/* Patient Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm flex items-center gap-2">
                        <User className="h-4 w-4" /> Full Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                      />
                    </div>

                    {/* Patient Phone */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm flex items-center gap-2">
                        <Phone className="h-4 w-4" /> Phone Number
                      </Label>
                      <Input
                        id="phone"
                        placeholder="10-digit mobile number"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        maxLength={10}
                      />
                    </div>

                    {/* Date Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-sm flex items-center gap-2">
                        <Calendar className="h-4 w-4" /> Select Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        min={today}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div className="space-y-2">
                        <Label className="text-sm flex items-center gap-2">
                          <Clock className="h-4 w-4" /> Available Time Slots
                        </Label>
                        <div className="grid grid-cols-2 gap-2">
                          {timeSlots.map((time) => (
                            <Button
                              key={time}
                              type="button"
                              variant={selectedTime === time ? "default" : "outline"}
                              size="sm"
                              onClick={() => setSelectedTime(time)}
                              className="text-xs"
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Consultation Type */}
                    <div className="space-y-2">
                      <Label className="text-sm">Consultation Type</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          type="button"
                          variant={consultationType === 'video' ? "default" : "outline"}
                          size="sm"
                          onClick={() => setConsultationType('video')}
                          className="flex items-center gap-2"
                        >
                          <Video className="h-4 w-4" /> Video
                        </Button>
                        <Button
                          type="button"
                          variant={consultationType === 'clinic' ? "default" : "outline"}
                          size="sm"
                          onClick={() => setConsultationType('clinic')}
                          className="flex items-center gap-2"
                        >
                          <Building2 className="h-4 w-4" /> In Person
                        </Button>
                      </div>
                    </div>

                    {/* Book Button */}
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                      onClick={handleBooking}
                      disabled={!selectedDate || !selectedTime || !patientName || !patientPhone}
                    >
                      Confirm Booking
                    </Button>

                    <p className="text-xs text-center text-gray-400">
                      By booking, you agree to our terms
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <Card className="sticky top-6">
                  <CardContent className="p-6 text-center">
                    <div className="bg-blue-50 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Stethoscope className="h-8 w-8 text-blue-500" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">No Doctor Selected</h3>
                    <p className="text-sm text-gray-500">
                      Select a doctor from the list to book your appointment
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-6 w-6" />
              Appointment Confirmed!
            </DialogTitle>
          </DialogHeader>
          
          {bookedAppointment && (
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">{bookedAppointment.doctorName}</p>
                    <p className="text-sm text-gray-600">{bookedAppointment.specialty}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    Confirmed
                  </Badge>
                </div>
                
                <Separator className="my-3" />
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date:</span>
                    <span className="font-medium">{formatDate(bookedAppointment.date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time:</span>
                    <span className="font-medium">{bookedAppointment.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Hospital:</span>
                    <span className="font-medium">{bookedAppointment.hospital}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Patient:</span>
                    <span className="font-medium">{bookedAppointment.patientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span className="font-medium capitalize">{bookedAppointment.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Fee:</span>
                    <span className="font-medium">₹{bookedAppointment.consultationFee}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">ID:</span>
                    <span className="font-mono">{bookedAppointment.id}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowConfirmation(false);
                    setBookedAppointment(null);
                  }}
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    setShowConfirmation(false);
                    window.location.href = '/patient/view-appointments';
                  }}
                >
                  View Appointments
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}