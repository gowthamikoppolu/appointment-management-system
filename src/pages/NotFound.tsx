import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Stethoscope, 
  Home, 
  AlertCircle, 
  Heart, 
  Activity,
  ArrowLeft,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50 p-4 relative overflow-hidden">
      {/* Animated background decorations */}
      <motion.div 
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-green-400/20 to-emerald-600/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Floating medical icons */}
      <motion.div
        className="absolute top-20 left-20 text-blue-500/20"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Heart className="h-32 w-32" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 right-20 text-green-500/20"
        animate={{
          y: [0, 30, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Activity className="h-32 w-32" />
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500/10"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Stethoscope className="h-64 w-64" />
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="relative z-10 max-w-2xl w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="text-center space-y-8">
          {/* 404 Number with Gradient */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative"
          >
            <h1 className="text-9xl font-extrabold bg-gradient-to-r from-blue-600 via-green-500 to-emerald-600 bg-clip-text text-transparent">
              404
            </h1>
            <motion.div
              className="absolute -top-10 -right-10"
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <AlertCircle className="h-16 w-16 text-blue-500/30" />
            </motion.div>
            <motion.div
              className="absolute -bottom-10 -left-10"
              animate={{
                rotate: [0, -10, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              <Search className="h-16 w-16 text-green-500/30" />
            </motion.div>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold text-gray-800">Page Not Found</h2>
            <div className="flex items-center justify-center gap-2">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></div>
              <div className="h-1 w-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-md mx-auto">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
          </motion.div>

          {/* Path Information */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-blue-200 inline-block mx-auto"
          >
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <span className="font-semibold text-blue-600">Attempted path:</span>
              <code className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg text-gray-700 font-mono border border-blue-100">
                {location.pathname}
              </code>
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <Link to="/">
              <Button 
                className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-blue-500/25 transition-all transform hover:scale-105"
              >
                <Home className="mr-2 h-5 w-5" />
                Return to Home
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              className="border-2 border-green-200 text-green-700 hover:bg-green-50 px-8 py-6 text-lg rounded-xl transition-all transform hover:scale-105"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Go Back
            </Button>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12"
          >
            <p className="text-sm text-gray-500 mb-3">Popular Destinations</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                { name: "Patient Dashboard", path: "/patient", color: "blue" },
                { name: "Doctor Dashboard", path: "/doctor", color: "green" },
                { name: "Receptionist", path: "/receptionist", color: "emerald" },
                { name: "Login", path: "/login", color: "purple" }
              ].map((link) => (
                <Link key={link.path} to={link.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg bg-${link.color}-50 border border-${link.color}-200 text-${link.color}-700 hover:bg-${link.color}-100 transition-all cursor-pointer`}
                  >
                    {link.name}
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 text-xs text-gray-400"
          >
            <p>© 2026 HealthCare System. All rights reserved.</p>
            <p className="mt-1">If you believe this is an error, please contact support.</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative pulse rings */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-blue-500/30 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-green-500/30 rounded-full"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </div>
  );
};

export default NotFound;