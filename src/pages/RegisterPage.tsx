import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthService, UserRole } from "@/services/AuthService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Stethoscope, 
  AlertCircle, 
  ArrowLeft, 
  Heart, 
  Activity,
  Shield,
  UserPlus,
  Mail,
  Lock,
  User,
  GraduationCap,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    username: "", 
    password: "", 
    email: "", 
    role: "" as UserRole | "", 
    specialty: "" 
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.role) { 
      setError("Please select a role"); 
      return; 
    }
    setError("");
    setLoading(true);
    try {
      const user = await AuthService.register({
        username: form.username, 
        password: form.password, 
        email: form.email,
        role: form.role as UserRole, 
        specialty: form.specialty || undefined,
      });
      const routes: Record<string, string> = { 
        PATIENT: "/patient", 
        DOCTOR: "/doctor", 
        RECEPTIONIST: "/receptionist" 
      };
      navigate(routes[user.role] || "/");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50 p-4 relative overflow-hidden">
      {/* Animated background decorations */}
      <motion.div 
        className="absolute top-0 -left-20 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-0 -right-20 w-96 h-96 bg-gradient-to-r from-green-400/20 to-emerald-600/20 rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Floating medical icons */}
      <motion.div
        className="absolute top-20 right-20 text-blue-500/20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Heart className="h-24 w-24" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 left-20 text-green-500/20"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Activity className="h-24 w-24" />
      </motion.div>

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 mb-6 transition-all group bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> 
          Back to home
        </Link>

        <Card className="shadow-2xl border-t-4 border-t-green-500 border-x-2 border-x-blue-200 backdrop-blur-sm bg-white/95">
          <CardHeader className="text-center space-y-4 pb-2">
            <motion.div 
              className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-green-600 via-green-500 to-blue-500 flex items-center justify-center shadow-lg shadow-green-500/30 relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              <UserPlus className="h-10 w-10 text-white relative z-10" />
            </motion.div>
            <div>
              <CardTitle className="text-3xl font-extrabold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
                Create Account
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">
                Get started with HealthCare today
              </CardDescription>
            </div>
            
            {/* Role badges */}
            <div className="flex justify-center gap-2 mt-2">
              <Badge className="bg-green-100 text-green-700 border-blue-200">
                Patient
              </Badge>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                Doctor
              </Badge>
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                Receptionist
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Message */}
              {error && (
                <motion.div 
                  className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </motion.div>
              )}

              {/* Role Selection */}
              <div className="space-y-2">
                <Label className="text-gray-700 font-medium flex items-center gap-2">
                  <div className="p-0.5 bg-white-100 rounded">
                    <User className="h-3.5 w-3.5 text-purple-600" />
                  </div>
                  I am a
                </Label>
                <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as UserRole })}>
                  <SelectTrigger className="rounded-xl h-12 border-2 border-gray-200 focus:border-white-500 focus:ring-2 focus:ring-white-200 transition-all">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PATIENT">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-white-100 flex items-center justify-center">
                          <span className="text-blue-600 text-sm">🩺</span>
                        </div>
                        <span>Patient</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="DOCTOR">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                          <span className="text-green-600 text-sm">👨‍⚕️</span>
                        </div>
                        <span>Doctor</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="RECEPTIONIST">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center">
                          <span className="text-emerald-600 text-sm">📋</span>
                        </div>
                        <span>Receptionist</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Username Field */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700 font-medium flex items-center gap-2">
                  <div className="p-0.5 bg-blue-100 rounded">
                    <User className="h-3.5 w-3.5 text-green-600" />
                  </div>
                  Username
                </Label>
                <div className="relative">
                  <Input 
                    id="username"
                    className="rounded-xl h-12 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all pl-4" 
                    value={form.username} 
                    onChange={(e) => setForm({ ...form, username: e.target.value })} 
                    placeholder="Choose a username" 
                    required 
                  />
                  {form.username && (
                    <motion.div 
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-medium flex items-center gap-2">
                  <div className="p-0.5 bg-green-100 rounded">
                    <Mail className="h-3.5 w-3.5 text-green-600" />
                  </div>
                  Email
                </Label>
                <div className="relative">
                  <Input 
                    id="email"
                    className="rounded-xl h-12 border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all" 
                    type="email" 
                    value={form.email} 
                    onChange={(e) => setForm({ ...form, email: e.target.value })} 
                    placeholder="you@example.com" 
                    required 
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-medium flex items-center gap-2">
                  <div className="p-0.5 bg-emerald-100 rounded">
                    <Lock className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  Password
                </Label>
                <Input 
                  id="password"
                  className="rounded-xl h-12 border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all" 
                  type="password" 
                  value={form.password} 
                  onChange={(e) => setForm({ ...form, password: e.target.value })} 
                  placeholder="Create a password" 
                  required 
                />
                <p className="text-xs text-gray-400 mt-1">
                  Use at least 8 characters with letters and numbers
                </p>
              </div>

              {/* Doctor Specialty Field */}
              {form.role === "DOCTOR" && (
                <motion.div 
                  className="space-y-2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Label htmlFor="specialty" className="text-gray-700 font-medium flex items-center gap-2">
                    <div className="p-0.5 bg-purple-100 rounded">
                      <GraduationCap className="h-3.5 w-3.5 text-purple-600" />
                    </div>
                    Specialty
                  </Label>
                  <Input 
                    id="specialty"
                    className="rounded-xl h-12 border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" 
                    value={form.specialty} 
                    onChange={(e) => setForm({ ...form, specialty: e.target.value })} 
                    placeholder="e.g., Cardiology, Neurology" 
                    required 
                  />
                </motion.div>
              )}

              
              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold h-12 rounded-xl shadow-lg shadow-blue-500/25 transition-all transform hover:scale-[1.02]" 
                size="lg" 
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Account...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <UserPlus className="h-5 w-5" />
                    Create Account
                  </span>
                )}
              </Button>

              {/* Sign In Link */}
              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <Link 
                  to="/login" 
                  className="text-green-600 font-semibold hover:text-blue-600 hover:underline transition-colors inline-flex items-center gap-1"
                >
                  Sign In
                </Link>
              </p>

              {/* Security Note */}
              <div className="flex items-center justify-center gap-1 text-xs text-gray-400 mt-4">
                <Shield className="h-3 w-3" />
                <span>Your information is secure and encrypted</span>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 HealthCare System. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}