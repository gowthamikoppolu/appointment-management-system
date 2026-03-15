import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthService } from "@/services/AuthService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Stethoscope, 
  AlertCircle, 
  ArrowLeft, 
  Heart, 
  Activity,
  Shield,
  UserPlus
} from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await AuthService.login({ username, password });
      const routes: Record<string, string> = { 
        PATIENT: "/patient", 
        DOCTOR: "/doctor", 
        RECEPTIONIST: "/receptionist" 
      };
      navigate(routes[user.role] || "/");
    } catch (err: any) {
      setError(err.message || "Login failed");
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

        <Card className="shadow-2xl border-t-4 border-t-blue-500 border-x-2 border-x-green-200 backdrop-blur-sm bg-white/95">
          <CardHeader className="text-center space-y-4 pb-2">
            <motion.div 
              className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-green-500 flex items-center justify-center shadow-lg shadow-blue-500/30 relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              <Stethoscope className="h-10 w-10 text-white relative z-10" />
            </motion.div>
            <div>
              <CardTitle className="text-3xl font-extrabold bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent">
                Welcome Back
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">
                Sign in to your HealthCare account
              </CardDescription>
            </div>
            
            {/* Role badges */}
            <div className="flex justify-center gap-2 mt-2">
              <Badge className="bg-blue-100 text-blue-700 border-blue-200">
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

              {/* Username Field */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700 font-medium flex items-center gap-2">
                  <div className="p-0.5 bg-blue-100 rounded">
                    <Shield className="h-3.5 w-3.5 text-blue-600" />
                  </div>
                  Username
                </Label>
                <div className="relative">
                  <Input 
                    id="username" 
                    className="rounded-xl h-12 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all pl-4" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    placeholder="Enter your username" 
                    required 
                  />
                  {username && (
                    <motion.div 
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-medium flex items-center gap-2">
                  <div className="p-0.5 bg-green-100 rounded">
                    <Shield className="h-3.5 w-3.5 text-green-600" />
                  </div>
                  Password
                </Label>
                <Input 
                  id="password" 
                  className="rounded-xl h-12 border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all" 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="Enter your password" 
                  required 
                />
              </div>

              {/* Forgot Password Link */}
              <div className="text-right">
                <Link 
                  to="/forgot-password" 
                  className="text-sm text-blue-600 hover:text-green-600 hover:underline transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold h-12 rounded-xl shadow-lg shadow-green-500/25 transition-all transform hover:scale-[1.02]" 
                size="lg" 
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>

              {/* Register Link */}
              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link 
                  to="/register" 
                  className="text-blue-600 font-semibold hover:text-green-600 hover:underline transition-colors inline-flex items-center gap-1"
                >
                  <UserPlus className="h-3 w-3" />
                  Register
                </Link>
              </p>

              {/* Security Note */}
              <div className="flex items-center justify-center gap-1 text-xs text-gray-400 mt-2">
                <Shield className="h-3 w-3" />
              <span>Secured by HealthCare System</span>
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