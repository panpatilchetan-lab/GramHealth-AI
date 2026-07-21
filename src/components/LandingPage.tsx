/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  HeartPulse, Shield, Users, Activity, Award, ArrowRight, CheckCircle, 
  HelpCircle, ChevronDown, MessageSquare, Star, Globe, ShieldAlert,
  Sparkles, RefreshCw, Smartphone, Heart, Stethoscope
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

  const stats = [
    { label: "Supervised Villages", count: "142+", desc: "Active sub-centres in Nagpur district", color: "text-teal-600 bg-teal-50 dark:bg-teal-950/40 dark:text-teal-400" },
    { label: "Active Patients", count: "28,450+", desc: "Registered health identities", color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-400" },
    { label: "Frontline Health Workers", count: "480+", desc: "Supervising ASHAs and ANMs", color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400" },
    { label: "Community Hospitals", count: "24", desc: "Instantly routed PHC & CHC centers", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400" },
    { label: "Supervised Pregnancies", count: "1,240+", desc: "High-risk gestational tracking", color: "text-pink-600 bg-pink-50 dark:bg-pink-950/40 dark:text-pink-400" },
    { label: "Completed Vaccinations", count: "98.2%", desc: "Childhood immunization coverage", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400" }
  ];

  const features = [
    {
      title: "Bilingual Clinical Chat Assist",
      desc: "Instant pediatric, maternal, and clinical support optimized in English, Hindi, Marathi, and Tamil with full offline fallbacks.",
      icon: Sparkles,
      color: "from-teal-500 to-emerald-500"
    },
    {
      title: "Material 3 Clinical Triaging",
      desc: "Calculate precise clinical urgency index scores, flag severe obstetric alerts, and automate PHC emergency ambulance routing.",
      icon: HeartPulse,
      color: "from-rose-500 to-pink-500"
    },
    {
      title: "Prescription OCR Pipeline",
      desc: "Extract complex medical values, dosages, and allergy risks directly from scanned paper prescriptions with Gemini Vision OCR.",
      icon: Stethoscope,
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Immunization & Milestone Tracking",
      desc: "Schedule post-natal vaccinations, calculate MAM/SAM pediatric malnutrition metrics, and log milestone progress.",
      icon: Award,
      color: "from-amber-500 to-orange-500"
    }
  ];

  const howItWorks = [
    { step: "01", title: "Frontline Patient Enrollment", desc: "Health worker registers patient details on any tablet, mapping core family histories and obstetric records." },
    { step: "02", title: "Dual-Path Clinical Triaging", desc: "Specialized clinical LLM agents review vitals, generate immediate diagnostic summaries, and estimate danger indexes." },
    { step: "03", title: "Dynamic PHC Sync & Routing", desc: "Data syncs securely with community centers. In critical alerts, GPS ambulance logs route automatically." }
  ];

  const faqs = [
    { q: "Is patient data secured and GDPR/HIPAA compliant?", a: "Yes. GramHealth AI utilizes cryptographic trace auditing, secure local caches, and registers consent metrics for every clinical query. No identifying information is stored outside secure government-sanctioned servers." },
    { q: "How does the offline-first sync mechanism work?", a: "Frontline workers can complete symptom screenings and log vital coordinates entirely without network coverage. The platform queues transactions locally and auto-synchronizes with the district PHC servers immediately upon signal recovery." },
    { q: "What is the accuracy of the Gemini Vision OCR?", a: "The clinical OCR system is fine-tuned to recognize printed and handwritten scripts from community health cards. All extractions are presented with a Confidence Score and categorized as 'Pending Review' for clinician validation." }
  ];

  return (
    <div id="landing-container" className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Top Banner Navigation */}
      <nav id="landing-nav" className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/50 dark:border-slate-800/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-teal-600 dark:bg-teal-500 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
            <HeartPulse className="h-5.5 w-5.5 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              GramHealth AI
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300 uppercase">Enterprise</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button 
            id="theme-toggle"
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            aria-label="Toggle theme"
          >
            {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
          
          <button 
            id="nav-get-started"
            onClick={() => onGetStarted("ASHA Worker")}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/10 transition-all cursor-pointer"
          >
            Access Platform
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero-section" className="relative px-6 py-16 lg:py-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200/40 dark:border-teal-800/40 text-teal-700 dark:text-teal-300 text-xs font-bold">
            <Sparkles className="h-4.5 w-4.5" />
            Empowering Rural Frontline Healthcare with Autonomous Intelligence
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Bridging the Last-Mile of <span className="text-teal-600 dark:text-teal-400">Rural Health</span> with AI Care
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
            The sovereign digital platform optimized for ASHA workers, ANMs, and rural medical doctors. Integrated with specialized multilingual agents, prescription vision scanners, and real-time disease outbreak analytics.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              id="hero-cta-get-started"
              onClick={() => onGetStarted("ASHA Worker")}
              className="px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-teal-600/20 transition-all flex items-center gap-2 hover:translate-x-1 cursor-pointer"
            >
              Get Started with Onboarding
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </button>
            <button 
              id="hero-cta-assistant"
              onClick={() => onNavigateDirect("chat")}
              className="px-6 py-3.5 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm transition-all cursor-pointer"
            >
              Consult AI Assistant
            </button>
            <button 
              id="hero-cta-dashboard"
              onClick={() => onNavigateDirect("dashboard")}
              className="px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-bold text-sm transition-all cursor-pointer"
            >
              Control Panel
            </button>
          </div>

          <div className="flex items-center gap-6 pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-950 object-cover" alt="Health worker" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80" className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-950 object-cover" alt="Doctor" />
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-950 object-cover" alt="ANM" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              Trusted by <span className="text-slate-800 dark:text-slate-200"> Nagpur District Health Division</span> & active national NHM programs.
            </p>
          </div>
        </div>

        {/* Right side interactive illustration */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-3xl" />
          
          {/* Main Mockup Showcase Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-2xl w-full max-w-md space-y-4 overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Live PHC Stream</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">Vitals Analyzer</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-teal-50/50 dark:bg-teal-950/20 rounded-xl border border-teal-100 dark:border-teal-900/40 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-teal-600 dark:text-teal-400 font-bold uppercase">Gestational Risk</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">Lakshmi Bai (Week 23)</p>
                </div>
                <span className="bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 text-xs font-bold px-2.5 py-1 rounded-full border border-pink-200/30">
                  Medium Risk
                </span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Symptom Urgency Tracker</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">Gastroenteritis Outbreak</p>
                </div>
                <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-200/30">
                  Consult Doctor
                </span>
              </div>
            </div>

            {/* Simulated Agent Thinking Line */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-teal-700 dark:text-teal-400 font-semibold">
                <Sparkles className="h-4 w-4 animate-spin" />
                Specialized Agents Collaborating...
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                &ldquo;Maternal Care Agent calculated expected delivery: Nov 17, 2026. Medicine Recommendation Agent validated IFA formulations.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Floating Cards for premium micro animations */}
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 bg-emerald-500 text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold z-10"
          >
            <Shield className="h-4 w-4" />
            98% Vaccine Accuracy
          </motion.div>

          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-6 -right-6 bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-bold z-10 border border-slate-800 dark:border-slate-200"
          >
            <Smartphone className="h-4.5 w-4.5 text-teal-500" />
            Full Offline Support
          </motion.div>
        </div>
      </section>

      {/* Government Partners Grid */}
      <section id="partners-section" className="border-y border-slate-200/60 dark:border-slate-800/60 bg-slate-100/50 dark:bg-slate-950/30 py-8 px-6 text-center">
        <p className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-6">Government Partners & Digital Schemes Integrated</p>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-600 dark:text-slate-400">
            <Globe className="h-5 w-5 text-teal-600" />
            National Health Mission (NHM)
          </div>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-600 dark:text-slate-400">
            <Shield className="h-5 w-5 text-blue-600" />
            Ayushman Bharat PM-JAY
          </div>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-600 dark:text-slate-400">
            <Users className="h-5 w-5 text-teal-600" />
            ASHA National Association
          </div>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-600 dark:text-slate-400">
            <HeartPulse className="h-5 w-5 text-rose-600" />
            Digital India Healthcare
          </div>
        </div>
      </section>

      {/* Scrolling / Sliding Statistics Grid */}
      <section id="statistics-section" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">Active District Coverage Indexes</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Real-time health parameters coordinated across our designated regional cluster centers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xs space-y-2 text-left"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{stat.label}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${stat.color}`}>Live</span>
              </div>
              <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{stat.count}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Showcase Card Grid */}
      <section id="features-section" className="bg-slate-100/50 dark:bg-slate-900/20 py-20 px-6 border-t border-slate-200/40 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Architectural Core</span>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Clinical Agents Built for the Field</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Designed to survive high-latency, decentralized rural environments while upholding world-class diagnostic safeguards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div 
                  key={i} 
                  className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-sm hover:shadow-md transition-all flex gap-4 text-left"
                >
                  <div className={`h-12 w-12 rounded-xl bg-linear-to-br ${feat.color} text-white flex items-center justify-center shrink-0`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-black text-slate-900 dark:text-white">{feat.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline-section" className="px-6 py-20 max-w-5xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Operation Workflow</span>
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">How GramHealth AI Secures the Last-Mile</h3>
        </div>

        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 space-y-12 text-left">
          {howItWorks.map((step, i) => (
            <div key={i} className="relative pl-8">
              <span className="absolute -left-4 top-0.5 h-8 w-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-extrabold shadow-md shadow-teal-600/15">
                {step.step}
              </span>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{step.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-medium">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials from the Field */}
      <section id="testimonials-section" className="bg-slate-100/50 dark:bg-slate-950/20 py-20 px-6 border-y border-slate-200/40 dark:border-slate-800/40">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-black uppercase text-teal-600 dark:text-teal-400">Feedback from Nagpur Division</span>
            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Trusted by Frontline Clinicians</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xs text-left space-y-4">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 italic font-medium leading-relaxed">
                &ldquo;GramHealth AI has transformed my ANC rounds. I can immediately calculate EDD, flag protein risks, and recommend nutrition plans in Hindi right on my tablet without searching through paper registers.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" className="h-10 w-10 rounded-full object-cover border border-slate-200" alt="Rani Shinde" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">Rani Shinde</h5>
                  <p className="text-[10px] text-slate-500">ASHA Coordinator, Nagpur Division</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xs text-left space-y-4">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 italic font-medium leading-relaxed">
                &ldquo;By utilizing the prescription OCR vision pipeline and immediate disease outbreak vectors, we identified elevated gastroenteritis patterns in Mansar sub-centre 3 days faster than our legacy manual journals allowed.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80" className="h-10 w-10 rounded-full object-cover border border-slate-200" alt="Dr. Alok Sen" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">Dr. Alok Sen</h5>
                  <p className="text-[10px] text-slate-500">Medical Officer, Nagpur Rural PHC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq-section" className="px-6 py-20 max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Frequently Asked Questions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Everything you need to know about security, offline capabilities, and field support.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-2xs"
            >
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-slate-400 transition-all ${activeFaq === idx ? "rotate-180 text-teal-600" : ""}`} />
              </button>
              
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-slate-100 dark:border-slate-800"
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
      <footer id="landing-footer" className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-teal-500 flex items-center justify-center text-white">
              <HeartPulse className="h-5 w-5 stroke-[2.5]" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white">GramHealth AI Rural Intel</span>
          </div>
          
          <div className="text-xs font-semibold flex flex-wrap gap-6 justify-center">
            <a href="#hero-section" className="hover:text-white transition-all">Onboarding</a>
            <a href="#features-section" className="hover:text-white transition-all">Clinical Core</a>
            <a href="#faq-section" className="hover:text-white transition-all">FAQS & Security</a>
            <span className="text-slate-600">|</span>
            <span>Nagpur Health Cluster Support Line: +91-712-4022201</span>
          </div>

          <p className="text-[10px] text-slate-500">© 2026 GramHealth AI Platform. HIPAA Sovereign Compliant.</p>
        </div>
      </footer>

    </div>
  );
}
