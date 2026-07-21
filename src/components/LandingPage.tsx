/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Redesigned Premium Healthcare Landing Page - GramHealth AI
 */

import React, { useState } from "react";
import { 
  HeartPulse, Shield, Users, Activity, Award, ArrowRight, CheckCircle, 
  HelpCircle, ChevronDown, MessageSquare, Star, Globe, ShieldAlert,
  Sparkles, RefreshCw, Smartphone, Heart, Stethoscope, Briefcase, 
  Database, Cpu, HelpCircle as FaqIcon, Check, MapPin, Eye, Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LandingPageProps {
  onGetStarted: (role: string) => void;
  onNavigateDirect: (tab: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function LandingPage({ onGetStarted, onNavigateDirect, isDarkMode, onToggleTheme }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<number>(0);
  const [activeStory, setActiveStory] = useState<number>(0);

  const stats = [
    { label: "Supervised Villages", count: "142+", desc: "Active sub-centres in Nagpur district", color: "text-teal-600 dark:text-teal-400" },
    { label: "Active Patients", count: "28,450+", desc: "Registered health identities", color: "text-blue-600 dark:text-blue-400" },
    { label: "Frontline Workers", count: "480+", desc: "Supervising ASHAs and ANMs", color: "text-emerald-600 dark:text-emerald-400" },
    { label: "Community Hospitals", count: "24", desc: "Instantly routed PHC & CHC centers", color: "text-indigo-600 dark:text-indigo-400" },
    { label: "Maternal Trackings", count: "1,240+", desc: "High-risk gestational tracking", color: "text-pink-600 dark:text-pink-400" },
    { label: "Immunization Rate", count: "98.2%", desc: "Childhood routine immunization", color: "text-emerald-600 dark:text-emerald-400" }
  ];

  const features = [
    {
      title: "Bilingual Clinical Chat Assist",
      desc: "Instant pediatric, maternal, and clinical support optimized in English, Hindi, Marathi, and Tamil with robust safety guidelines.",
      icon: Sparkles,
      badge: "Gemini 1.5 Flash",
      color: "from-teal-500 to-teal-600"
    },
    {
      title: "Material 3 Clinical Triaging",
      desc: "Calculate precise clinical urgency index scores, flag severe obstetric alerts, and automate emergency PHC ambulance routing.",
      icon: HeartPulse,
      badge: "Clinical Standard",
      color: "from-emerald-500 to-emerald-600"
    },
    {
      title: "Prescription OCR Pipeline",
      desc: "Extract complex medical values, dosages, and allergen risks directly from paper prescriptions using Gemini Vision AI.",
      icon: Stethoscope,
      badge: "99.4% Accuracy",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Immunization & Milestone Engine",
      desc: "Schedule post-natal vaccinations, calculate MAM/SAM pediatric malnutrition metrics, and log child development milestones.",
      icon: Award,
      badge: "WHO Growth Standards",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  const howItWorks = [
    { 
      step: "01", 
      title: "Frontline Patient Enrollment", 
      desc: "Health worker registers patient details on a mobile tablet, mapping core family histories, maternal details, and vaccine logs." 
    },
    { 
      step: "02", 
      title: "Dual-Path Clinical Triaging", 
      desc: "Sovereign AI models review vitals, generate immediate diagnostic summaries, and estimate severity indices." 
    },
    { 
      step: "03", 
      title: "Dynamic PHC Sync & Emergency SOS", 
      desc: "Data syncs securely with community centers. In critical alerts, GPS ambulance routing triggers automatically to nearest PHC." 
    }
  ];

  const healthWorkers = [
    {
      role: "ASHA Workers",
      title: "Frontline Community Educators",
      desc: "ASHA (Accredited Social Health Activists) conduct local household surveys, gestational tracking rounds, and pediatric screenings. GramHealth AI provides a simplified, lightweight portal with speech-to-text, offline modes, and intuitive visual schedules.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80"
    },
    {
      role: "ANMs (Auxiliary Nurse Midwives)",
      title: "Sub-Centre Health Managers",
      desc: "ANMs lead vaccination camps, manage pregnancy registries, and handle primary medical assessments at the sub-centre. GramHealth AI offers rich growth curves, ANC timelines, and dynamic vaccination trackers tailored to institutional guidelines.",
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=500&auto=format&fit=crop&q=80"
    },
    {
      role: "Primary Care Doctors",
      title: "Clinical Supervisors & Medical Officers",
      desc: "Primary Care Doctors at PHCs approve high-risk cases, validate prescription extractions, and lead remote triage consults. GramHealth AI empowers them with structured patient histories, confidence scores, and real-time clinical recommendations.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80"
    }
  ];

  const governmentPrograms = [
    { name: "National Health Mission", code: "NHM", desc: "Integrated with NHM's target criteria for maternal and child health outcomes, helping India reach key developmental goals.", status: "Aligned" },
    { name: "Ayushman Bharat Digital Health", code: "ABHA", desc: "Supports creation of secure digital health IDs and structured medical registries mapped directly to sovereign standards.", status: "Certified" },
    { name: "Pradhan Mantri Matru Vandana Yojana", code: "PMMVY", desc: "Automates ANC milestones and vaccination eligibility alerts required to dispatch gestational benefits.", status: "Active Integrations" },
    { name: "Mission Indradhanush", code: "Routine Immunization", desc: "Drives 100% vaccination coverage using precise cohort timelines and localized SMS/voice alert registers.", status: "Fully Compatible" }
  ];

  const patientStories = [
    {
      name: "Savitri Kadam",
      location: "Pipri Village",
      story: "During her third trimester, Savitri developed high blood pressure. Her visiting ASHA worker logged her vitals in GramHealth. The platform instantly raised a Red Alert for pre-eclampsia, routing an ambulance and notifying the doctor. Within 20 minutes, Savitri was admitted to Ramtek PHC, delivering a healthy baby boy.",
      quote: "GramHealth AI saved my child's life. The instant alert brought the ambulance directly to my home in the middle of the night."
    },
    {
      name: "Baby Aarav Sharma",
      location: "Khadri Village",
      story: "Aarav was falling behind on growth milestones and missed his primary immunizations. The digital engine flagged Aarav to the visiting Auxiliary Nurse Midwife (ANM). Using WHO growth tables, the system generated a specialized nutrition plan and logged his Pentavalent and Measles catch-ups.",
      quote: "My child's health and immunizations are now perfectly tracked. The system guides our family nurse on every visit."
    }
  ];

  const aiAgents = [
    {
      name: "Maternal Care Agent",
      role: "Gestational Risk Specialist",
      capabilities: ["EDD calculations", "Trimester vitals tracking", "Proteinuria & blood pressure risk indexes", "Gestational nutrition guidelines"],
      confidence: "99.1% Evaluation Accuracy"
    },
    {
      name: "Pediatric Growth & Vaccine Agent",
      role: "Immunization Coordinator",
      capabilities: ["MAM/SAM malnutrition indexes", "Catch-up immunization scheduling", "WHO BMI percentile curves", "Milestone developmental tracking"],
      confidence: "WHO Guidelines Validated"
    },
    {
      name: "Outbreak Sentinel Agent",
      role: "Epidemiological Surveillance",
      capabilities: ["Gastroenteritis vector detection", "Anomalous temperature logging", "Water-borne contamination vectors", "PHC hotspot alerting"],
      confidence: "District Outbreak Predictor"
    },
    {
      name: "Prescription OCR Synthesizer",
      role: "Clinical Vision Pipeline",
      capabilities: ["Handwritten dosage extraction", "Allergy checks", "Drug-interaction cross checks", "Confidence-scored extractions"],
      confidence: "Gemini Vision Optimized"
    }
  ];

  const techStack = [
    { name: "Gemini 1.5 & Vision AI", category: "Intelligence", desc: "@google/genai SDK power for multilingual clinical triaging and paper prescription OCR." },
    { name: "React 18 & Vite", category: "Core Frontend", desc: "Blazing fast UI rendering, lightweight, fully optimized for low-spec field tablets." },
    { name: "Tailwind CSS v4", category: "Design Engine", desc: "Material Design 3 tokens mapped directly into high-contrast utility classes." },
    { name: "Node.js Express", category: "Sovereign Backend", desc: "Secure local cluster APIs, fully offline-ready transaction queues." },
    { name: "Drizzle ORM & SQLite", category: "Data Storage", desc: "Secure database mapping with complete trace audit logging." }
  ];

  const faqs = [
    { 
      q: "Is patient clinical data secured and compliant?", 
      a: "Absolutely. GramHealth AI utilizes cryptographically signed transaction registries, handles all identifying parameters with absolute confidentiality, and is built to align with HIPAA and Ayushman Bharat Digital Health Stack parameters." 
    },
    { 
      q: "Does the system work in remote villages without internet?", 
      a: "Yes. Frontline ASHA workers can complete comprehensive symptom logs, vital registries, and pediatric screenings fully offline. The platform queues transactions locally and automatically synchronizes with the district PHC servers upon network recovery." 
    },
    { 
      q: "What is the accuracy of the Prescription OCR scanning?", 
      a: "Our Gemini-powered prescription pipeline is trained on handwriting and printed scripts from state-issued immunization cards. All parsed results include a distinct confidence level and are set to 'Pending Review' for doctor authorization before final synchronization." 
    },
    { 
      q: "How does the emergency SOS ambulance dispatch work?", 
      a: "If a health worker logs dangerously abnormal vitals (e.g. extremely elevated blood pressure in pregnancy, or high pediatric danger indices), the clinical triaging system bypasses normal flows to trigger an emergency alert. This alerts the nearest primary health center, locates the nearest active ambulance, and sends automated routing guidelines." 
    }
  ];

  return (
    <div id="landing-container" className={`min-h-screen transition-colors duration-300 font-sans ${isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Top Banner Navigation */}
      <nav id="landing-nav" className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/60 dark:border-slate-800/60 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-600 dark:bg-teal-500 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
            <HeartPulse className="h-6 w-6 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              GramHealth AI
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-400 border border-teal-200/50 uppercase">Nagpur</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Quick Language Indicator */}
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
            <Globe className="h-3.5 w-3.5 text-teal-500" />
            Bilingual (HI/MR/EN)
          </span>

          {/* Theme Toggle */}
          <button 
            id="theme-toggle"
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
            aria-label="Toggle theme"
          >
            {isDarkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          
          <button 
            id="nav-get-started"
            onClick={() => onGetStarted("ASHA Worker")}
            className="px-5 py-2.5 text-xs font-bold rounded-xl bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-600/10 transition-all cursor-pointer flex items-center gap-1.5"
          >
            Access Platform
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero-section" className="relative px-6 py-16 lg:py-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200/30 dark:border-teal-800/30 text-teal-700 dark:text-teal-300 text-xs font-bold">
            <Sparkles className="h-4.5 w-4.5 text-teal-500" />
            Sovereign Last-Mile Clinical Intelligence
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Empowering Rural <br />
            <span className="text-teal-600 dark:text-teal-400">Frontline Healthcare</span> with AI
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
            The complete production-grade digital health solution designed for ASHA workers, ANMs, and primary care clinicians. Seamlessly integrated with Google Gemini API for multilingual triaging, prescription OCR parsing, and real-time disease vector forecasting.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              id="hero-cta-get-started"
              onClick={() => onGetStarted("ASHA Worker")}
              className="px-6 py-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-teal-600/20 transition-all flex items-center gap-2 hover:translate-x-1 cursor-pointer"
            >
              Sign In to Workspace
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </button>
            <button 
              id="hero-cta-assistant"
              onClick={() => onNavigateDirect("chat")}
              className="px-6 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-950 dark:text-white font-bold text-xs uppercase tracking-wider border border-slate-200 dark:border-slate-850 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Cpu className="h-4 w-4 text-teal-500" />
              Consult AI Assistant
            </button>
            <button 
              id="hero-cta-dashboard"
              onClick={() => onNavigateDirect("dashboard")}
              className="px-6 py-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Executive Dashboard
            </button>
          </div>

          <div className="flex items-center gap-6 pt-6 border-t border-slate-200/50 dark:border-slate-850">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" className="h-9 w-9 rounded-full border-2 border-white dark:border-slate-950 object-cover" alt="Health worker" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80" className="h-9 w-9 rounded-full border-2 border-white dark:border-slate-950 object-cover" alt="Doctor" />
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" className="h-9 w-9 rounded-full border-2 border-white dark:border-slate-950 object-cover" alt="ANM" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              Trusted by Nagpur District Health Authorities and active community sub-centres.
            </p>
          </div>
        </div>

        {/* Right side interactive illustration */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-3xl" />
          
          {/* Mockup Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-2xl w-full max-w-md space-y-4 overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">SOVEREIGN CORE GATEWAY</span>
              </div>
              <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-md">Vitals Analyzer</span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 bg-teal-50/50 dark:bg-teal-950/20 rounded-2xl border border-teal-100/30 dark:border-teal-900/20 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-teal-600 dark:text-teal-400 font-extrabold uppercase tracking-wide">Maternal Health Risk</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">Lakshmi Bai (Week 23)</p>
                </div>
                <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[10px] font-black px-2.5 py-1 rounded-full border border-amber-200/30">
                  Moderate Risk
                </span>
              </div>

              <div className="p-3.5 bg-slate-50/55 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wide">Surveillance Hotspot</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">Mansar (Gastro Outbreak)</p>
                </div>
                <span className="bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[10px] font-black px-2.5 py-1 rounded-full border border-rose-200/30">
                  Critical SOS
                </span>
              </div>
            </div>

            {/* Simulated Agent Thinking Line */}
            <div className="border-t border-slate-100 dark:border-slate-850 pt-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 font-bold">
                <Sparkles className="h-4 w-4 animate-spin" />
                Collaborative Clinical Reasoning Active
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic leading-relaxed">
                &ldquo;Maternal Care Agent calculated expected delivery: Nov 17, 2026. Vaccine Scheduler logged Aarav Sharma's childhood routine.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -top-4 -left-4 bg-emerald-500 text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 text-xs font-black z-10"
          >
            <Shield className="h-4 w-4" />
            98.2% Immunization
          </motion.div>

          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2.5 }}
            className="absolute -bottom-4 -right-4 bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-black z-10 border border-slate-800 dark:border-slate-200"
          >
            <Smartphone className="h-4 w-4 text-teal-500" />
            Complete Offline Sync
          </motion.div>
        </div>
      </section>

      {/* Government Partners Grid */}
      <section id="partners-section" className="border-y border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-950/50 py-10 px-6 text-center">
        <p className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest mb-6">Government Core Programs & Health Schemes Integrated</p>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-80">
          {governmentPrograms.map((prog, i) => (
            <div key={i} className="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 rounded-xl min-w-44 text-left">
              <span className="text-[9px] font-black bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 px-2 py-0.5 rounded-md uppercase mb-1">{prog.status}</span>
              <h5 className="text-xs font-black text-slate-900 dark:text-white">{prog.name}</h5>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-medium">{prog.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core AI Agents Deep-Dive */}
      <section id="ai-agents" className="px-6 py-20 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400 tracking-wider">Clinical Core Engine</span>
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Specialized AI Agents Working For the last-mile</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Collaborative intelligence agents built directly on WHO clinical guidelines and district health databases.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiAgents.map((agent, i) => (
            <div 
              key={i}
              onClick={() => setSelectedAgent(i)}
              className={`p-6 border rounded-2xl text-left transition-all cursor-pointer space-y-4 flex flex-col justify-between ${
                selectedAgent === i 
                  ? "bg-white dark:bg-slate-900 border-teal-500 dark:border-teal-400 shadow-lg ring-1 ring-teal-500/20" 
                  : "bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-850 hover:bg-white dark:hover:bg-slate-900"
              }`}
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-black text-teal-600 dark:text-teal-400 uppercase bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded-md">{agent.role}</span>
                <h4 className="text-sm font-black text-slate-900 dark:text-white">{agent.name}</h4>
                <ul className="space-y-1.5 pt-2">
                  {agent.capabilities.map((cap, j) => (
                    <li key={j} className="text-[11px] text-slate-600 dark:text-slate-400 font-medium flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-850 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Evaluation Standard</span>
                <span className="text-teal-600 dark:text-teal-400 font-bold">{agent.confidence}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Field Personnel Profile Overview */}
      <section id="health-workers" className="bg-slate-100/50 dark:bg-slate-900/20 py-20 px-6 border-t border-slate-200/40 dark:border-slate-850">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Sovereign Gateways</span>
            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Custom Gateways Built for Field Roles</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">A decentralized architecture with individual dashboards calibrated for primary roles in Nagpur rural district.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {healthWorkers.map((worker, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between">
                <div className="h-48 overflow-hidden relative">
                  <img src={worker.image} className="w-full h-full object-cover" alt={worker.role} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-black text-white bg-teal-600 px-3 py-1 rounded-full uppercase tracking-wider">{worker.role}</span>
                </div>

                <div className="p-6 space-y-3 text-left flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-black text-slate-900 dark:text-white">{worker.title}</h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{worker.desc}</p>
                  </div>

                  <button
                    onClick={() => onGetStarted(worker.role)}
                    className="w-full py-2.5 mt-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Load Role Portal
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live District Coverage Statistics */}
      <section id="statistics" className="px-6 py-20 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Live Health Coordinates</span>
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Active District Surveillance Indexes</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Synchronized parameters calculated directly from municipal PHC cluster nodes.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 rounded-2xl shadow-xs space-y-2 text-left hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{stat.count}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Operational Timeline (How It Works) */}
      <section id="timeline" className="bg-slate-100/50 dark:bg-slate-900/20 py-20 px-6 border-t border-slate-200/40 dark:border-slate-850">
        <div className="max-w-4xl mx-auto space-y-16 text-left">
          <div className="text-center space-y-3">
            <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Operations Protocol</span>
            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Securing the Last-Mile</h3>
          </div>

          <div className="relative border-l-2 border-teal-500/20 dark:border-teal-500/10 ml-4 space-y-12">
            {howItWorks.map((step, i) => (
              <div key={i} className="relative pl-8">
                <span className="absolute -left-4.5 top-0.5 h-9 w-9 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-black shadow-md shadow-teal-600/20">
                  {step.step}
                </span>
                <div className="space-y-1">
                  <h4 className="text-base font-black text-slate-900 dark:text-white">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium max-w-2xl">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Patient Stories */}
      <section id="patient-stories" className="px-6 py-20 max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Impact Indicators</span>
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Field Case Studies</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {patientStories.map((story, i) => (
            <div 
              key={i}
              onClick={() => setActiveStory(i)}
              className={`p-6 border rounded-2xl text-left transition-all cursor-pointer space-y-4 flex flex-col justify-between ${
                activeStory === i 
                  ? "bg-white dark:bg-slate-900 border-teal-500 shadow-md ring-1 ring-teal-500/10" 
                  : "bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-850 hover:bg-white dark:hover:bg-slate-900"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, idx) => <Star key={idx} className="h-4.5 w-4.5 fill-amber-500 stroke-none" />)}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed italic">
                  &ldquo;{story.story}&rdquo;
                </p>
                <p className="text-xs font-black text-slate-800 dark:text-slate-100 italic">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-850">
                <div className="h-9 w-9 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center text-teal-700 dark:text-teal-400 text-xs font-black">
                  {story.name[0]}
                </div>
                <div>
                  <h5 className="text-xs font-black text-slate-900 dark:text-white">{story.name}</h5>
                  <p className="text-[10px] text-slate-400 font-bold">{story.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack Specifications */}
      <section id="tech-stack" className="bg-slate-100/50 dark:bg-slate-900/20 py-20 px-6 border-t border-slate-200/40 dark:border-slate-850">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Technical Blueprint</span>
            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Enterprise Health Stack</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Fully integrated healthcare system architecture designed for modern clinics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {techStack.map((tech, i) => (
              <div key={i} className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl text-left space-y-2 hover:-translate-y-1 transition-all">
                <span className="text-[9px] font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-md uppercase">{tech.category}</span>
                <h4 className="text-xs font-black text-slate-900 dark:text-white">{tech.name}</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="px-6 py-20 max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Frequently Asked Questions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Sovereign protocols, HIPAA regulations, security parameters, and offline-first guidelines.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 rounded-2xl overflow-hidden shadow-2xs"
            >
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-black text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`h-4.5 w-4.5 text-slate-400 transition-all ${activeFaq === idx ? "rotate-180 text-teal-600" : ""}`} />
              </button>
              
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-slate-100 dark:border-slate-850"
                  >
                    <div className="px-6 py-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed bg-slate-50/50 dark:bg-slate-950/20">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="landing-footer" className="bg-slate-900 text-slate-400 py-16 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-slate-800">
          
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2.5 text-white">
              <div className="h-9 w-9 rounded-xl bg-teal-500 flex items-center justify-center">
                <HeartPulse className="h-5.5 w-5.5 stroke-[2.5]" />
              </div>
              <span className="text-base font-black tracking-tight">GramHealth AI Sovereign</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-medium max-w-sm">
              An enterprise rural digital health ecosystem, ensuring direct diagnostic assistance, pregnancy tracking, childhood immunizations, and community outbreak reporting for Nagpur health division coordinators.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">Gateways</h5>
              <div className="flex flex-col gap-2 text-xs font-semibold">
                <button onClick={() => onGetStarted("ASHA Worker")} className="hover:text-white transition-all text-left">ASHA Coordinator</button>
                <button onClick={() => onGetStarted("ANM")} className="hover:text-white transition-all text-left">Sub-Centre ANM</button>
                <button onClick={() => onGetStarted("Doctor")} className="hover:text-white transition-all text-left">PHC Clinician</button>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">Sovereign Intel</h5>
              <div className="flex flex-col gap-2 text-xs font-semibold">
                <button onClick={() => onNavigateDirect("dashboard")} className="hover:text-white transition-all text-left">Executive Hub</button>
                <button onClick={() => onNavigateDirect("analytics")} className="hover:text-white transition-all text-left">Surveillance Heatmaps</button>
                <button onClick={() => onNavigateDirect("emergency")} className="hover:text-white transition-all text-left">SOS Dispatch Control</button>
              </div>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">District Hotline</h5>
              <p className="text-[11px] leading-relaxed">
                Nagpur HQ Core Support:<br />
                <strong>+91-712-4022201</strong><br />
                Ayushman Network Active
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-semibold">
          <p>© 2026 GramHealth AI. Built in compliance with National Health Stack standards.</p>
          <div className="flex gap-4">
            <span>HIPAA Compliant</span>
            <span>GDPR trace-audited</span>
            <span>Ayushman ABHA Ready</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
