import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockDoctors } from "@/services/MockData";
import { toast } from "sonner";

// Updated patients with Indian names only
const patients = [
  { id: 1, name: "Rajesh Kumar" },
  { id: 2, name: "Priya Sharma" },
  { id: 3, name: "Arjun Reddy" },
  { id: 4, name: "Sneha Gupta" },
  { id: 5, name: "Venkat Rao" },
  { id: 6, name: "Lakshmi Devi" },
  { id: 7, name: "Ravi Teja" },
  { id: 8, name: "Anjali Singh" },
  { id: 9, name: "Suresh Babu" },
  { id: 10, name: "Divya Nair" },
  { id: 11, name: "Pavan Kalyan" },
  { id: 12, name: "Kavitha Reddy" },
  { id: 13, name: "Manoj Sharma" },
  { id: 14, name: "Sunita Patel" },
  { id: 15, name: "Vikram Singh" }
];

// Updated doctors with Indian names only
const updatedMockDoctors = mockDoctors.map((doctor, index) => {
  const indianDoctors = [
    { name: "Dr. Bhuvanesh", specialty: "Cardiologist" },
    { name: "Dr. Shilpa", specialty: "Neurologist" },
    { name: "Dr. Madhurima", specialty: "Pediatrician" },
    { name: "Dr. Greeshma", specialty: "Dermatologist" },
    { name: "Dr. Karthik", specialty: "Orthopedic" },
    { name: "Dr. Pavan", specialty: "Ophthalmologist" },
    { name: "Dr. Gowthami", specialty: "Gynecologist" },
    { name: "Dr. Vyshnavi", specialty: "Psychiatrist" },
    { name: "Dr. Varshini", specialty: "Dentist" }
  ];
  
  const doc = indianDoctors[index % indianDoctors.length];
  
  return {
    ...doctor,
    id: index + 1,
    username: doc.name,
    name: doc.name,
    specialty: doc.specialty,
    available: true
  };
});

export default function ScheduleAppointmentPage() {
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const availableDoctors = updatedMockDoctors.filter((d) => d.available);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !doctorId || !date || !time) {
      toast.error("Please fill in all fields");
      return;
    }
    
    const selectedPatient = patients.find(p => p.id === parseInt(patientId));
    const selectedDoctor = updatedMockDoctors.find(d => d.id === parseInt(doctorId));
    
    toast.success(
      <div className="space-y-1">
        <p className="font-semibold">✅ Appointment Booked Successfully!</p>
        <p className="text-sm">Patient: {selectedPatient?.name}</p>
        <p className="text-sm">Doctor: {selectedDoctor?.name}</p>
        <p className="text-sm">Date: {date} | Time: {time}</p>
      </div>
    );
    
    setPatientId("");
    setDoctorId("");
    setDate("");
    setTime("");
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <DashboardLayout>
      <div className="space-y-6 p-4 md:p-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Schedule Appointment</h1>
          <p className="text-muted-foreground mt-1">Book an appointment on behalf of a patient</p>
        </div>

        <Card className="max-w-2xl shadow-lg border-t-4 border-t-blue-500">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm">+</span>
              New Appointment Booking
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-base font-medium">Patient <span className="text-red-500">*</span></Label>
                <Select value={patientId} onValueChange={setPatientId}>
                  <SelectTrigger className="w-full bg-white border-gray-200">
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((p) => (
                      <SelectItem key={p.id} value={String(p.id)} className="cursor-pointer">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center text-xs font-bold">
                            {p.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span>{p.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-base font-medium">Doctor <span className="text-red-500">*</span></Label>
                <Select value={doctorId} onValueChange={setDoctorId}>
                  <SelectTrigger className="w-full bg-white border-gray-200">
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDoctors.map((d) => (
                      <SelectItem key={d.id} value={String(d.id)} className="cursor-pointer">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center text-xs font-bold">
                            {d.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <span className="font-medium">{d.name}</span>
                            <span className="text-xs text-gray-500 ml-2">— {d.specialty}</span>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-base font-medium">Date <span className="text-red-500">*</span></Label>
                  <Input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    min={today}
                    className="bg-white border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-base font-medium">Time <span className="text-red-500">*</span></Label>
                  <Input 
                    type="time" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)}
                    className="bg-white border-gray-200"
                    min="09:00"
                    max="18:00"
                  />
                  <p className="text-xs text-gray-400 mt-1">9 AM to 6 PM only</p>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-6 text-lg mt-4"
              >
                Schedule Appointment
              </Button>

              <p className="text-xs text-center text-gray-400 mt-4">
                * Confirmation SMS will be sent to the patient
              </p>
            </form>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          <Card className="bg-blue-50 border-blue-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-blue-600">Doctors</p>
              <p className="text-lg font-bold text-blue-700">{availableDoctors.length}</p>
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-green-600">Patients</p>
              <p className="text-lg font-bold text-green-700">{patients.length}</p>
            </CardContent>
          </Card>
          <Card className="bg-purple-50 border-purple-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-purple-600">Today</p>
              <p className="text-lg font-bold text-purple-700">8</p>
            </CardContent>
          </Card>
          <Card className="bg-orange-50 border-orange-100">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-orange-600">Upcoming</p>
              <p className="text-lg font-bold text-orange-700">12</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}