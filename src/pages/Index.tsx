import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Stethoscope, ArrowRight, Shield, Calendar, FileText,
  Heart, Activity, Users, CheckCircle2, Sparkles,
  Droplets, Leaf, Sun, Moon, Star
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const features = [
  { icon: Calendar, title: "Smart Scheduling", desc: "Book, view, and reschedule appointments in seconds with our intuitive interface.", color: "from-blue-500 to-green-400" },
  { icon: Shield, title: "Secure Access", desc: "Role-based authentication with JWT keeps every record safe and private.", color: "from-green-500 to-emerald-400" },
  { icon: FileText, title: "Digital Records", desc: "Complete medical history at your fingertips — accessible anytime, anywhere.", color: "from-cyan-500 to-blue-400" },
];

const stats = [
  { value: "10k+", label: "Appointments Managed", color: "from-blue-600 to-green-600" },
  { value: "500+", label: "Healthcare Providers", color: "from-green-600 to-emerald-600" },
  { value: "99.9%", label: "Uptime", color: "from-cyan-600 to-blue-600" },
  { value: "24/7", label: "Support", color: "from-emerald-600 to-teal-600" },
];

const roles = [
  { icon: Heart, role: "Patient", desc: "Book appointments, find doctors, and access your medical history.", color: "from-blue-500 to-cyan-400" },
  { icon: Stethoscope, role: "Doctor", desc: "Manage your schedule, toggle availability, and create medical records.", color: "from-green-500 to-emerald-400" },
  { icon: Users, role: "Receptionist", desc: "Oversee all appointments, schedule on behalf of patients, and reschedule.", color: "from-teal-500 to-blue-400" },
];

