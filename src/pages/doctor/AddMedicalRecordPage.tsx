import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { 
  CalendarIcon, 
  FileText, 
  User, 
  Stethoscope, 
  Activity, 
  AlertCircle,
  Heart,
  Thermometer,
  Droplets,
  Pill,
  ClipboardList,
  ExternalLink,
  CheckCircle2,
  Clock,
  Users,
  CalendarCheck
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

// Enhanced patient data with Indian names
const patients = [
  { id: 1, name: "Rajesh Kumar", age: 45, gender: "Male", lastVisit: "2026-03-10", bloodGroup: "O+", phone: "+91 98765 43210" },
  { id: 2, name: "Priya Sharma", age: 32, gender: "Female", lastVisit: "2026-03-12", bloodGroup: "A+", phone: "+91 98765 43211" },
  { id: 3, name: "Arjun Reddy", age: 28, gender: "Male", lastVisit: "2026-03-14", bloodGroup: "B+", phone: "+91 98765 43212" },
  { id: 4, name: "Sneha Gupta", age: 52, gender: "Female", lastVisit: "2026-03-08", bloodGroup: "AB+", phone: "+91 98765 43213" },
  { id: 5, name: "Venkat Rao", age: 39, gender: "Male", lastVisit: "2026-03-09", bloodGroup: "O-", phone: "+91 98765 43214" },
  { id: 6, name: "Lakshmi Devi", age: 41, gender: "Female", lastVisit: "2026-03-11", bloodGroup: "B-", phone: "+91 98765 43215" },
  { id: 7, name: "Ravi Teja", age: 35, gender: "Male", lastVisit: "2026-03-13", bloodGroup: "A-", phone: "+91 98765 43216" },
  { id: 8, name: "Anjali Singh", age: 29, gender: "Female", lastVisit: "2026-03-07", bloodGroup: "O+", phone: "+91 98765 43217" },
];

// Enhanced doctor data with Indian names
const doctors = [
  { id: 1, name: "Dr. Bhuvanesh", specialization: "Cardiologist", experience: 15, available: true, patients: 12500, rating: 4.9 },
  { id: 2, name: "Dr. Shilpa", specialization: "Neurologist", experience: 12, available: true, patients: 8900, rating: 4.8 },
  { id: 3, name: "Dr. Madhurima", specialization: "Pediatrician", experience: 8, available: true, patients: 6500, rating: 4.7 },
  { id: 4, name: "Dr. Greeshma", specialization: "Dermatologist", experience: 10, available: true, patients: 7800, rating: 4.8 },
  { id: 5, name: "Dr. Karthik", specialization: "Orthopedic", experience: 14, available: true, patients: 11200, rating: 4.9 },
  { id: 6, name: "Dr. Pavan", specialization: "Ophthalmologist", experience: 9, available: true, patients: 7200, rating: 4.7 },
  { id: 7, name: "Dr. Gowthami", specialization: "Gynecologist", experience: 11, available: true, patients: 9500, rating: 4.8 },
  { id: 8, name: "Dr. Vyshnavi", specialization: "Psychiatrist", experience: 7, available: true, patients: 4300, rating: 4.8 },
  { id: 9, name: "Dr. Varshini", specialization: "Dentist", experience: 6, available: true, patients: 5100, rating: 4.7 },
];

// Medical departments/websites for reference
const medicalResources = [
  { name: "Mayo Clinic", url: "https://www.mayoclinic.org", color: "from-green-500 to-emerald-600" },
  { name: "WebMD", url: "https://www.webmd.com", color: "from-blue-500 to-cyan-600" },
  { name: "Cleveland Clinic", url: "https://my.clevelandclinic.org", color: "from-green-600 to-teal-600" },
  { name: "Johns Hopkins", url: "https://www.hopkinsmedicine.org", color: "from-blue-600 to-indigo-600" },
  { name: "MedlinePlus", url: "https://medlineplus.gov", color: "from-emerald-500 to-green-600" },
  { name: "WHO", url: "https://www.who.int", color: "from-cyan-500 to-blue-600" },
];

// Diagnosis types for suggestions
const diagnosisTypes = [
  "Hypertension",
  "Type 2 Diabetes",
  "Upper Respiratory Infection",
  "Migraine",
  "Anxiety Disorder",
  "Asthma",
  "Arthritis",
  "Gastroenteritis",
  "Urinary Tract Infection",
  "Allergic Rhinitis",
  "Bronchitis",
  "Dermatitis",
  "Thyroid Disorder",
  "Anemia",
  "Pneumonia"
];

export default function AddMedicalRecordPage() {
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [notes, setNotes] = useState("");
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
  const [followUpDate, setFollowUpDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bloodPressure, setBloodPressure] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [temperature, setTemperature] = useState("");
  const [prescription, setPrescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Enhanced validation
    if (!patientId) {
      toast.error("Please select a patient", {
        description: "Choose a patient from the list to continue",
        icon: <AlertCircle className="h-4 w-4" />,
      });
      return;
    }
    
    if (!doctorId) {
      toast.error("Please select a doctor", {
        description: "Assign a doctor to this medical record",
        icon: <AlertCircle className="h-4 w-4" />,
      });
      return;
    }
    
    if (!diagnosis) {
      toast.error("Please enter a diagnosis", {
        description: "Diagnosis is required for medical records",
        icon: <AlertCircle className="h-4 w-4" />,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success message with more details
      toast.success("Medical record created successfully!", {
        description: `Record has been saved for ${patients.find(p => p.id === parseInt(patientId))?.name}`,
        duration: 5000,
      });

      // Reset form
      setPatientId("");
      setDoctorId("");
      setDiagnosis("");
      setSymptoms("");
      setNotes("");
      setFollowUpDate("");
      setBloodPressure("");
      setHeartRate("");
      setTemperature("");
      setPrescription("");
      
    } catch (error) {
      toast.error("Failed to create medical record", {
        description: "Please try again later or contact support",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const openMedicalResource = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const selectedPatient = patients.find(p => p.id === parseInt(patientId));
  const selectedDoctor = doctors.find(d => d.id === parseInt(doctorId));

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50">
        <div className="space-y-6 p-4 md:p-6 max-w-7xl mx-auto">
          {/* Header with gradient */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-green-500 to-emerald-600 p-8 text-white shadow-lg">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-16 -mb-16"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">Add Medical Record</h1>
                  <p className="text-blue-100 text-lg">Create comprehensive medical records for patient consultations</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <Button 
                    variant="secondary" 
                    className="bg-white text-white-600 hover:bg-blue-50"
                    onClick={() => openMedicalResource("https://www.mayoclinic.org")}
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Medical Resources
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick stats with green/blue theme */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Patients</p>
                    <p className="text-2xl font-bold text-gray-800">{patients.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-green-500 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-full">
                    <Stethoscope className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Available Doctors</p>
                    <p className="text-2xl font-bold text-gray-800">{doctors.filter(d => d.available).length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-emerald-500 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-100 rounded-full">
                    <Activity className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Today's Visits</p>
                    <p className="text-2xl font-bold text-gray-800">12</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-cyan-500 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-cyan-100 rounded-full">
                    <CalendarCheck className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Follow-ups</p>
                    <p className="text-2xl font-bold text-gray-800">8</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main form with green/blue theme */}
          <Card className="border-t-4 border-t-blue-500 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <ClipboardList className="h-5 w-5 text-white" />
                </div>
                Medical Record Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Patient and Doctor Selection */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-gray-700 font-medium">
                      <div className="p-1 bg-blue-100 rounded">
                        <User className="h-4 w-4 text-blue-600" />
                      </div>
                      Select Patient
                    </Label>
                    <Select value={patientId} onValueChange={setPatientId}>
                      <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200">
                        <SelectValue placeholder="Choose a patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map((p) => (
                          <SelectItem key={p.id} value={String(p.id)}>
                            <div className="flex flex-col">
                              <span className="font-medium">{p.name}</span>
                              <span className="text-xs text-gray-500">
                                {p.age} yrs • {p.gender} • {p.bloodGroup} • Last: {p.lastVisit}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedPatient && (
                      <div className="flex items-center gap-2 mt-2 p-2 bg-blue-50 rounded-lg">
                        <Badge className="bg-blue-500">ID: {selectedPatient.id}</Badge>
                        <Badge variant="outline" className="border-blue-300 text-blue-700">
                          <Phone className="h-3 w-3 mr-1" />
                          {selectedPatient.phone}
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-gray-700 font-medium">
                      <div className="p-1 bg-green-100 rounded">
                        <Stethoscope className="h-4 w-4 text-green-600" />
                      </div>
                      Attending Doctor
                    </Label>
                    <Select value={doctorId} onValueChange={setDoctorId}>
                      <SelectTrigger className="border-2 border-gray-200 focus:border-green-500 focus:ring-green-200">
                        <SelectValue placeholder="Select a doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((d) => (
                          <SelectItem key={d.id} value={String(d.id)} disabled={!d.available}>
                            <div className="flex flex-col">
                              <span className="font-medium">{d.name}</span>
                              <span className="text-xs text-gray-500">
                                {d.specialization} • {d.experience} yrs • ⭐ {d.rating}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedDoctor && (
                      <div className="flex items-center gap-2 mt-2 p-2 bg-green-50 rounded-lg">
                        <Badge className="bg-green-500">{selectedDoctor.specialization}</Badge>
                        <Badge variant="outline" className="border-green-300 text-green-700">
                          <Activity className="h-3 w-3 mr-1" />
                          {selectedDoctor.patients.toLocaleString()} patients
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>

                {/* Visit Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-gray-700 font-medium">
                      <div className="p-1 bg-blue-100 rounded">
                        <CalendarIcon className="h-4 w-4 text-blue-600" />
                      </div>
                      Visit Date
                    </Label>
                    <Input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      max={new Date().toISOString().split('T')[0]}
                      className="border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-gray-700 font-medium">
                      <div className="p-1 bg-green-100 rounded">
                        <CalendarIcon className="h-4 w-4 text-green-600" />
                      </div>
                      Follow-up Date (Optional)
                    </Label>
                    <Input
                      type="date"
                      value={followUpDate}
                      onChange={(e) => setFollowUpDate(e.target.value)}
                      min={visitDate}
                      className="border-2 border-gray-200 focus:border-green-500 focus:ring-green-200"
                    />
                  </div>
                </div>

                {/* Vital Signs with icons */}
                <div className="space-y-3">
                  <Label className="text-gray-700 font-medium">Vital Signs</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="relative">
                      <Droplets className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-500" />
                      <Input
                        placeholder="BP (e.g., 120/80)"
                        value={bloodPressure}
                        onChange={(e) => setBloodPressure(e.target.value)}
                        className="pl-10 border-2 border-gray-200 focus:border-blue-500"
                      />
                    </div>
                    <div className="relative">
                      <Heart className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500" />
                      <Input
                        placeholder="Heart Rate (bpm)"
                        value={heartRate}
                        onChange={(e) => setHeartRate(e.target.value)}
                        className="pl-10 border-2 border-gray-200 focus:border-green-500"
                      />
                    </div>
                    <div className="relative">
                      <Thermometer className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-500" />
                      <Input
                        placeholder="Temperature (°F)"
                        value={temperature}
                        onChange={(e) => setTemperature(e.target.value)}
                        className="pl-10 border-2 border-gray-200 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Diagnosis with suggestions */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-gray-700 font-medium">
                    <div className="p-1 bg-purple-100 rounded">
                      <ClipboardList className="h-4 w-4 text-purple-600" />
                    </div>
                    Diagnosis
                  </Label>
                  <Input
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    placeholder="Enter diagnosis"
                    list="diagnosis-suggestions"
                    className="border-2 border-gray-200 focus:border-purple-500 focus:ring-purple-200"
                  />
                  <datalist id="diagnosis-suggestions">
                    {diagnosisTypes.map((d, index) => (
                      <option key={index} value={d} />
                    ))}
                  </datalist>
                </div>

                {/* Symptoms */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-gray-700 font-medium">
                    <div className="p-1 bg-orange-100 rounded">
                      <Activity className="h-4 w-4 text-orange-600" />
                    </div>
                    Symptoms
                  </Label>
                  <Textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe patient symptoms..."
                    rows={3}
                    className="border-2 border-gray-200 focus:border-orange-500 focus:ring-orange-200"
                  />
                </div>

                {/* Prescription */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-gray-700 font-medium">
                    <div className="p-1 bg-green-100 rounded">
                      <Pill className="h-4 w-4 text-green-600" />
                    </div>
                    Prescription
                  </Label>
                  <Textarea
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    placeholder="Enter prescribed medications and dosage..."
                    rows={3}
                    className="border-2 border-gray-200 focus:border-green-500 focus:ring-green-200"
                  />
                </div>

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-gray-700 font-medium">
                    <div className="p-1 bg-blue-100 rounded">
                      <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    Additional Notes
                  </Label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter additional notes, observations, or recommendations..."
                    rows={4}
                    className="border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200"
                  />
                </div>

                {/* Medical Resources Alert */}
                <Alert className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-gray-700">
                    Need reference? Check our{" "}
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-blue-600 font-semibold hover:text-green-600"
                      onClick={() => openMedicalResource("https://www.who.int")}
                    >
                      medical resources
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </Button>{" "}
                    for latest guidelines and best practices.
                  </AlertDescription>
                </Alert>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 via-green-500 to-emerald-600 hover:from-blue-700 hover:via-green-600 hover:to-emerald-700 text-white font-semibold py-6 text-lg shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Creating Medical Record...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Save Medical Record
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Quick Reference Links with green/blue gradient */}
          <Card className="border-t-4 border-t-green-500 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
                <div className="p-2 bg-green-500 rounded-lg">
                  <ExternalLink className="h-4 w-4 text-white" />
                </div>
                Medical Reference Websites
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {medicalResources.map((resource, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className={`h-auto py-3 px-2 border-2 hover:border-transparent bg-gradient-to-r ${resource.color} text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                    onClick={() => openMedicalResource(resource.url)}
                  >
                    <div className="flex flex-col items-center text-center">
                      <FileText className="h-4 w-4 mb-1" />
                      <span className="text-xs font-medium">{resource.name}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Footer note */}
          <div className="text-center text-sm text-gray-500">
            <Clock className="inline h-3 w-3 mr-1" />
            Last updated: {new Date().toLocaleDateString('en-IN', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}