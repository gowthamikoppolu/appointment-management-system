import './App.css'

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointmentPage from "./pages/patient/BookAppointmentPage";
import ViewAppointmentsPage from "./pages/patient/ViewAppointmentsPage";
import MedicalRecordsPage from "./pages/patient/MedicalRecordsPage";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorAppointmentsPage from "./pages/doctor/DoctorAppointmentsPage";
import DoctorAvailabilityPage from "./pages/doctor/DoctorAvailabilityPage";
import AddMedicalRecordPage from "./pages/doctor/AddMedicalRecordPage";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import ScheduleAppointmentPage from "./pages/receptionist/ScheduleAppointmentPage";
import RescheduleAppointmentPage from "./pages/receptionist/RescheduleAppointmentPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/book" element={<BookAppointmentPage />} />
          <Route path="/patient/appointments" element={<ViewAppointmentsPage />} />
          <Route path="/patient/records" element={<MedicalRecordsPage />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/doctor/appointments" element={<DoctorAppointmentsPage />} />
          <Route path="/doctor/availability" element={<DoctorAvailabilityPage />} />
          <Route path="/doctor/add-record" element={<AddMedicalRecordPage />} />
          <Route path="/receptionist" element={<ReceptionistDashboard />} />
          <Route path="/receptionist/schedule" element={<ScheduleAppointmentPage />} />
          <Route path="/receptionist/reschedule" element={<RescheduleAppointmentPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