const testimonials = [
  { name: "Dr. Bhuvanesh", role: "Cardiologist", quote: "This platform has transformed how I manage my patient appointments.", color: "from-blue-500 to-green-500" },
  { name: "Dr. Shilpa", role: "Neurologist", quote: "The scheduling system is intuitive and saves me hours every week.", color: "from-green-500 to-emerald-500" },
  { name: "Dr. Madhurima", role: "Pediatrician", quote: "My patients love how easy it is to book appointments online.", color: "from-cyan-500 to-blue-500" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-1/4 w-96 h-96 bg-gradient-to-r from-green-400/20 to-emerald-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-2 border-blue-500/10 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-2 border-green-500/10 rounded-full"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-200/50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.div 
              className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Stethoscope className="h-5 w-5 text-white" />
            </motion.div>
            <span className="font-extrabold text-xl bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent">
              HealthCare
            </span>
          </Link>
          
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-white-600 hover:text-green-600 hover:bg-blue-50">
                Sign In
              </Button>
            </Link>
            <Link to="/register">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-md shadow-green-500/30"
              >
                Get Started <ArrowRight className="h-3.5 w-3.5 ml-0.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center relative">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-blue-100 to-green-100 text-blue-700 text-sm font-medium mb-8 border border-blue-200">
              <Sparkles className="h-3.5 w-3.5 text-green-600" />
              Modern Healthcare Platform
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-black leading-[1.1] max-w-4xl mx-auto tracking-tight"
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
          >
            <span className="text-gray-800">Healthcare that</span>{" "}
            <span className="bg-gradient-to-r from-blue-600 via-green-500 to-emerald-600 bg-clip-text text-transparent">
              works for everyone
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
          >
            A unified platform for patients, doctors, and receptionists to manage
            appointments, records, and availability — all in one place.
          </motion.p>

          <motion.div
            className="mt-10 flex items-center justify-center gap-4"
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
          >
            <Link to="/register">
              <Button 
                size="xl" 
                className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all transform hover:scale-105"
              >
                Start for Free <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                variant="outline" 
                size="xl"
                className="border-2 border-green-200 text-white-700 hover:bg-green-50 hover:border-green-300 transition-all"
              >
                Sign In
              </Button>
            </Link>
          </motion.div>

        

          {/* Floating elements */}
          <motion.div
            className="absolute -top-10 -right-10 text-blue-500/20"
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
            className="absolute -bottom-10 -left-10 text-green-500/20"
            animate={{
              y: [0, 20, 0],
              rotate: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Activity className="h-24 w-24" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-blue-200/50 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="text-center group cursor-pointer"
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
              >
                <p className={`text-3xl md:text-4xl font-black bg-gradient-to-r ${s.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform`}>
                  {s.value}
                </p>
                <p className="text-sm text-gray-600 mt-1">{s.label}</p>
                <div className="w-12 h-1 mx-auto mt-2 bg-gradient-to-r from-blue-400 to-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent uppercase tracking-wider">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-3 tracking-tight">
              Everything you need
            </h2>
            <p className="text-gray-600 mt-3 max-w-lg mx-auto">
              Powerful tools designed for modern healthcare workflows
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="group relative p-8 rounded-2xl bg-white border-2 border-blue-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300"
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 1}
              >
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-green-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-24 px-6 bg-gradient-to-b from-blue-50 to-green-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent uppercase tracking-wider">
              For Everyone
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-3 tracking-tight">
              Built for every role
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((r, i) => (
              <motion.div
                key={r.role}
                className="relative p-8 rounded-2xl bg-white border-2 border-green-100 overflow-hidden group hover:shadow-xl transition-all duration-300 hover:border-blue-200"
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 1}
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${r.color}`} />
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <r.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{r.role}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{r.desc}</p>
                <Link 
                  to="/register" 
                  className="inline-flex items-center text-sm font-semibold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent hover:gap-2 gap-1 transition-all group-hover:underline"
                >
                  Get started <ArrowRight className="h-3.5 w-3.5 text-green-600" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-3 tracking-tight">
              Trusted by healthcare professionals
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="p-6 rounded-2xl bg-white border border-blue-100 shadow-lg hover:shadow-xl transition-all group"
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 1}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg`}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{t.quote}"</p>
                <div className="flex gap-1 mt-3">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center p-12 md:p-16 rounded-3xl bg-gradient-to-br from-blue-600 via-blue-500 to-green-500 relative overflow-hidden"
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp} custom={0}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <div className="relative">
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block"
            >
              <Heart className="h-16 w-16 text-white/30 mx-auto mb-4" />
            </motion.div>
            
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-white/80 mt-4 text-lg max-w-lg mx-auto">
              Join thousands of healthcare professionals already using our platform.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Link to="/register">
                <Button 
                  size="xl" 
                  className="bg-white text-white-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 font-semibold px-8"
                >
                  Create Free Account
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center justify-center gap-6 mt-8 text-white/60 text-sm">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> No credit card
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Free forever
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Cancel anytime
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-200/50 py-8 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.div 
              className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center shadow-md"
              whileHover={{ rotate: 5, scale: 1.05 }}
            >
              <Stethoscope className="h-5 w-5 text-white" />
            </motion.div>
            <span className="font-bold text-lg bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent">
              HealthCare
            </span>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
            <Link to="/privacy" className="text-gray-600 hover:text-green-600 transition-colors">Privacy</Link>
            <Link to="/terms" className="text-gray-600 hover:text-emerald-600 transition-colors">Terms</Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</Link>
          </div>
          
          <p className="text-sm text-gray-500">
            © 2026 HealthCare. All rights reserved.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto mt-4 pt-4 border-t border-blue-100/50 text-center text-xs text-gray-400">
          <p>Made with <Heart className="h-3 w-3 inline text-green-500" /> for better healthcare</p>
        </div>
      </footer>

      {/* Floating back to top button */}
      <motion.button
        className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg shadow-blue-500/30 z-50 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowRight className="h-5 w-5 rotate-[-90deg]" />
      </motion.button>
    </div>
  );
}