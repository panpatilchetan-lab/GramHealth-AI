/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Activity, Heart, Shield, Award, Users, AlertTriangle, Search, PlusCircle, 
  CheckCircle, Clock, Send, Camera, Upload, AlertCircle, FileText, ChevronRight, 
  BarChart2, Bell, Settings, UserCheck, Languages, MapPin, Map, Database, 
  ArrowRight, CornerDownRight, Volume2, Mic, Info, Check, RefreshCw, X, 
  PhoneCall, ShieldAlert, HeartPulse, User, Calendar, ClipboardList
} from "lucide-react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, BarChart, Bar, Legend, PieChart, Pie, Cell 
} from "recharts";
import { motion, AnimatePresence } from "motion/react";

import { Role, Patient, MedicalRecord, SymptomCheck, Appointment, EmergencyCase, AuditLog, Notification, AgentID, Agent } from "./types";
import { AGENTS, LANGUAGES, VILLAGES, HEALTH_SCHEMES } from "./data";

export default function App() {
  // --- Active Session States ---
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [currentUser, setCurrentUser] = useState({
    id: "u-1",
    name: "Rani Shinde",
    email: "asha@gramhealth.ai",
    role: "ASHA Worker" as Role,
    village: "Pipri",
    facility: "Pipri Sub-Centre",
    phone: "+91 88888 77777"
  });

  // --- Real-time Local Mock State ---
  const [patients, setPatients] = useState<Patient[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [emergencies, setEmergencies] = useState<EmergencyCase[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [auditTrail, setAuditTrail] = useState<AuditLog[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  // --- Loading / Processing UI States ---
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [ocrScanning, setOcrScanning] = useState<boolean>(false);
  const [sttRecording, setSttRecording] = useState<boolean>(false);
  const [ttsPlayingId, setTtsPlayingId] = useState<string | null>(null);

  // --- Search & Filters ---
  const [patientSearch, setPatientSearch] = useState<string>("");
  const [villageFilter, setVillageFilter] = useState<string>("All");

  // --- Selected Object Details ---
  const [selectedPatientId, setSelectedPatientId] = useState<string>("pat-1");
  const [selectedAgent, setSelectedAgent] = useState<Agent>(AGENTS[0]);

  // --- Multi-Agent Chat State ---
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'agent'; text: string; timestamp: string }[]>([
    { sender: 'agent', text: "Namaste! I am the GramHealth AI Clinical Assistant. You can ask me any medical questions, inquire about childhood vaccination dates, pregnancy danger signs, or calculate government scheme eligibility. Please select a specialized clinical agent above to guide your query.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatLanguage, setChatLanguage] = useState<string>("English");

  // --- Symptom Checker Inputs ---
  const [checkedSymptoms, setCheckedSymptoms] = useState<string[]>([]);
  const [symptomDuration, setSymptomDuration] = useState<string>("2 days");
  const [symptomSeverity, setSymptomSeverity] = useState<'Mild' | 'Moderate' | 'Severe' | 'Critical'>("Moderate");
  const [screeningResult, setScreeningResult] = useState<SymptomCheck | null>(null);

  // --- Registration Form Fields ---
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regGender, setRegGender] = useState<'Male' | 'Female' | 'Other'>("Female");
  const [regVillage, setRegVillage] = useState("Pipri");
  const [regBp, setRegBp] = useState("120/80 mmHg");
  const [regBs, setRegBs] = useState("95 mg/dL");
  const [regWeight, setRegWeight] = useState("");
  const [regHeight, setRegHeight] = useState("");
  const [regHistory, setRegHistory] = useState("");
  const [regAllergies, setRegAllergies] = useState("");
  const [regMedicines, setRegMedicines] = useState("");
  const [regIsPregnant, setRegIsPregnant] = useState(false);
  const [regLmp, setRegLmp] = useState("");

  // --- Appointment Form Fields ---
  const [aptPatientId, setAptPatientId] = useState("");
  const [aptDate, setAptDate] = useState("");
  const [aptTime, setAptTime] = useState("");
  const [aptPurpose, setAptPurpose] = useState("");
  const [aptProvider, setAptProvider] = useState("Dr. Alok Sen");

  // --- Emergency Fields ---
  const [emgName, setEmgName] = useState("");
  const [emgVillage, setEmgVillage] = useState("Pipri");
  const [emgSymptoms, setEmgSymptoms] = useState("");
  const [emgSeverity, setEmgSeverity] = useState<'Critical' | 'Severe'>("Critical");

  // --- OCR Scanner / Webcam Simulator File Ref ---
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [ocrPreviewImage, setOcrPreviewImage] = useState<string | null>(null);
  const [ocrRecordType, setOcrRecordType] = useState<'Prescription' | 'Lab Report' | 'Vaccination Card'>("Prescription");

  // =========================================================================
  // CORE API DATA RETRIEVAL
  // =========================================================================

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const [pRes, rRes, eRes, aRes, lRes, anRes] = await Promise.all([
        fetch("/api/patients"),
        fetch("/api/records"),
        fetch("/api/emergency"),
        fetch("/api/appointments"),
        fetch("/api/audits"),
        fetch("/api/analytics")
      ]);

      const pData = await pRes.json();
      const rData = await rRes.json();
      const eData = await eRes.json();
      const aData = await aRes.json();
      const lData = await lRes.json();
      const anData = await anRes.json();

      setPatients(pData);
      setRecords(rData);
      setEmergencies(eData);
      setAppointments(aData);
      setAuditTrail(lData);
      setAnalyticsData(anData);

      // Generate localized reminders as system notifications
      setNotifications([
        { id: "not-1", title: "ANC Care Reminder", message: "Lakshmi Bai is entering week 24. Schedule third Antenatal Checkup.", type: "ANC Reminder", village: "Pipri", isRead: false, timestamp: "Just now" },
        { id: "not-2", title: "Vaccination Scheduled", message: "Aarav Sharma is due for Measles-Rubella Dose 2 vaccination.", type: "Vaccination Alert", village: "Khadri", isRead: false, timestamp: "1 hour ago" },
        { id: "not-3", title: "Emergency Dispatch Alert", message: "Ambulance dispatched for Savitri Kadam in Pipri village.", type: "Emergency", village: "Pipri", isRead: true, timestamp: "2 hours ago" }
      ]);

    } catch (err) {
      console.error("Failed fetching GramHealth database records:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // --- Role simulation login triggers ---
  const handleRoleChange = async (targetRole: Role) => {
    let mockEmail = "asha@gramhealth.ai";
    if (targetRole === "Doctor") mockEmail = "doctor@gramhealth.ai";
    else if (targetRole === "District Officer") mockEmail = "officer@gramhealth.ai";
    else if (targetRole === "Patient") mockEmail = "patient@gramhealth.ai";
    else if (targetRole === "ANM") mockEmail = "anm@gramhealth.ai";

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: mockEmail })
      });
      const data = await res.json();
      setCurrentUser(data.user);
      
      // Auto switch tabs to keep user context relevant
      if (data.user.role === "District Officer") {
        setActiveTab("analytics");
      } else if (data.user.role === "Patient") {
        setActiveTab("patient-profile");
        setSelectedPatientId("pat-1");
      } else {
        setActiveTab("dashboard");
      }

      // Refresh audits logs
      const auditRes = await fetch("/api/audits");
      const auditData = await auditRes.json();
      setAuditTrail(auditData);

    } catch (err) {
      console.error("Role simulation failed:", err);
    }
  };

  // =========================================================================
  // PATIENT REGISTRATION SUBMIT
  // =========================================================================

  const handleRegisterPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regAge || !regWeight || !regHeight) {
      alert("Please complete name, age, weight, and height coordinates.");
      return;
    }

    setIsSubmitting(true);
    try {
      const patientPayload: Partial<Patient> = {
        name: regName,
        age: Number(regAge),
        gender: regGender,
        village: regVillage,
        bloodPressure: regBp,
        bloodSugar: regBs,
        weight: Number(regWeight),
        height: Number(regHeight),
        medicalHistory: regHistory ? regHistory.split(",").map(s => s.trim()) : [],
        allergies: regAllergies ? regAllergies.split(",").map(s => s.trim()) : [],
        currentMedicines: regMedicines ? regMedicines.split(",").map(s => s.trim()) : [],
        pregnancyStatus: regIsPregnant ? {
          isPregnant: true,
          lastMenstrualPeriodDate: regLmp,
          ancVisitsCompleted: 0,
          riskLevel: "Low",
          nutritionPlan: ["Regular iron intake", "Increased daily calorie threshold"],
          dangerSigns: ["Severe abdominal pain", "High fever"]
        } : undefined
      };

      const res = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientPayload)
      });
      const newPat = await res.json();
      
      setPatients(prev => [newPat, ...prev]);
      setSelectedPatientId(newPat.id);
      
      // Reset form fields
      setRegName("");
      setRegAge("");
      setRegWeight("");
      setRegHeight("");
      setRegHistory("");
      setRegAllergies("");
      setRegMedicines("");
      setRegIsPregnant(false);
      setRegLmp("");

      alert(`Successfully registered ${newPat.name}! Digital health profile created.`);
      setActiveTab("patient-profile");
      fetchAllData();

    } catch (err) {
      console.error("Failed registering patient:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // SYMPTOM SCREENING AGENT SUBMIT
  // =========================================================================

  const toggleSymptom = (symptom: string) => {
    setCheckedSymptoms(prev => 
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleRunSymptomCheck = async () => {
    if (checkedSymptoms.length === 0) {
      alert("Please check at least one symptom parameter.");
      return;
    }

    setIsSubmitting(true);
    setScreeningResult(null);

    try {
      const res = await fetch("/api/symptoms/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symptoms: checkedSymptoms,
          duration: symptomDuration,
          severity: symptomSeverity,
          patientId: selectedPatientId
        })
      });
      const data = await res.json();
      setScreeningResult(data);

      // Auto update state patient records
      fetchAllData();
    } catch (err) {
      console.error("Symptom checking analysis failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // MULTI-AGENT BILINGUAL CHAT SUBMIT
  // =========================================================================

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setChatInput("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          activeAgentId: selectedAgent.id,
          patientId: selectedPatientId,
          language: chatLanguage
        })
      });
      const data = await res.json();
      
      setChatMessages(prev => [...prev, { sender: 'agent', text: data.text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    } catch (err) {
      console.error("Multi-agent communication failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Voice Input Simulation ---
  const startSTTRecordSim = () => {
    setSttRecording(true);
    setTimeout(() => {
      setSttRecording(false);
      // Simulating voice speech detected translation
      if (selectedAgent.id === "maternal-care") {
        setChatInput("LMP is Feb 10. Recommend expected delivery date and ANC milestones in simple Hindi.");
      } else if (selectedAgent.id === "child-health") {
        setChatInput("2 year old baby vaccination schedule and growth metrics.");
      } else {
        setChatInput("I have high fever and severe headache for 2 days.");
      }
    }, 2500);
  };

  // --- Text-to-Speech playback simulation ---
  const speakTextSim = (textId: string, textContent: string) => {
    if (ttsPlayingId === textId) {
      setTtsPlayingId(null);
      window.speechSynthesis.cancel();
    } else {
      setTtsPlayingId(textId);
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textContent.replace(/[#*`{}]/g, ''));
      utterance.onend = () => setTtsPlayingId(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  // =========================================================================
  // LAB REPORT / PRESCRIPTION OCR SCANNING (Gemini Vision integration)
  // =========================================================================

  const handleOcrFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setOcrPreviewImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSimulatedCameraShot = () => {
    // Generate beautiful medical mockup document as base64 representing real camera capture
    const sampleMedImage = `https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&auto=format&fit=crop&q=80`;
    setOcrPreviewImage(sampleMedImage);
    alert("Camera snapshot captured successfully. Select record type and trigger run OCR Extraction.");
  };

  const handleRunOcrExtraction = async () => {
    if (!ocrPreviewImage) {
      alert("Please capture a snapshot or select a document image first.");
      return;
    }

    setOcrScanning(true);
    try {
      const res = await fetch("/api/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: ocrPreviewImage,
          mimeType: "image/jpeg",
          patientId: selectedPatientId,
          recordType: ocrRecordType
        })
      });
      const data = await res.json();
      
      // Add record to state lists
      setRecords(prev => [data, ...prev]);
      alert("Clinical OCR extraction completed. Metrics synchronized to patient profile successfully!");
      setOcrPreviewImage(null);
      
      // Switch active tab to patient profile view
      setActiveTab("patient-profile");
      fetchAllData();

    } catch (err) {
      console.error("Clinical document scanning extraction failed:", err);
    } finally {
      setOcrScanning(false);
    }
  };

  // =========================================================================
  // AMBULANCE DISPATCH & EMERGENCY TRIGGER
  // =========================================================================

  const handleDispatchEmergency = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emgName || !emgSymptoms) {
      alert("Please complete patient name and active symptoms parameters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/emergency/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: emgName,
          village: emgVillage,
          symptoms: emgSymptoms,
          severity: emgSeverity
        })
      });
      const newEmg = await res.json();

      setEmergencies(prev => [newEmg, ...prev]);
      setEmgName("");
      setEmgSymptoms("");
      alert(`🚨 ALERT BROADCAST SUCCESSFUL! Ambulance ID ${newEmg.ambulanceId} dispatched to ${newEmg.village}. Routing to ${newEmg.targetHospital}.`);
      
      // Return to emergency dashboard
      fetchAllData();

    } catch (err) {
      console.error("Emergency dispatch routing failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // APPOINTMENT SCHEDULING
  // =========================================================================

  const handleScheduleAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aptPatientId || !aptDate || !aptTime || !aptPurpose) {
      alert("Please complete patient, date, time, and appointment purpose.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: aptPatientId,
          date: aptDate,
          time: aptTime,
          purpose: aptPurpose,
          providerName: aptProvider,
          providerRole: aptProvider.includes("ANM") ? "ANM" : "Doctor"
        })
      });
      const newApt = await res.json();

      setAppointments(prev => [...prev, newApt]);
      setAptPatientId("");
      setAptDate("");
      setAptTime("");
      setAptPurpose("");
      alert(`Followup appointment scheduled successfully for ${newApt.patientName}.`);
      fetchAllData();

    } catch (err) {
      console.error("Failed scheduling clinical appointment:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // UTILITIES & RENDER SELECTORS
  // =========================================================================

  const activePatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(patientSearch.toLowerCase()) || 
                          p.village.toLowerCase().includes(patientSearch.toLowerCase());
    const matchesVillage = villageFilter === "All" || p.village === villageFilter;
    return matchesSearch && matchesVillage;
  });

  return (
    <div id="gramhealth-root" className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased">
      
      {/* =========================================================================
          TOP ACCESSIBLE HEADER (Role Switching & Live Counters)
          ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-xs px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
            <HeartPulse className="h-6 w-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 flex items-center gap-1.5">
              GramHealth AI
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/60 uppercase">Rural Intel</span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">Autonomous Rural Healthcare Intelligence Platform</p>
          </div>
        </div>

        {/* Live System Stats Margin-Free ticker */}
        <div className="hidden lg:flex items-center gap-6 text-xs bg-slate-50 px-4 py-1.5 rounded-lg border border-slate-100">
          <div className="flex items-center gap-1.5 font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Pipri PHC Connected
          </div>
          <div className="h-4 w-[1px] bg-slate-200" />
          <div className="font-medium text-slate-600">
            Registered: <span className="text-slate-900 font-semibold">{patients.length}</span>
          </div>
          <div className="h-4 w-[1px] bg-slate-200" />
          <div className="font-medium text-red-700 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3 stroke-[2.5]" />
            Active Emergencies: <span className="text-red-900 font-bold">{emergencies.filter(e => e.status !== "Resolved").length}</span>
          </div>
        </div>

        {/* User Role Quick Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200/60">
            <span className="text-xs text-slate-500 font-semibold px-2">Role Context:</span>
            {(["ASHA Worker", "Doctor", "District Officer", "Patient"] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => handleRoleChange(r)}
                className={`text-xs px-2.5 py-1 rounded-md font-medium transition-all ${
                  currentUser.role === r 
                    ? "bg-white text-slate-900 shadow-sm" 
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {r.split(" ")[0]}
              </button>
            ))}
          </div>
          
          {/* Active User Indicator */}
          <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
            <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-semibold text-xs border border-slate-300">
              {currentUser.name[0]}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-900">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 font-medium">{currentUser.facility}</p>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          MAIN LAYOUT: SIDEBAR + ACTIVE VIEW CONTAINER
          ========================================================================= */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200/80 p-4 flex flex-col gap-1.5 shrink-0">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Clinical Panels</div>
          
          {[
            { id: "dashboard", label: "Dashboard", icon: Activity },
            { id: "patient-dir", label: "Patient Directory", icon: Users },
            { id: "patient-profile", label: "Patient Medical Profile", icon: User },
            { id: "symptoms", label: "Symptom Screening Agent", icon: ClipboardList },
            { id: "chat", label: "Clinical Chat Assist", icon: Send },
            { id: "maternal", label: "Maternal timeline", icon: Heart },
            { id: "child", label: "Child Health Tracker", icon: Award },
            { id: "ocr", label: "Prescription OCR Hub", icon: Camera },
            { id: "emergency", label: "Emergency dispatcher", icon: AlertTriangle },
            { id: "analytics", label: "Outbreak Analytics", icon: BarChart2 },
            { id: "audits", label: "Audits & Consent", icon: Shield }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === item.id 
                    ? "bg-teal-50 text-teal-900 font-semibold border-l-4 border-teal-600 pl-2" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4.5 w-4.5 ${activeTab === item.id ? "text-teal-700" : "text-slate-400"}`} />
                  {item.label}
                </div>
                {item.id === "emergency" && emergencies.filter(e => e.status !== "Resolved").length > 0 && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {emergencies.filter(e => e.status !== "Resolved").length}
                  </span>
                )}
              </button>
            );
          })}

          <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col gap-2">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                <ShieldAlert className="h-3.5 w-3.5 text-teal-600" />
                HIPAA / Consent Logged
              </h4>
              <p className="text-[10px] text-slate-500 mt-1">All clinical interactions are cryptographic end-to-end trace audited for rural data safety.</p>
            </div>
            <div className="text-center text-[10px] text-slate-400 font-medium">GramHealth AI v2.5-flash</div>
          </div>
        </aside>

        {/* Content Portal */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {isLoading ? (
            <div className="h-96 flex flex-col items-center justify-center gap-3">
              <RefreshCw className="h-8 w-8 text-teal-600 animate-spin" />
              <p className="text-sm font-semibold text-slate-600">Syncing with GramHealth clinical database...</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >

                {/* =========================================================================
                    TAB 1: CLINICAL BENTO DASHBOARD
                    ========================================================================= */}
                {activeTab === "dashboard" && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Clinical Control Dashboard</h2>
                        <p className="text-sm text-slate-500 font-medium">Overview of Pipri Sub-Centre and associated auxiliary facilities.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-semibold">Active Village Focus:</span>
                        <select 
                          value={villageFilter}
                          onChange={(e) => setVillageFilter(e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg text-xs px-3 py-1.5 font-medium shadow-2xs"
                        >
                          <option value="All">All Villages</option>
                          {VILLAGES.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Statistics Bento Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      
                      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Patients Supervised</p>
                          <h3 className="text-3xl font-extrabold text-slate-900 mt-1">
                            {villageFilter === "All" ? patients.length : patients.filter(p => p.village === villageFilter).length}
                          </h3>
                          <span className="text-[10px] text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded-md mt-2 inline-block border border-teal-100">
                            +12% registered this month
                          </span>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                          <Users className="h-6 w-6 stroke-[2]" />
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Maternal Pregnancies</p>
                          <h3 className="text-3xl font-extrabold text-slate-900 mt-1">
                            {patients.filter(p => p.pregnancyStatus?.isPregnant && (villageFilter === "All" || p.village === villageFilter)).length}
                          </h3>
                          <span className="text-[10px] text-pink-700 font-semibold bg-pink-50 px-2 py-0.5 rounded-md mt-2 inline-block border border-pink-100">
                            {patients.filter(p => p.pregnancyStatus?.riskLevel === "High").length} High Risk flags
                          </span>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-pink-50 text-pink-700 flex items-center justify-center">
                          <Heart className="h-6 w-6 stroke-[2]" />
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Infant Immunizations</p>
                          <h3 className="text-3xl font-extrabold text-slate-900 mt-1">
                            {patients.filter(p => p.childStatus?.isChild && (villageFilter === "All" || p.village === villageFilter)).length}
                          </h3>
                          <span className="text-[10px] text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-md mt-2 inline-block border border-amber-100">
                            94% village coverage index
                          </span>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                          <Award className="h-6 w-6 stroke-[2]" />
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Active Followups</p>
                          <h3 className="text-3xl font-extrabold text-slate-900 mt-1">
                            {appointments.filter(a => a.status === "Scheduled" && (villageFilter === "All" || a.village === villageFilter)).length}
                          </h3>
                          <span className="text-[10px] text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded-md mt-2 inline-block border border-blue-100">
                            {appointments.filter(a => a.date === "2026-07-25").length} scheduled for today
                          </span>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                          <Clock className="h-6 w-6 stroke-[2]" />
                        </div>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Active Village Outbreaks Heatmap Map Card */}
                      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                              <Map className="h-5 w-5 text-teal-600" />
                              Regional Outbreak Heatmap & Health Indexes
                            </h3>
                            <p className="text-xs text-slate-500">Live surveillance mapped against local water and weather indicators.</p>
                          </div>
                          <span className="bg-amber-50 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-200">
                            ⚠️ Diarrhea Alert in Mansar
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Simulated mini heatmap list */}
                          <div className="space-y-3">
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Village Scores</div>
                            {[
                              { name: "Pipri", index: "78.5", status: "Stable", bg: "bg-teal-500" },
                              { name: "Khadri", index: "81.2", status: "Optimal", bg: "bg-emerald-500" },
                              { name: "Mansar", index: "64.1", status: "Outbreak Warning", bg: "bg-amber-500" },
                              { name: "Bhandara", index: "84.8", status: "Optimal", bg: "bg-emerald-500" }
                            ].map((v) => (
                              <div key={v.name} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50 transition-all">
                                <div className="flex items-center gap-2">
                                  <span className={`h-2.5 w-2.5 rounded-full ${v.bg}`} />
                                  <span className="text-xs font-bold text-slate-900">{v.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="text-xs font-semibold text-slate-500">{v.status}</span>
                                  <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">{v.index} pts</span>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Graphical Visualizer preview */}
                          <div className="bg-slate-950/90 rounded-xl p-4 text-white font-mono flex flex-col justify-between relative overflow-hidden h-48 border border-slate-800">
                            <div className="absolute top-0 right-0 h-32 w-32 bg-teal-500/10 rounded-full blur-2xl" />
                            <div className="flex items-center justify-between z-10">
                              <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Vector Index Stream</span>
                              <span className="text-[10px] text-slate-400">Live Telemetry</span>
                            </div>
                            <div className="text-xs space-y-1 text-slate-300 z-10 py-2">
                              <p>&gt; pipri_water_turbidity: <span className="text-teal-400 font-bold">1.2 NTU (Normal)</span></p>
                              <p>&gt; mansar_gastro_count: <span className="text-amber-400 font-bold">14 cases (Elevated)</span></p>
                              <p>&gt; malaria_slide_pos_rate: <span className="text-teal-400 font-bold">0.8% (Low)</span></p>
                              <p>&gt; vaccine_reorder_trigger: <span className="text-slate-400">Zinc tablets Low Stock</span></p>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-[10px] text-slate-400 z-10">
                              <span>Outbreaks checked: 14 mins ago</span>
                              <span className="text-emerald-400 font-bold flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                                Secured
                              </span>
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* Right Bento - Pending Actions */}
                      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                          <Bell className="h-5 w-5 text-teal-600" />
                          Frontline Actions & Alerts
                        </h3>

                        <div className="space-y-3">
                          {notifications.map(not => (
                            <div key={not.id} className="p-3 rounded-lg bg-slate-50 border border-slate-100/80 flex items-start gap-2.5">
                              <span className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${
                                not.type === "Emergency" ? "bg-red-500" :
                                not.type === "ANC Reminder" ? "bg-pink-500" : "bg-teal-500"
                              }`} />
                              <div className="flex-1 space-y-0.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-bold text-slate-500 uppercase">{not.type}</span>
                                  <span className="text-[9px] text-slate-400">{not.timestamp}</span>
                                </div>
                                <h4 className="text-xs font-bold text-slate-900">{not.title}</h4>
                                <p className="text-xs text-slate-600 line-clamp-2">{not.message}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Quick Access Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {[
                        { title: "Register Patient", desc: "Log a new family health record", tab: "patient-dir", color: "border-teal-500/20 hover:bg-teal-50/10", icon: PlusCircle, iconColor: "text-teal-600 bg-teal-50" },
                        { title: "Run AI Screening", desc: "Assess patient symptom urgency", tab: "symptoms", color: "border-indigo-500/20 hover:bg-indigo-50/10", icon: ClipboardList, iconColor: "text-indigo-600 bg-indigo-50" },
                        { title: "Prescription OCR", desc: "Upload and extract prescriptions", tab: "ocr", color: "border-pink-500/20 hover:bg-pink-50/10", icon: Camera, iconColor: "text-pink-600 bg-pink-50" },
                        { title: "Emergency Dispatch", desc: "Call PHC ambulance simulator", tab: "emergency", color: "border-red-500/20 hover:bg-red-50/10", icon: AlertTriangle, iconColor: "text-red-600 bg-red-50" }
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <button
                            key={card.title}
                            onClick={() => setActiveTab(card.tab)}
                            className={`p-4 bg-white rounded-xl border text-left shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between h-32 ${card.color}`}
                          >
                            <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${card.iconColor}`}>
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">{card.title}</h4>
                              <p className="text-xs text-slate-500 mt-1">{card.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                  </div>
                )}

                {/* =========================================================================
                    TAB 2: PATIENT DIRECTORY & REGISTRATION
                    ========================================================================= */}
                {activeTab === "patient-dir" && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Left Panel: Patient Search and list */}
                    <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">Patient Directory</h3>
                          <p className="text-xs text-slate-500">Search and manage consolidated clinical patient logs.</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                            <input
                              type="text"
                              value={patientSearch}
                              onChange={(e) => setPatientSearch(e.target.value)}
                              placeholder="Search by name or village..."
                              className="bg-slate-50 border border-slate-200 rounded-lg text-xs pl-8 pr-3 py-2 w-48 focus:bg-white focus:outline-teal-500 font-medium"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                              <th className="py-3">Patient Name</th>
                              <th className="py-3">Age/Gender</th>
                              <th className="py-3">Village</th>
                              <th className="py-3">Active Status</th>
                              <th className="py-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {filteredPatients.map((p) => (
                              <tr key={p.id} className="hover:bg-slate-50/60 transition-all">
                                <td className="py-3">
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={p.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"}
                                      alt={p.name}
                                      className="h-9 w-9 rounded-full object-cover border border-slate-200"
                                    />
                                    <div>
                                      <p className="text-xs font-bold text-slate-900">{p.name}</p>
                                      <p className="text-[10px] text-slate-400 font-medium">BP: {p.bloodPressure}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 text-xs text-slate-700 font-medium">
                                  {p.age} yrs / {p.gender}
                                </td>
                                <td className="py-3 text-xs text-slate-700 font-medium">
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                    {p.village}
                                  </span>
                                </td>
                                <td className="py-3">
                                  {p.pregnancyStatus?.isPregnant ? (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-50 text-pink-700 border border-pink-200/40">
                                      🤰 Pregnant ({p.pregnancyStatus.riskLevel} Risk)
                                    </span>
                                  ) : p.childStatus?.isChild ? (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/40">
                                      👶 Child (Age {p.age})
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/40">
                                      ✔️ General Active
                                    </span>
                                  )}
                                </td>
                                <td className="py-3 text-right">
                                  <button
                                    onClick={() => {
                                      setSelectedPatientId(p.id);
                                      setActiveTab("patient-profile");
                                    }}
                                    className="text-xs font-bold text-teal-600 hover:text-teal-950 px-2 py-1 bg-teal-50 hover:bg-teal-100 rounded-md transition-all"
                                  >
                                    View Profile
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Right Panel: Patient Registration Form */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                        <PlusCircle className="h-5 w-5 text-teal-600" />
                        Register New Patient
                      </h3>
                      <p className="text-xs text-slate-500">Record a new patient health baseline under sub-centre registry.</p>

                      <form onSubmit={handleRegisterPatient} className="space-y-3.5 text-xs">
                        
                        <div className="space-y-1">
                          <label className="font-bold text-slate-700">Patient Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Enter full name"
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Age (years) *</label>
                            <input
                              type="number"
                              required
                              placeholder="Age"
                              value={regAge}
                              onChange={(e) => setRegAge(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Gender *</label>
                            <select
                              value={regGender}
                              onChange={(e) => setRegGender(e.target.value as any)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                            >
                              <option value="Female">Female</option>
                              <option value="Male">Male</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Village Location *</label>
                            <select
                              value={regVillage}
                              onChange={(e) => setRegVillage(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                            >
                              {VILLAGES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Weight (kg) *</label>
                            <input
                              type="number"
                              required
                              placeholder="Weight"
                              value={regWeight}
                              onChange={(e) => setRegWeight(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Height (cm) *</label>
                            <input
                              type="number"
                              required
                              placeholder="Height"
                              value={regHeight}
                              onChange={(e) => setRegHeight(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Blood Pressure</label>
                            <input
                              type="text"
                              placeholder="120/80 mmHg"
                              value={regBp}
                              onChange={(e) => setRegBp(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-slate-700">Medical History (comma separated)</label>
                          <input
                            type="text"
                            placeholder="e.g. Hypertension, Anemia"
                            value={regHistory}
                            onChange={(e) => setRegHistory(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-slate-700">Allergies (comma separated)</label>
                          <input
                            type="text"
                            placeholder="e.g. Penicillin"
                            value={regAllergies}
                            onChange={(e) => setRegAllergies(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-teal-500 font-medium"
                          />
                        </div>

                        <div className="flex items-center gap-2 py-1.5">
                          <input
                            type="checkbox"
                            id="regIsPregnant"
                            checked={regIsPregnant}
                            onChange={(e) => setRegIsPregnant(e.target.checked)}
                            className="h-4 w-4 rounded text-teal-600 focus:ring-teal-500"
                          />
                          <label htmlFor="regIsPregnant" className="font-bold text-slate-800">
                            Is Patient Currently Pregnant?
                          </label>
                        </div>

                        {regIsPregnant && (
                          <div className="p-3 bg-pink-50/50 rounded-lg border border-pink-100/60 space-y-2">
                            <label className="font-bold text-slate-700">Last Menstrual Period (LMP) Date *</label>
                            <input
                              type="date"
                              required={regIsPregnant}
                              value={regLmp}
                              onChange={(e) => setRegLmp(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:outline-pink-500 font-medium"
                            />
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold transition-all shadow-md shadow-teal-600/10"
                        >
                          {isSubmitting ? "Saving..." : "Create Digital Profile"}
                        </button>
                      </form>
                    </div>

                  </div>
                )}

                {/* =========================================================================
                    TAB 3: PATIENT PROFILE DETAIL (Comprehensive View)
                    ========================================================================= */}
                {activeTab === "patient-profile" && activePatient && (
                  <div className="space-y-6">
                    
                    {/* Header profile brief */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={activePatient.photo || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"}
                          alt={activePatient.name}
                          className="h-20 w-20 rounded-xl object-cover border border-slate-200 shadow-xs"
                        />
                        <div>
                          <h2 className="text-xl font-extrabold text-slate-900">{activePatient.name}</h2>
                          <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
                            <MapPin className="h-3.5 w-3.5" />
                            Village: {activePatient.village}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                              Age: {activePatient.age}
                            </span>
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                              Gender: {activePatient.gender}
                            </span>
                            {activePatient.pregnancyStatus?.isPregnant && (
                              <span className="text-[10px] font-bold bg-pink-100 text-pink-700 px-2.5 py-0.5 rounded-full">
                                Pregnant ({activePatient.pregnancyStatus.gestationalWeeks} Weeks)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Select active patient selector */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-semibold">Select Profile:</span>
                        <select
                          value={selectedPatientId}
                          onChange={(e) => setSelectedPatientId(e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg text-xs px-3 py-1.5 font-bold shadow-2xs"
                        >
                          {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Left Column: Vitals and medical history summary */}
                      <div className="space-y-6">
                        
                        {/* Vitals baseline Card */}
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2">
                            <Activity className="h-4 w-4 text-teal-600" />
                            Active Clinical Vitals
                          </h3>
                          <div className="grid grid-cols-2 gap-3.5">
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Blood Pressure</span>
                              <span className="text-sm font-black text-slate-900 block mt-1">{activePatient.bloodPressure}</span>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Blood Glucose</span>
                              <span className="text-sm font-black text-slate-900 block mt-1">{activePatient.bloodSugar}</span>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Weight (kg)</span>
                              <span className="text-sm font-black text-slate-900 block mt-1">{activePatient.weight} kg</span>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Height (cm)</span>
                              <span className="text-sm font-black text-slate-900 block mt-1">{activePatient.height} cm</span>
                            </div>
                          </div>
                        </div>

                        {/* Background Allergy flags */}
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2">
                            <ShieldAlert className="h-4 w-4 text-red-600" />
                            Allergies & Warnings
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {activePatient.allergies.length > 0 ? (
                              activePatient.allergies.map(a => (
                                <span key={a} className="text-xs font-bold px-2.5 py-1 rounded bg-red-50 text-red-700 border border-red-200/40">
                                  ⚠️ {a}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-500 italic">No allergen hazards reported.</span>
                            )}
                          </div>
                        </div>

                        {/* Medical History */}
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-3">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2">
                            Medical History & Comorbidities
                          </h3>
                          <ul className="space-y-1.5 text-xs text-slate-700">
                            {activePatient.medicalHistory.map((h, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-teal-600 font-bold mt-0.5">•</span>
                                <span className="font-medium">{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>

                      {/* Right 2 Columns: Clinicians Notes and AI clinical intelligence card */}
                      <div className="lg:col-span-2 space-y-6">
                        
                        {/* AI Autonomous summary (clinical safety analysis) */}
                        <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-xl p-5 shadow-md relative overflow-hidden space-y-3">
                          <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="h-8 w-8 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400">
                                <Activity className="h-4 w-4 stroke-[2.5]" />
                              </span>
                              <h3 className="text-sm font-bold uppercase tracking-wider text-teal-300">Autonomous AI Summary</h3>
                            </div>
                            <span className="text-[10px] font-mono bg-white/10 text-teal-300 px-2 py-0.5 rounded-full uppercase">Vertex Grounded</span>
                          </div>
                          
                          <p className="text-xs leading-relaxed text-slate-200 font-medium">
                            {activePatient.aiSummary || "Digital summary processing in background..."}
                          </p>

                          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-slate-400">
                            <span>Clinical Model: gemini-3.5-flash</span>
                            <span className="text-teal-300 flex items-center gap-1 font-bold">
                              <Check className="h-3 w-3 stroke-[3]" /> Primary Care Safety Audited
                            </span>
                          </div>
                        </div>

                        {/* Current Active Medicines */}
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-3">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2">
                            <ClipboardList className="h-4.5 w-4.5 text-teal-600" />
                            Active Prescriptions & Medicines
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {activePatient.currentMedicines.map((med, idx) => (
                              <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                                <span className="h-6 w-6 rounded bg-teal-100 text-teal-700 text-xs flex items-center justify-center mt-0.5">💊</span>
                                <div className="text-xs">
                                  <p className="font-bold text-slate-900">{med}</p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">Logged: Dr. Alok Sen</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Chronological Medical Records Archive */}
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2">
                            Chronological Records & Uploads
                          </h3>
                          <div className="space-y-3">
                            {records.filter(r => r.patientId === activePatient.id).map(rec => (
                              <div key={rec.id} className="p-3.5 rounded-lg border border-slate-100 hover:bg-slate-50 transition-all flex items-start justify-between gap-4">
                                <div className="flex items-start gap-3">
                                  <div className="h-9 w-9 rounded bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs">
                                    <FileText className="h-5 w-5" />
                                  </div>
                                  <div className="text-xs space-y-0.5">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-slate-900">{rec.recordType}</span>
                                      <span className="text-[9px] text-slate-400">{rec.date}</span>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed font-medium">{rec.summary}</p>
                                    
                                    {/* Extracted JSON specs */}
                                    {rec.extractedData?.medicines && (
                                      <div className="mt-2 text-[10px] text-slate-500 font-mono bg-slate-100 p-2 rounded-md space-y-1 border border-slate-200/40">
                                        <p className="font-bold text-[9px] text-slate-600 uppercase">Extracted Prescriptions:</p>
                                        {rec.extractedData.medicines.map((m: any, mIdx: number) => (
                                          <p key={mIdx}>&gt; {m.name} ({m.dosage}) - {m.frequency}</p>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                <div className="text-right flex flex-col justify-between h-12">
                                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                    rec.status === "Verified" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-amber-50 text-amber-700 border border-amber-100"
                                  }`}>
                                    {rec.status}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-medium">By: {rec.doctorName}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                {/* =========================================================================
                    TAB 4: SYMPTOM SCREENING AGENT (Triage & Diagnosis)
                    ========================================================================= */}
                {activeTab === "symptoms" && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Left Panel: Symptoms check multi selection */}
                    <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                          <ClipboardList className="h-5 w-5 text-teal-600" />
                          Symptom Screening
                        </h3>
                        <p className="text-xs text-slate-500">Log clinical symptom coordinates for structured AI triage screening.</p>
                      </div>

                      <div className="space-y-4 text-xs">
                        
                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 block">General Vitals</span>
                          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100/60">
                            <p className="font-bold text-slate-900">{activePatient?.name || "No patient selected"}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">Village: {activePatient?.village || "Pipri"}</p>
                          </div>
                        </div>

                        {/* Symptoms selectors */}
                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 block">Select Active Symptoms</span>
                          <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-1">
                            {[
                              "High-grade Fever", "Severe Headache", "Nausea & Vomiting", "Severe Abdominal Pain",
                              "Acute Diarrhea / Loose stools", "Persistent Dry Cough", "Shortness of Breath",
                              "Generalized Body aches", "Chest constriction", "Obstetric bleeding", "Pediatric convulsions"
                            ].map((sym) => (
                              <button
                                key={sym}
                                onClick={() => toggleSymptom(sym)}
                                className={`w-full text-left p-2 rounded-lg border transition-all flex items-center justify-between font-medium ${
                                  checkedSymptoms.includes(sym)
                                    ? "bg-teal-50 border-teal-500 text-teal-900 font-bold"
                                    : "bg-slate-50/50 border-slate-200 text-slate-600"
                                }`}
                              >
                                {sym}
                                {checkedSymptoms.includes(sym) && <CheckCircle className="h-4 w-4 text-teal-600" />}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Duration</label>
                            <select
                              value={symptomDuration}
                              onChange={(e) => setSymptomDuration(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium"
                            >
                              <option value="1 day">1 day</option>
                              <option value="2 days">2 days</option>
                              <option value="3 days">3 days</option>
                              <option value="5 days">5 days</option>
                              <option value="1 week">1 week</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Subjective Severity</label>
                            <select
                              value={symptomSeverity}
                              onChange={(e) => setSymptomSeverity(e.target.value as any)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium"
                            >
                              <option value="Mild">Mild</option>
                              <option value="Moderate">Moderate</option>
                              <option value="Severe">Severe</option>
                              <option value="Critical">Critical</option>
                            </select>
                          </div>
                        </div>

                        <button
                          onClick={handleRunSymptomCheck}
                          disabled={isSubmitting}
                          className="w-full py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold transition-all shadow-md shadow-teal-600/10"
                        >
                          {isSubmitting ? "Processing Triage..." : "Run AI Triage Analysis"}
                        </button>

                      </div>
                    </div>

                    {/* Right Panel: Triage screening response logs */}
                    <div className="lg:col-span-2 space-y-6">
                      
                      {screeningResult ? (
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-5">
                          
                          {/* Alert level header */}
                          <div className={`p-4 rounded-xl flex items-center justify-between border ${
                            screeningResult.analysis.urgency === "Emergency" 
                              ? "bg-red-50 border-red-200 text-red-900" 
                              : "bg-teal-50 border-teal-200 text-teal-900"
                          }`}>
                            <div className="flex items-center gap-3">
                              <span className={`h-10 w-10 rounded-lg flex items-center justify-center text-white ${
                                screeningResult.analysis.urgency === "Emergency" ? "bg-red-600" : "bg-teal-600"
                              }`}>
                                <AlertTriangle className="h-5 w-5 stroke-[2]" />
                              </span>
                              <div>
                                <h4 className="text-sm font-extrabold uppercase tracking-wider">Triage Level: {screeningResult.analysis.urgency}</h4>
                                <p className="text-xs">Identified based on clinical symptom combination.</p>
                              </div>
                            </div>
                            <span className="text-xs font-bold bg-white px-3 py-1 rounded-full shadow-2xs">
                              {screeningResult.analysis.urgency === "Emergency" ? "🚨 Dispatch Active" : "✔️ Safe Clinic"}
                            </span>
                          </div>

                          {/* Suspected conditions list */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Suspected Diagnostics</h4>
                            <div className="space-y-2.5">
                              {screeningResult.analysis.suspectedConditions.map((cond, idx) => (
                                <div key={idx} className="p-3.5 rounded-lg border border-slate-100 hover:bg-slate-50 transition-all flex items-start justify-between gap-4">
                                  <div className="text-xs space-y-0.5">
                                    <p className="font-bold text-slate-950">{cond.condition}</p>
                                    <p className="text-slate-600 font-medium">{cond.description}</p>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md">
                                      {Math.round(cond.probability * 100)}% Match
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Red alert flags */}
                          {screeningResult.analysis.dangerFlags?.length > 0 && (
                            <div className="space-y-2">
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Maternal / Pediatric Danger Signs</h4>
                              <div className="flex flex-wrap gap-2">
                                {screeningResult.analysis.dangerFlags.map((flag, idx) => (
                                  <span key={idx} className="text-xs font-bold px-2.5 py-1 rounded bg-red-50 text-red-700 border border-red-200/40">
                                    ⚠️ {flag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Recommended steps */}
                          <div className="space-y-2.5">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Next Steps & Referral Guidance</h4>
                            <ul className="space-y-2 text-xs text-slate-700 font-medium">
                              {screeningResult.analysis.recommendedNextSteps.map((step, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 p-2 bg-slate-50 rounded-lg border border-slate-100/60">
                                  <Check className="h-4.5 w-4.5 text-emerald-600 stroke-[3.5] bg-emerald-50 rounded p-0.5 mt-0.5 shrink-0" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* OTC safe formulations list */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Standard Rural OTC Formulary Options</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                              {screeningResult.analysis.otcMedicines.map((otc, idx) => (
                                <div key={idx} className="p-3 rounded-lg border border-slate-100 bg-slate-50/50 flex items-start gap-2.5">
                                  <span className="text-sm">💊</span>
                                  <div className="text-xs">
                                    <p className="font-bold text-slate-900">{otc.name}</p>
                                    <p className="text-slate-600 font-medium mt-0.5">Dose: {otc.dosage}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5">Reason: {otc.purpose}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      ) : (
                        <div className="bg-white rounded-xl border border-slate-200/80 p-10 shadow-xs flex flex-col items-center justify-center gap-4 text-center">
                          <ClipboardList className="h-16 w-16 text-slate-300 stroke-[1.2]" />
                          <div>
                            <h4 className="text-base font-bold text-slate-900">Awaiting Clinical Symptoms</h4>
                            <p className="text-xs text-slate-500 max-w-sm mt-1">Select the patient, tick current symptoms on the left panel, and trigger AI Triage to construct the preliminary report.</p>
                          </div>
                        </div>
                      )}

                    </div>

                  </div>
                )}

                {/* =========================================================================
                    TAB 5: MULTI-AGENT CHAT ASSISTANT (Bilingual Expert)
                    ========================================================================= */}
                {activeTab === "chat" && (
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    
                    {/* Left Column: Sub-agent selector rail */}
                    <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col gap-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-1">Clinical Agents</div>
                      
                      {AGENTS.map((agent) => (
                        <button
                          key={agent.id}
                          onClick={() => {
                            setSelectedAgent(agent);
                            setChatMessages([
                              { sender: 'agent', text: `Namaste! I am the GramHealth ${agent.name}. ${agent.description} What clinical questions can I clarify for you today?`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
                            ]);
                          }}
                          className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-start gap-2.5 ${
                            selectedAgent.id === agent.id
                              ? "bg-teal-50 border-teal-500 text-teal-900 font-semibold shadow-2xs"
                              : "bg-slate-50/50 border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className="text-xl mt-0.5">{agent.avatar}</span>
                          <div className="text-xs leading-normal">
                            <p className="font-bold text-slate-900">{agent.name}</p>
                            <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{agent.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Right Column: Chat container with Language Selection & Voice */}
                    <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col h-[520px]">
                      
                      {/* Active Agent Banner */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{selectedAgent.avatar}</span>
                          <div>
                            <h3 className="text-sm font-extrabold text-slate-950">{selectedAgent.name}</h3>
                            <p className="text-[10px] text-slate-500 font-medium">Responsibilities: {selectedAgent.responsibilities.slice(0, 2).join(", ")}...</p>
                          </div>
                        </div>

                        {/* Language Selector */}
                        <div className="flex items-center gap-1.5">
                          <Languages className="h-4 w-4 text-slate-400" />
                          <select
                            value={chatLanguage}
                            onChange={(e) => setChatLanguage(e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold px-2.5 py-1"
                          >
                            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
                          </select>
                        </div>
                      </div>

                      {/* Chat Messages Log */}
                      <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 mb-4 scrollbar-thin">
                        {chatMessages.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`flex flex-col max-w-[85%] ${
                              msg.sender === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                            }`}
                          >
                            <div className={`p-3 rounded-xl text-xs font-medium leading-relaxed shadow-3xs ${
                              msg.sender === 'user'
                                ? "bg-teal-600 text-white rounded-tr-none"
                                : "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/30"
                            }`}>
                              {msg.text}
                            </div>
                            
                            <div className="flex items-center gap-1.5 mt-1 text-[9px] text-slate-400">
                              <span>{msg.timestamp}</span>
                              {msg.sender === 'agent' && (
                                <button
                                  onClick={() => speakTextSim(`text-${idx}`, msg.text)}
                                  className="text-teal-600 hover:text-teal-900 font-bold flex items-center gap-0.5"
                                >
                                  <Volume2 className="h-3 w-3" />
                                  {ttsPlayingId === `text-${idx}` ? "Stop" : "Speak"}
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Message Input with Simulated speech recording */}
                      <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                        <button
                          onClick={startSTTRecordSim}
                          className={`h-9 w-9 rounded-lg flex items-center justify-center border transition-all ${
                            sttRecording 
                              ? "bg-red-500 border-red-500 text-white animate-pulse" 
                              : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                          }`}
                          title="Bilingual Voice Input Simulation"
                        >
                          <Mic className="h-4 w-4" />
                        </button>

                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder={`Ask about ${selectedAgent.name.split(" ")[0]} (supporting ${chatLanguage})...`}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-lg text-xs p-2.5 focus:bg-white focus:outline-teal-500 font-medium"
                        />

                        <button
                          onClick={handleSendMessage}
                          disabled={isSubmitting}
                          className="h-9 px-4 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Send</span>
                        </button>
                      </div>

                    </div>

                  </div>
                )}

                {/* =========================================================================
                    TAB 6: MATERNAL CARE TIMELINE (Pregnancy tracker)
                    ========================================================================= */}
                {activeTab === "maternal" && activePatient && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <Heart className="h-5 w-5 text-pink-600" />
                          Maternal Timeline & Gestational Milestones
                        </h2>
                        <p className="text-xs text-slate-500">Antenatal care registries, risk indexes, and delivery planning checklists.</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-semibold font-mono">Patient:</span>
                        <select
                          value={selectedPatientId}
                          onChange={(e) => setSelectedPatientId(e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg text-xs px-2.5 py-1 font-bold"
                        >
                          {patients.filter(p => p.pregnancyStatus?.isPregnant).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </div>
                    </div>

                    {activePatient.pregnancyStatus ? (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Pregnancy Timeline Progress bar Card */}
                        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-5">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Gestational Timeline</h3>
                            <span className="text-xs font-bold text-pink-700 bg-pink-50 border border-pink-100 px-3 py-1 rounded-full">
                              Week {activePatient.pregnancyStatus.gestationalWeeks} Gestation
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs text-slate-500 font-medium">
                              <span>LMP: {activePatient.pregnancyStatus.lastMenstrualPeriodDate}</span>
                              <span className="font-bold text-pink-600">EDD: {activePatient.pregnancyStatus.expectedDeliveryDate}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200/30">
                              <div 
                                className="bg-pink-500 h-full rounded-full transition-all"
                                style={{ width: `${(activePatient.pregnancyStatus.gestationalWeeks / 40) * 100}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                              <span>Trimester 1</span>
                              <span>Trimester 2</span>
                              <span>Trimester 3</span>
                              <span>Term (40w)</span>
                            </div>
                          </div>

                          {/* ANC Checklist milestones */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Antenatal Care (ANC) Visits Checklist</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {[
                                { name: "ANC 1 (Before 12 Weeks)", completed: activePatient.pregnancyStatus.ancVisitsCompleted >= 1, desc: "Baseline registration, hemoglobin check, first TT dose." },
                                { name: "ANC 2 (14 - 26 Weeks)", completed: activePatient.pregnancyStatus.ancVisitsCompleted >= 2, desc: "Fetal heart rate tracking, second TT dose, IFA prescription." },
                                { name: "ANC 3 (28 - 34 Weeks)", completed: activePatient.pregnancyStatus.ancVisitsCompleted >= 3, desc: "Blood pressure screening, gestational diabetes check." },
                                { name: "ANC 4 (36+ Weeks)", completed: activePatient.pregnancyStatus.ancVisitsCompleted >= 4, desc: "Institutional delivery planning, fetal position audit." }
                              ].map((anc, idx) => (
                                <div key={idx} className={`p-3 rounded-lg border flex items-start gap-3 transition-all ${
                                  anc.completed ? "bg-pink-50/20 border-pink-200/50" : "bg-slate-50/60 border-slate-200/60"
                                }`}>
                                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-xs mt-0.5 font-bold ${
                                    anc.completed ? "bg-pink-500 text-white" : "bg-slate-200 text-slate-500"
                                  }`}>
                                    {anc.completed ? "✓" : idx + 1}
                                  </span>
                                  <div className="text-xs leading-normal">
                                    <p className={`font-bold ${anc.completed ? "text-slate-900" : "text-slate-500"}`}>{anc.name}</p>
                                    <p className="text-[10px] text-slate-500 mt-0.5">{anc.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>

                        {/* Right Panel: Prenatal nutrition charts and danger alerts */}
                        <div className="space-y-6">
                          
                          {/* Risk gauge */}
                          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Maternal Risk Assessment</h3>
                            <div className="flex items-center gap-4">
                              <div className={`h-14 w-14 rounded-full flex items-center justify-center text-sm font-black border-4 ${
                                activePatient.pregnancyStatus.riskLevel === "High" ? "border-red-500 text-red-700 bg-red-50" :
                                activePatient.pregnancyStatus.riskLevel === "Medium" ? "border-amber-500 text-amber-700 bg-amber-50" : "border-emerald-500 text-emerald-700 bg-emerald-50"
                              }`}>
                                {activePatient.pregnancyStatus.riskLevel}
                              </div>
                              <div className="text-xs">
                                <p className="font-bold text-slate-900">Gestational Risk Indicator</p>
                                <p className="text-slate-500 mt-1">Based on hemoglobin, maternal blood pressure, and age.</p>
                              </div>
                            </div>
                          </div>

                          {/* Prenatal Nutrition */}
                          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-3">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">AI Diet & Nutrition Directives</h3>
                            <ul className="space-y-2 text-xs text-slate-700 font-medium">
                              {activePatient.pregnancyStatus.nutritionPlan?.map((plan, idx) => (
                                <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2 rounded-md border border-slate-100">
                                  <span className="text-teal-600 font-black">•</span>
                                  <span>{plan}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                        </div>

                      </div>
                    ) : (
                      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
                        Please select a maternal patient with active pregnancy status to browse milestones.
                      </div>
                    )}
                  </div>
                )}

                {/* =========================================================================
                    TAB 7: CHILD HEALTH TRACKER (Immunizations & Growth Tracks)
                    ========================================================================= */}
                {activeTab === "child" && activePatient && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <Award className="h-5 w-5 text-amber-600" />
                          Child Health Tracker & Immunizations
                        </h2>
                        <p className="text-xs text-slate-500">Pediatric vaccine tracking, weight charts, and developmental milestones.</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-semibold font-mono">Child Patient:</span>
                        <select
                          value={selectedPatientId}
                          onChange={(e) => setSelectedPatientId(e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg text-xs px-2.5 py-1 font-bold"
                        >
                          {patients.filter(p => p.childStatus?.isChild).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </div>
                    </div>

                    {activePatient.childStatus ? (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Pediatric growth charts */}
                        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Height / Weight Growth Track</h3>
                          <p className="text-xs text-slate-500">Chronological anthropometrics plotted against WHO z-scores.</p>
                          
                          <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={activePatient.childStatus.growthMetrics}>
                                <defs>
                                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} />
                                <YAxis stroke="#94a3b8" fontSize={10} />
                                <Tooltip />
                                <Area type="monotone" dataKey="weight" stroke="#f59e0b" fillOpacity={1} fill="url(#colorWeight)" name="Weight (kg)" strokeWidth={2.5} />
                                <Area type="monotone" dataKey="height" stroke="#10b981" fillOpacity={0} name="Height (cm)" strokeWidth={1.5} />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        {/* Vaccine Calendar checklist */}
                        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Immunization Schedule</h3>
                          
                          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                            {activePatient.childStatus.immunizationStatus?.map((vac, idx) => (
                              <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50/50">
                                <div className="text-xs">
                                  <p className="font-bold text-slate-900">{vac.vaccine}</p>
                                  <p className="text-[10px] text-slate-400">Scheduled/Given: {vac.date}</p>
                                </div>
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                  vac.status === "Given" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                                  vac.status === "Overdue" ? "bg-red-50 text-red-700 border border-red-100" : "bg-blue-50 text-blue-700 border border-blue-100"
                                }`}>
                                  {vac.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    ) : (
                      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
                        Please select a pediatric patient with active child status to track vaccinations.
                      </div>
                    )}
                  </div>
                )}

                {/* =========================================================================
                    TAB 8: LAB REPORT & PRESCRIPTION OCR SCANNER (Gemini Vision)
                    ========================================================================= */}
                {activeTab === "ocr" && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <Camera className="h-5 w-5 text-teal-600" />
                          Clinical OCR & Prescription Scanner
                        </h2>
                        <p className="text-xs text-slate-500">Convert clinical logs, vaccine cards, and prescriptions into digital patient metrics using Gemini Vision.</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-semibold font-mono">Link Patient:</span>
                        <select
                          value={selectedPatientId}
                          onChange={(e) => setSelectedPatientId(e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg text-xs px-2.5 py-1 font-bold shadow-2xs"
                        >
                          {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Document Snapshot input */}
                      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Snapshot Input Portal</h3>
                        
                        <div className="space-y-3.5 text-xs">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Document Classification</label>
                            <select
                              value={ocrRecordType}
                              onChange={(e) => setOcrRecordType(e.target.value as any)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium"
                            >
                              <option value="Prescription">Prescription Slip</option>
                              <option value="Lab Report">Lab Diagnostic Report</option>
                              <option value="Vaccination Card">MCP Vaccination Card</option>
                            </select>
                          </div>

                          {/* Image Box */}
                          <div className="w-full border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-3 relative overflow-hidden bg-slate-50/50 min-h-60">
                            {ocrPreviewImage ? (
                              <div className="absolute inset-0">
                                <img
                                  src={ocrPreviewImage}
                                  alt="Preview Document"
                                  className="h-full w-full object-cover"
                                />
                                <button
                                  onClick={() => setOcrPreviewImage(null)}
                                  className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
                                >
                                  ✕
                                </button>
                              </div>
                            ) : (
                              <>
                                <Upload className="h-10 w-10 text-slate-300 stroke-[1.5]" />
                                <div>
                                  <p className="font-bold text-slate-800">No Document Selected</p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">Accepts clinical prescriptions, lab results in JPEG/PNG.</p>
                                </div>
                              </>
                            )}
                          </div>

                          {/* Camera / Upload buttons */}
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              onClick={handleSimulatedCameraShot}
                              className="py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Camera className="h-4 w-4" />
                              Take Snapshot
                            </button>
                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className="py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Upload className="h-4 w-4" />
                              Upload File
                            </button>
                            <input
                              type="file"
                              ref={fileInputRef}
                              onChange={handleOcrFileSelect}
                              accept="image/*"
                              className="hidden"
                            />
                          </div>

                          <button
                            onClick={handleRunOcrExtraction}
                            disabled={ocrScanning}
                            className="w-full py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold transition-all shadow-md shadow-teal-600/10"
                          >
                            {ocrScanning ? "Extracting Clinical Parameters..." : "Run AI OCR Extraction"}
                          </button>

                        </div>
                      </div>

                      {/* Right Panel: How it works descriptions */}
                      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">How Clinical OCR Enhances Rural Care</h3>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-600">
                          
                          <div className="space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <h4 className="font-bold text-slate-900 flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-teal-500" />
                              Zero Manual Transcription
                            </h4>
                            <p>Frontline ASHA workers can instantly snap photos of prescriptions at patient homes. Gemini parses medication schedules and uploads them direct to profile fields.</p>
                          </div>

                          <div className="space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <h4 className="font-bold text-slate-900 flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-teal-500" />
                              Synchronized Vitals Log
                            </h4>
                            <p>Values for blood sugar, HbA1c, and hemoglobin levels found in lab printouts automatically synchronize into chronological medical logs for active alert analysis.</p>
                          </div>

                        </div>

                        {/* Recent extracts review log */}
                        <div className="space-y-3 pt-2">
                          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Recent Extracted Records</h4>
                          <div className="space-y-2.5">
                            {records.slice(0, 2).map((rec) => (
                              <div key={rec.id} className="p-3.5 rounded-lg border border-slate-100 flex items-start justify-between">
                                <div className="text-xs">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-slate-950">{rec.recordType}</span>
                                    <span className="text-[10px] text-slate-400">Patient: {rec.patientName}</span>
                                  </div>
                                  <p className="text-slate-600 font-medium mt-0.5">{rec.summary}</p>
                                </div>
                                <span className="bg-emerald-50 text-emerald-800 font-bold border border-emerald-100 text-[10px] px-2.5 py-0.5 rounded-full">
                                  {rec.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                {/* =========================================================================
                    TAB 9: EMERGENCY DISPATCH COMMAND
                    ========================================================================= */}
                {activeTab === "emergency" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                          Emergency Response Command
                        </h2>
                        <p className="text-xs text-slate-500">Live ambulance tracking, distress broad-channels, and Primary Health Centre routing.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Left: Dispatch Request Form */}
                      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2">
                          <PhoneCall className="h-4.5 w-4.5 text-red-600 animate-pulse" />
                          Dispatch Ambulance
                        </h3>

                        <form onSubmit={handleDispatchEmergency} className="space-y-3.5 text-xs">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Patient Name *</label>
                            <input
                              type="text"
                              required
                              placeholder="Patient name"
                              value={emgName}
                              onChange={(e) => setRegName(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-red-500 font-medium"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="font-bold text-slate-700">Village *</label>
                              <select
                                value={emgVillage}
                                onChange={(e) => setEmgVillage(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium"
                              >
                                {VILLAGES.map(v => <option key={v} value={v}>{v}</option>)}
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="font-bold text-slate-700">Severity *</label>
                              <select
                                value={emgSeverity}
                                onChange={(e) => setEmgSeverity(e.target.value as any)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium"
                              >
                                <option value="Critical">Critical (Immediate)</option>
                                <option value="Severe">Severe (Urgent)</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Symptoms & Diagnosis *</label>
                            <textarea
                              required
                              rows={3}
                              placeholder="Describe postpartum bleeding, severe abdominal pain, chest pain, or trauma..."
                              value={emgSymptoms}
                              onChange={(e) => setEmgSymptoms(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:bg-white focus:outline-red-500 font-medium"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition-all shadow-md shadow-red-600/10 uppercase tracking-wide text-xs"
                          >
                            {isSubmitting ? "Dispatching..." : "Broadcast Distress & Dispatch"}
                          </button>
                        </form>
                      </div>

                      {/* Right Panel: Active Case Tracker & Map Simulator */}
                      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Active Dispatches & GPS Locks</h3>
                        
                        <div className="space-y-3">
                          {emergencies.map((emg) => (
                            <div key={emg.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="space-y-1 text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-slate-950 text-sm">{emg.patientName}</span>
                                  <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md uppercase">{emg.ambulanceId}</span>
                                </div>
                                <p className="text-slate-600 font-medium"><span className="font-bold text-slate-800">Village:</span> {emg.village} | <span className="font-bold text-slate-800">Symptoms:</span> {emg.symptoms}</p>
                                <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5" /> GPS Routing Target: {emg.targetHospital}
                                </p>
                              </div>

                              <div className="flex sm:flex-col items-end justify-between sm:justify-start h-12">
                                <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                                  emg.status === "Dispatched" ? "bg-red-50 text-red-700 border border-red-200 animate-pulse" :
                                  emg.status === "On Route" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                }`}>
                                  ● {emg.status}
                                </span>
                                <span className="text-[10px] text-slate-400 font-medium mt-1">Dispatched: Just now</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* =========================================================================
                    TAB 10: ANALYTICS OUTBREAK SURVEILLANCE
                    ========================================================================= */}
                {activeTab === "analytics" && analyticsData && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <BarChart2 className="h-5 w-5 text-teal-600" />
                          Surveillance & Public Health Analytics
                        </h2>
                        <p className="text-xs text-slate-500">Live outbreak tracking charts, immunization coverage indexes, and medicine stock checklists.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      
                      {/* Disease outbreaks area chart */}
                      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Outbreak Outbreak Trend Tracker</h3>
                        <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={analyticsData.diseaseTrends}>
                              <defs>
                                <linearGradient id="colorDiarrhea" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                              <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} />
                              <YAxis stroke="#94a3b8" fontSize={10} />
                              <Tooltip />
                              <Area type="monotone" dataKey="diarrhea" stroke="#ef4444" fillOpacity={1} fill="url(#colorDiarrhea)" name="Diarrhea cases" strokeWidth={2.5} />
                              <Area type="monotone" dataKey="malaria" stroke="#f59e0b" fillOpacity={0} name="Malaria cases" strokeWidth={1.5} />
                              <Area type="monotone" dataKey="dengue" stroke="#3b82f6" fillOpacity={0} name="Dengue cases" strokeWidth={1.5} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Vaccine coverage indexes */}
                      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Immunization Coverage Index</h3>
                        <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analyticsData.immunizationCoverage}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                              <XAxis dataKey="vaccine" stroke="#94a3b8" fontSize={9} />
                              <YAxis stroke="#94a3b8" fontSize={10} />
                              <Tooltip />
                              <Bar dataKey="percentage" fill="#0d9488" radius={[4, 4, 0, 0]} name="Coverage Index (%)">
                                {analyticsData.immunizationCoverage.map((entry: any, index: number) => (
                                  <Cell key={`cell-${index}`} fill={entry.percentage > 90 ? "#0d9488" : "#f59e0b"} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                    </div>

                    {/* Pharmacy stock index */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Pharmacy Stocks & Reorder Indices</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 text-xs">
                        {analyticsData.medicineStock.map((med: any) => (
                          <div key={med.name} className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1">
                            <p className="font-bold text-slate-900 line-clamp-1">{med.name}</p>
                            <p className="text-slate-500 font-medium">Stock: <span className="font-extrabold text-slate-950">{med.availableStock}</span> / {med.requiredStock}</p>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${
                              med.status === "In Stock" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-amber-50 text-amber-700 border border-amber-100"
                            }`}>
                              {med.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* =========================================================================
                    TAB 11: AUDITS, CONSENT & SECURITY (HIPAA inspired traces)
                    ========================================================================= */}
                {activeTab === "audits" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <Shield className="h-5 w-5 text-teal-600" />
                          Clinical Audits & Security
                        </h2>
                        <p className="text-xs text-slate-500">Access monitoring logs, privacy policy checks, and HIPAA audit traces.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Privacy policies guidelines */}
                      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2">
                          Privacy & Patient Consent
                        </h3>
                        <div className="text-xs leading-relaxed text-slate-600 space-y-3.5">
                          
                          <div className="space-y-1.5">
                            <p className="font-bold text-slate-900 flex items-center gap-1">
                              <CheckCircle className="h-4.5 w-4.5 text-teal-600" />
                              Explicit Patient Consent
                            </p>
                            <p>All photo, camera scan, and vocal recording inputs are captured only after explicit verbal or fingerprint consent is registered by the supervising ASHA worker.</p>
                          </div>

                          <div className="space-y-1.5">
                            <p className="font-bold text-slate-900 flex items-center gap-1">
                              <CheckCircle className="h-4.5 w-4.5 text-teal-600" />
                              Immutable Access Logs
                            </p>
                            <p>Every profile entry, prescription check, or clinical OCR extract registers a cryptographic signature matching the accessing user's ID.</p>
                          </div>

                        </div>
                      </div>

                      {/* Chronological Audit Trails list */}
                      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Access Monitoring Logs</h3>
                        
                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                          {auditTrail.map((log) => (
                            <div key={log.id} className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px]">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-slate-950 uppercase">{log.action}</span>
                                  <span className="text-[9px] text-slate-400">{log.timestamp}</span>
                                </div>
                                <p className="text-slate-600">{log.details}</p>
                                <p className="text-[9px] text-slate-400">Operator: {log.userName} ({log.userRole})</p>
                              </div>
                              <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                                {log.ipAddress}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          )}
        </main>

      </div>
    </div>
  );
}
