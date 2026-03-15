import { ReactNode } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { AuthService, UserRole } from "@/services/AuthService";
import { Button } from "@/components/ui/button";
import {
  LogOut, Calendar, User, Stethoscope, ClipboardList,
  LayoutDashboard, ToggleLeft, FileText, CalendarPlus, CalendarClock,
} from "lucide-react";

interface NavItem { label: string; path: string; icon: ReactNode; }

const navByRole: Record<UserRole, NavItem[]> = {
  PATIENT: [
    { label: "Dashboard", path: "/patient", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Book Appointment", path: "/patient/book", icon: <CalendarPlus className="h-4 w-4" /> },
    { label: "My Appointments", path: "/patient/appointments", icon: <Calendar className="h-4 w-4" /> },
    { label: "Medical Records", path: "/patient/records", icon: <FileText className="h-4 w-4" /> },
  ],
  DOCTOR: [
    { label: "Dashboard", path: "/doctor", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Appointments", path: "/doctor/appointments", icon: <Calendar className="h-4 w-4" /> },
    { label: "Availability", path: "/doctor/availability", icon: <ToggleLeft className="h-4 w-4" /> },
    { label: "Add Record", path: "/doctor/add-record", icon: <ClipboardList className="h-4 w-4" /> },
  ],
  RECEPTIONIST: [
    { label: "Dashboard", path: "/receptionist", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Schedule", path: "/receptionist/schedule", icon: <CalendarPlus className="h-4 w-4" /> },
    { label: "Reschedule", path: "/receptionist/reschedule", icon: <CalendarClock className="h-4 w-4" /> },
  ],
};

const roleColors: Record<UserRole, string> = {
  PATIENT: "from-blue-500 to-cyan-400",
  DOCTOR: "from-violet-500 to-purple-400",
  RECEPTIONIST: "from-amber-500 to-orange-400",
};

const roleIcons: Record<UserRole, ReactNode> = {
  PATIENT: <User className="h-4 w-4" />,
  DOCTOR: <Stethoscope className="h-4 w-4" />,
  RECEPTIONIST: <ClipboardList className="h-4 w-4" />,
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = AuthService.getCurrentUser();

  if (!user) { navigate("/login"); return null; }

  const navItems = navByRole[user.role];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-5 border-b border-border">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl gradient-bg flex items-center justify-center shadow-md shadow-primary/20">
              <Stethoscope className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-lg text-foreground tracking-tight">HealthCare</span>
          </Link>
        </div>

        <div className="p-4">
          <div className={`flex items-center gap-3 px-3.5 py-3 rounded-xl bg-gradient-to-r ${roleColors[user.role]} text-primary-foreground`}>
            <div className="h-9 w-9 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
              {roleIcons[user.role]}
            </div>
            <div>
              <p className="text-sm font-semibold">{user.username}</p>
              <p className="text-xs opacity-80">{user.role.charAt(0) + user.role.slice(1).toLowerCase()}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 pb-3 space-y-0.5">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  active
                    ? "gradient-bg text-primary-foreground shadow-md shadow-primary/20"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground rounded-xl"
            onClick={() => { AuthService.logout(); navigate("/login"); }}
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
