import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { 
  CalendarIcon, 
  Clock, 
  Plus, 
  Calendar, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  Sun,
  Moon,
  Star,
  Bell
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Types for schedule and exceptions
type DaySchedule = {
  day: string;
  isAvailable: boolean;
  startTime: string;
  endTime: string;
};

type Exception = {
  id: string;
  date: string;
  reason: string;
  isAvailable: boolean;
};

export default function DoctorAvailabilityPage() {
  const [available, setAvailable] = useState(true);
  const [weeklySchedule, setWeeklySchedule] = useState<DaySchedule[]>([
    { day: "Monday", isAvailable: true, startTime: "09:00", endTime: "17:00" },
    { day: "Tuesday", isAvailable: true, startTime: "09:00", endTime: "17:00" },
    { day: "Wednesday", isAvailable: true, startTime: "09:00", endTime: "12:00" },
    { day: "Thursday", isAvailable: true, startTime: "10:00", endTime: "18:00" },
    { day: "Friday", isAvailable: true, startTime: "09:00", endTime: "14:00" },
    { day: "Saturday", isAvailable: false, startTime: "00:00", endTime: "00:00" },
    { day: "Sunday", isAvailable: false, startTime: "00:00", endTime: "00:00" },
  ]);

  const [exceptions, setExceptions] = useState<Exception[]>([
    {
      id: "1",
      date: "2024-12-25",
      reason: "Christmas Day",
      isAvailable: false,
    },
    {
      id: "2",
      date: "2024-12-26",
      reason: "Boxing Day - Limited hours",
      isAvailable: true,
    },
  ]);

  const handleToggle = (checked: boolean) => {
    setAvailable(checked);
    toast.success(
      <div className="flex items-center gap-2">
        <div className={`p-1 rounded-full ${checked ? 'bg-green-500' : 'bg-blue-500'}`}>
          {checked ? <CheckCircle2 className="h-4 w-4 text-white" /> : <Bell className="h-4 w-4 text-white" />}
        </div>
        <div>
          <p className="font-semibold">{checked ? "Now Accepting Appointments" : "Not Accepting Appointments"}</p>
          <p className="text-xs text-gray-500">{checked 
            ? "Patients can now book appointments with you" 
            : "Your calendar is paused for new bookings"}</p>
        </div>
      </div>,
      { duration: 3000 }
    );
  };

  const handleScheduleChange = (index: number, field: keyof DaySchedule, value: string | boolean) => {
    const updated = [...weeklySchedule];
    updated[index] = { ...updated[index], [field]: value };
    setWeeklySchedule(updated);
    toast.success(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-green-500 rounded-full">
          <CheckCircle2 className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">Schedule Updated</p>
          <p className="text-xs text-gray-500">{updated[index].day} schedule has been updated</p>
        </div>
      </div>
    );
  };

  const addException = () => {
    toast.info(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-blue-500 rounded-full">
          <Calendar className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">Add Exception</p>
          <p className="text-xs text-gray-500">This would open a form to add a date exception</p>
        </div>
      </div>
    );
  };

  const removeException = (id: string) => {
    setExceptions(exceptions.filter(ex => ex.id !== id));
    toast.success(
      <div className="flex items-center gap-2">
        <div className="p-1 bg-green-500 rounded-full">
          <CheckCircle2 className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-semibold">Exception Removed</p>
          <p className="text-xs text-gray-500">Schedule exception has been deleted</p>
        </div>
      </div>
    );
  };

  const formatTime = (time: string) => {
    if (time === "00:00") return "Closed";
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], { 
      hour: 'numeric', 
      minute: '2-digit' 
    });
  };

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
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">Doctor Availability</h1>
                  <p className="text-blue-100 text-lg">Manage your schedule and control when patients can book appointments</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <Badge className="bg-white text-blue-600 px-4 py-2 text-sm shadow-md">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Left Column - Main Status & Exceptions */}
            <div className="space-y-6">
              {/* Main Status Card */}
              <Card className="border-t-4 border-t-blue-500 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    Current Status
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Toggle your overall availability for new appointments
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200">
                    <div className="space-y-1">
                      <Label htmlFor="availability-toggle" className="text-base font-medium text-gray-800">
                        Accept Appointments
                      </Label>
                      <p className="text-sm">
                        {available ? (
                          <span className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-green-600 font-medium">You are currently accepting appointments</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                            <span className="text-amber-600 font-medium">You are not accepting appointments</span>
                          </span>
                        )}
                      </p>
                    </div>
                    <Switch
                      id="availability-toggle"
                      checked={available}
                      onCheckedChange={handleToggle}
                      className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-blue-500"
                    />
                  </div>

                  {/* Quick Stats */}
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="rounded-xl border-2 border-blue-200 p-4 bg-gradient-to-br from-blue-50 to-white">
                      <p className="text-xs text-blue-600 font-medium mb-1">Available days</p>
                      <p className="text-2xl font-bold text-blue-700">
                        {weeklySchedule.filter(d => d.isAvailable).length}/7
                      </p>
                      <div className="flex gap-1 mt-2">
                        {weeklySchedule.map((day, idx) => (
                          <div 
                            key={idx}
                            className={`h-1.5 w-4 rounded-full ${
                              day.isAvailable ? 'bg-green-500' : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl border-2 border-green-200 p-4 bg-gradient-to-br from-green-50 to-white">
                      <p className="text-xs text-green-600 font-medium mb-1">Exceptions</p>
                      <p className="text-2xl font-bold text-green-700">{exceptions.length}</p>
                      <p className="text-xs text-gray-500 mt-2">Special dates</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Exceptions Card */}
              <Card className="border-t-4 border-t-green-500 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <div className="p-2 bg-green-500 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-white" />
                    </div>
                    Schedule Exceptions
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    One-time changes to your regular schedule
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {exceptions.length === 0 ? (
                      <div className="text-center py-8 bg-gray-50 rounded-xl">
                        <Star className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No exceptions scheduled</p>
                      </div>
                    ) : (
                      exceptions.map((exception) => (
                        <div
                          key={exception.id}
                          className="flex items-center justify-between p-4 rounded-xl border-2 hover:shadow-md transition-all"
                          style={{
                            borderColor: exception.isAvailable ? '#22c55e' : '#ef4444',
                            backgroundColor: exception.isAvailable ? '#f0fdf4' : '#fef2f2'
                          }}
                        >
                          <div>
                            <p className="font-semibold text-gray-800">
                              {new Date(exception.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </p>
                            <p className="text-sm text-gray-600">{exception.reason}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge className={exception.isAvailable 
                              ? 'bg-green-500 text-white' 
                              : 'bg-red-500 text-white'
                            }>
                              {exception.isAvailable ? 'Available' : 'Unavailable'}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeException(exception.id)}
                              className="hover:bg-red-100 hover:text-red-600 rounded-full h-8 w-8 p-0"
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                    <Button
                      variant="outline"
                      className="w-full mt-2 border-2 border-dashed border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-all py-6"
                      onClick={addException}
                    >
                      <Plus className="h-4 w-4 mr-2 text-white-500" />
                      <span className="text-black-600 font-medium">Add Exception</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Weekly Schedule */}
            <Card className="border-t-4 border-t-emerald-500 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <div className="p-2 bg-emerald-500 rounded-lg">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  Weekly Schedule
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Set your recurring weekly availability
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {weeklySchedule.map((day, index) => (
                    <div
                      key={day.day}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all hover:shadow-md ${
                        day.isAvailable ? 'border-green-200 bg-gradient-to-r from-green-50 to-white' : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          {day.day === "Saturday" || day.day === "Sunday" ? (
                            <Moon className={`h-4 w-4 ${day.isAvailable ? 'text-blue-500' : 'text-gray-400'}`} />
                          ) : (
                            <Sun className={`h-4 w-4 ${day.isAvailable ? 'text-amber-500' : 'text-gray-400'}`} />
                          )}
                          <span className="font-medium min-w-[80px] text-gray-700">{day.day}</span>
                        </div>
                        <Switch
                          checked={day.isAvailable}
                          onCheckedChange={(checked) => 
                            handleScheduleChange(index, 'isAvailable', checked)
                          }
                          className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-400"
                        />
                      </div>
                      {day.isAvailable ? (
                        <div className="flex items-center gap-2">
                          <select
                            value={day.startTime}
                            onChange={(e) => handleScheduleChange(index, 'startTime', e.target.value)}
                            className="text-sm bg-white border-2 border-blue-200 rounded-lg px-3 py-1.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                          >
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="12:00">12:00 PM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                          </select>
                          <span className="text-gray-400">→</span>
                          <select
                            value={day.endTime}
                            onChange={(e) => handleScheduleChange(index, 'endTime', e.target.value)}
                            className="text-sm bg-white border-2 border-green-200 rounded-lg px-3 py-1.5 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                          >
                            <option value="12:00">12:00 PM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                            <option value="17:00">5:00 PM</option>
                            <option value="18:00">6:00 PM</option>
                          </select>
                        </div>
                      ) : (
                        <Badge variant="outline" className="border-gray-300 text-gray-500 bg-gray-100">
                          Unavailable
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>

                {/* Schedule Summary */}
                <div className="mt-6 p-5 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-200">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <div className="p-1 bg-blue-500 rounded">
                      <Calendar className="h-4 w-4 text-white" />
                    </div>
                    Schedule Summary
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-lg border border-blue-100">
                      <p className="text-xs text-blue-600 mb-1">Available Days</p>
                      <p className="text-xl font-bold text-blue-700">
                        {weeklySchedule.filter(d => d.isAvailable).length} days/week
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-green-100">
                      <p className="text-xs text-green-600 mb-1">Weekly Hours</p>
                      <p className="text-xl font-bold text-green-700">
                        {weeklySchedule
                          .filter(d => d.isAvailable)
                          .reduce((acc, day) => {
                            const start = parseInt(day.startTime.split(':')[0]);
                            const end = parseInt(day.endTime.split(':')[0]);
                            return acc + (end - start);
                          }, 0)} hrs
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    Next available: {
                      weeklySchedule.find(d => d.isAvailable)?.day || "No availability"
                    }
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer Note */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl opacity-10 blur"></div>
            <p className="relative text-sm text-gray-600 text-center py-4 px-6 bg-white bg-opacity-80 rounded-xl border border-blue-200">
              <Bell className="inline h-4 w-4 mr-2 text-blue-500" />
              Changes to your schedule are saved automatically and will reflect in patient booking availability
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}