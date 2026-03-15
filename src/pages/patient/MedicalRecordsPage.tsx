import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockMedicalRecords } from "@/services/MockData";
import { FileText } from "lucide-react";

export default function MedicalRecordsPage() {
  const records = mockMedicalRecords.filter((r) => r.patientId === 1);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Medical Records</h1>
          <p className="text-muted-foreground mt-1">Your complete medical history</p>
        </div>
        <div className="space-y-4">
          {records.map((rec) => (
            <Card key={rec.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-foreground">{rec.doctorName}</p>
                      <p className="text-sm text-muted-foreground">{rec.date}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{rec.notes}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {records.length === 0 && <p className="text-muted-foreground text-sm">No medical records found.</p>}
        </div>
      </div>
    </DashboardLayout>
  );
}
