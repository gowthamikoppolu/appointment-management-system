export interface Doctor {
  id: number;
  username: string;
  email: string;
  specialty: string;
  available: boolean;
}

export interface Appointment {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  specialty: string;
  appointmentTime: string;
  status: "SCHEDULED" | "COMPLETED" | "CANCELLED" | "RESCHEDULED";
}

export interface MedicalRecord {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  notes: string;
  date: string;
}

export const mockDoctors: Doctor[] = [
  { id: 10, username: "Dr. Sarah Chen", email: "sarah@hosp.com", specialty: "Cardiology", available: true },
  { id: 11, username: "Dr. James Wilson", email: "james@hosp.com", specialty: "Neurology", available: true },
  { id: 12, username: "Dr. Maria Garcia", email: "maria@hosp.com", specialty: "Pediatrics", available: false },
  { id: 13, username: "Dr. Ahmed Khan", email: "ahmed@hosp.com", specialty: "Orthopedics", available: true },
  { id: 14, username: "Dr. Lisa Park", email: "lisa@hosp.com", specialty: "Dermatology", available: true },
];

export const mockAppointments: Appointment[] = [
  { id: 1, patientId: 1, patientName: "John Doe", doctorId: 10, doctorName: "Dr. Sarah Chen", specialty: "Cardiology", appointmentTime: "2026-03-15 09:00:00", status: "SCHEDULED" },
  { id: 2, patientId: 1, patientName: "John Doe", doctorId: 11, doctorName: "Dr. James Wilson", specialty: "Neurology", appointmentTime: "2026-03-14 14:30:00", status: "COMPLETED" },
  { id: 3, patientId: 2, patientName: "Jane Smith", doctorId: 10, doctorName: "Dr. Sarah Chen", specialty: "Cardiology", appointmentTime: "2026-03-16 10:00:00", status: "SCHEDULED" },
  { id: 4, patientId: 3, patientName: "Bob Johnson", doctorId: 13, doctorName: "Dr. Ahmed Khan", specialty: "Orthopedics", appointmentTime: "2026-03-17 11:00:00", status: "SCHEDULED" },
];

export const mockMedicalRecords: MedicalRecord[] = [
  { id: 1, patientId: 1, patientName: "John Doe", doctorId: 10, doctorName: "Dr. Sarah Chen", notes: "Annual checkup. Blood pressure normal. Recommended regular exercise.", date: "2026-03-10" },
  { id: 2, patientId: 1, patientName: "John Doe", doctorId: 11, doctorName: "Dr. James Wilson", notes: "Neurological assessment complete. No abnormalities found.", date: "2026-03-08" },
  { id: 3, patientId: 2, patientName: "Jane Smith", doctorId: 10, doctorName: "Dr. Sarah Chen", notes: "Follow-up visit. ECG results normal.", date: "2026-03-05" },
];
