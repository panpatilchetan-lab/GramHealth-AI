/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  HeartPulse, Activity, Users, User, Send, ShieldAlert, BarChart2, 
  Shield, Settings, Bell, ChevronRight, LogOut, Sparkles, Menu, X, 
  Globe, Smartphone, Check, Clock, AlertTriangle, HelpCircle, RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { Patient, MedicalRecord, EmergencyCase, Appointment, AuditLog, Role } from "./types";
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import OnboardingWizard from "./components/OnboardingWizard";
import DashboardOverview from "./components/DashboardOverview";
import PatientManagement from "./components/PatientManagement";
import PremiumPatientProfile from "./components/PremiumPatientProfile";
import AdvancedChatAssist from "./components/AdvancedChatAssist";
import EmergencyDashboard from "./components/EmergencyDashboard";
import EnterpriseAnalytics from "./components/EnterpriseAnalytics";
import AdminPanel from "./components/AdminPanel";
import SettingsPanel from "./components/SettingsPanel";

export default function App() {
  // --- Master App States ---
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  
  // --- Active Session User ---
  const [currentUser, setCurrentUser] = useState<any>({
    id: "u-1",
    name: "Rani Shinde",
    email: "asha@gramhealth.ai",
    role: "ASHA Worker" as Role,
    village: "Pipri",
    facility: "Pipri Sub-Centre",
    phone: "+91 88888 77777"
  });

  // --- Real-time Clinical Data ---
  const [patients, setPatients] = useState<Patient[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [emergencies, setEmergencies] = useState<EmergencyCase[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [auditTrail, setAuditTrail] = useState<AuditLog[]>([]);
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // --- Notifications Popover State ---
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<any[]>([
    { id: "not-1", title: "ANC Care Reminder", message: "Lakshmi Bai is entering week 24. Schedule third Antenatal Checkup.", type: "ANC Reminder", isRead: false, timestamp: "Just now" },
    { id: "not-2", title: "Vaccination Scheduled", message: "Aarav Sharma is due for Measles-Rubella Dose 2 vaccination.", type: "Vaccination Alert", isRead: false, timestamp: "1 hour ago" },
    { id: "not-3", title: "Emergency Dispatch Alert", message: "Ambulance dispatched for Savitri Kadam in Pipri village.", type: "Emergency", isRead: true, timestamp: "2 hours ago" }
  ]);

  // --- Active Object Trackers ---
  const [selectedPatientId, setSelectedPatientId] = useState<string>("pat-1");

  // Fetch initial clinical database state from backend Express server
  const fetchAllClinicalData = async () => {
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

      setPatients(await pRes.json());
      setRecords(await rRes.json());
      setEmergencies(await eRes.json());
      setAppointments(await aRes.json());
      setAuditTrail(await lRes.json());
      setAnalyticsData(await anRes.json());
    } catch (err) {
      console.error("Failed synchronising to sovereign GramHealth server records:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllClinicalData();
  }, []);

  // Sync Dark/Light theme class bindings with root document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Handle successful login
  const handleLoginSuccess = (user: any) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    
    // Check if user needs onboarding walkthrough setup
    if (user.role === 'ASHA Worker' || user.role === 'ANM') {
      setIsOnboardingCompleted(false);
    } else {
      setIsOnboardingCompleted(true);
    }

    // Direct routing defaults based on authorized role
    if (user.role === 'District Officer') {
      setActiveTab("analytics");
    } else if (user.role === 'Patient') {
      setActiveTab("patient-profile");
      setSelectedPatientId("pat-1");
    } else {
      setActiveTab("dashboard");
    }

    // Dispatch audit lookup
    fetchAllClinicalData();
  };

  const handleOnboardingWizardComplete = (updatedUser: any) => {
    setCurrentUser(updatedUser);
    setIsOnboardingCompleted(true);
  };

  const handleRegisterPatientOnBackend = async (payload: any) => {
    try {
      const res = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const newPat = await res.json();
      setPatients(prev => [newPat, ...prev]);
      setSelectedPatientId(newPat.id);
      
      // Post notification alert
      setNotifications(prev => [
        { id: `not-${Date.now()}`, title: "New Health Registry Created", message: `Digital health profile created for patient ${newPat.name}.`, type: "General", isRead: false, timestamp: "Just now" },
        ...prev
      ]);
      
      fetchAllClinicalData();
      setActiveTab("patient-profile");
      alert(`Success: Registered ${newPat.name}! Mapped to district subcentre coordinates.`);
    } catch (err) {
      console.error("Patient registration failed:", err);
    }
  };

  const handleDispatchEmergencyOnBackend = async (payload: any) => {
    try {
      const res = await fetch("/api/emergency/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const newEmg = await res.json();
      setEmergencies(prev => [newEmg, ...prev]);
      
      // Dispatch immediate notification banner
      setNotifications(prev => [
        { id: `not-${Date.now()}`, title: "🚨 EMERGENCY SOS ALERT", message: `Ambulance dispatched for ${newEmg.patientName} in ${newEmg.village}.`, type: "Emergency", isRead: false, timestamp: "Just now" },
        ...prev
      ]);

      fetchAllClinicalData();
      alert(`EmergencySOS Alert Broadacted! Ambulance ${newEmg.ambulanceId} routing to ${newEmg.targetHospital}.`);
    } catch (err) {
      console.error("Emergency dispatch failed:", err);
    }
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsOnboardingCompleted(false);
    setActiveTab("dashboard");
  };

  // Resolve active patient details
  const activePatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  return (
    <div id="gramhealth-core-workspace" className={`min-h-screen transition-colors duration-300 font-sans ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-850'}`}>
      
      <AnimatePresence mode="wait">
        {/* 1. VISITOR / LANDING SCREEN */}
        {!isLoggedIn && activeTab !== "auth" && (
          <motion.div 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LandingPage 
              onGetStarted={(role) => {
                setCurrentUser(prev => ({ ...prev, role }));
                setActiveTab("auth");
              }}
              onNavigateDirect={(tab) => {
                setIsLoggedIn(true);
                setIsOnboardingCompleted(true);
                setActiveTab(tab);
                fetchAllClinicalData();
              }}
              isDarkMode={isDarkMode}
              onToggleTheme={() => setIsDarkMode(!isDarkMode)}
            />
          </motion.div>
        )}

        {/* 2. AUTHENTICATION GATEWAY */}
        {isLoggedIn === false && activeTab === "auth" && (
          <motion.div 
            key="auth"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <AuthPage 
              onLoginSuccess={handleLoginSuccess}
              isDarkMode={isDarkMode}
              onBackToLanding={() => setActiveTab("dashboard")}
            />
          </motion.div>
        )}

        {/* 3. USER ONBOARDING WIZARD */}
        {isLoggedIn && !isOnboardingCompleted && (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <OnboardingWizard 
              initialUser={currentUser}
              onComplete={handleOnboardingWizardComplete}
              isDarkMode={isDarkMode}
            />
          </motion.div>
        )}

        {/* 4. CLINICAL WORKSPACE CONTROL PANEL */}
        {isLoggedIn && isOnboardingCompleted && (
          <motion.div 
            key="workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-screen overflow-hidden"
          >
            
            {/* Top Workspace Header Navigation */}
            <header className="bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 px-6 py-3 flex items-center justify-between shrink-0 shadow-2xs relative z-30">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 md:hidden cursor-pointer"
                >
                  <Menu className="h-5.5 w-5.5" />
                </button>

                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-teal-600 dark:bg-teal-500 flex items-center justify-center text-white shadow-md">
                    <HeartPulse className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h1 className="text-sm sm:text-base font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                      GramHealth AI
                      <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 border border-teal-200/40 uppercase">Nagpur</span>
                    </h1>
                  </div>
                </div>
              </div>

              {/* Ticking Indicators & Notification Inbox Popovers */}
              <div className="flex items-center gap-4">
                <div className="hidden lg:flex items-center gap-4 text-xs font-semibold text-slate-500 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 px-3 py-1.5 rounded-xl">
                  <span className="flex items-center gap-1 text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Sovereign Core Live
                  </span>
                  <span className="text-slate-300">|</span>
                  <span>Registered: <strong className="text-slate-800 dark:text-slate-200">{patients.length}</strong></span>
                </div>

                {/* Notification Bell with Badge */}
                <div className="relative">
                  <button 
                    onClick={() => { setShowNotifications(!showNotifications); handleMarkNotificationsRead(); }}
                    className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-600 dark:text-slate-300 transition-all relative cursor-pointer"
                  >
                    <Bell className="h-4.5 w-4.5" />
                    {notifications.some(n => !n.isRead) && (
                      <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-rose-500" />
                    )}
                  </button>

                  {/* Notification Inbox Popover Modal */}
                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xl p-4 text-xs z-50 text-left space-y-3"
                      >
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
                          <p className="font-extrabold text-slate-900 dark:text-white">Clinical Notifications</p>
                          <button onClick={() => setShowNotifications(false)} className="text-slate-400">✕</button>
                        </div>

                        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                          {notifications.map((not) => (
                            <div key={not.id} className="p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100/30 rounded-xl space-y-1">
                              <p className="font-extrabold text-slate-850 dark:text-slate-200 flex items-center justify-between">
                                {not.title}
                                <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded-full ${not.type === 'Emergency' ? 'bg-rose-50 text-rose-700' : 'bg-blue-50 text-blue-700'}`}>
                                  {not.type.split(" ")[0]}
                                </span>
                              </p>
                              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">{not.message}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* active User avatar */}
                <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-4">
                  <div className="h-8 w-8 rounded-full bg-slate-100 overflow-hidden border border-slate-200 text-xs flex items-center justify-center font-bold text-slate-600">
                    {currentUser.name[0]}
                  </div>
                  <div className="hidden sm:block text-xs">
                    <p className="font-extrabold text-slate-900 dark:text-white leading-none">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold mt-1">{currentUser.role}</p>
                  </div>
                </div>

                <button 
                  onClick={handleLogout}
                  className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:text-rose-600 text-slate-500 transition-all cursor-pointer"
                  title="Logout Workspace Session"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            </header>

            {/* Core Workspace Frame: Sidebar + Active sub panels */}
            <div className="flex-1 flex overflow-hidden relative">
              
              {/* Navigation Sidebar Drawer */}
              <nav className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between z-40 transform transition-transform duration-300 md:static md:translate-x-0 ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full'
              }`}>
                <div className="space-y-4">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2 text-left">Clinical Systems</div>
                  
                  <div className="space-y-1">
                    {[
                      { id: "dashboard", label: "Dashboard Hub", icon: Activity },
                      { id: "patient-dir", label: "Patient Directory", icon: Users },
                      { id: "patient-profile", label: "Patient Profile", icon: User },
                      { id: "chat", label: "Clinical Chat Assist", icon: Send },
                      { id: "emergency", label: "Emergency SOS", icon: ShieldAlert },
                      { id: "analytics", label: "Disease Heatmaps", icon: BarChart2 },
                      { id: "audits", label: "Governance Audits", icon: Shield },
                      { id: "settings", label: "System Preferences", icon: Settings }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                          className={`w-full p-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                            isActive 
                              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/10' 
                              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-850'
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                          <span>{item.label}</span>
                          {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Nagpur District Hotline footer info */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl text-[10px] text-slate-400 text-left font-semibold">
                  <p className="text-slate-600 dark:text-slate-300 font-bold">Nagpur Support Hub</p>
                  <p className="mt-1">Dedicated Line: +91-712-4022201</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">Ayushman Gateway Active</p>
                </div>
              </nav>

              {/* Sidebar Backdrop Overlay */}
              {sidebarOpen && (
                <div 
                  onClick={() => setSidebarOpen(false)}
                  className="fixed inset-0 bg-black/40 backdrop-blur-xs z-30 md:hidden" 
                />
              )}

              {/* Active Workspace Viewport Panel */}
              <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50 dark:bg-slate-950">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center gap-3">
                    <RefreshCw className="h-8 w-8 text-teal-600 animate-spin" />
                    <p className="text-xs text-slate-400 font-bold">Synchronising system registries, please wait...</p>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="h-full"
                    >
                      {activeTab === "dashboard" && (
                        <DashboardOverview 
                          patients={patients}
                          emergencies={emergencies}
                          appointments={appointments}
                          currentUser={currentUser}
                          onNavigateTab={(tab) => setActiveTab(tab)}
                          isDarkMode={isDarkMode}
                        />
                      )}

                      {activeTab === "patient-dir" && (
                        <PatientManagement 
                          patients={patients}
                          selectedPatientId={selectedPatientId}
                          onSelectPatient={(id) => setSelectedPatientId(id)}
                          onRegisterPatient={handleRegisterPatientOnBackend}
                          isDarkMode={isDarkMode}
                          currentUserRole={currentUser.role}
                        />
                      )}

                      {activeTab === "patient-profile" && (
                        <PremiumPatientProfile 
                          patient={activePatient}
                          records={records}
                          isDarkMode={isDarkMode}
                        />
                      )}

                      {activeTab === "chat" && (
                        <AdvancedChatAssist 
                          selectedPatient={activePatient}
                          isDarkMode={isDarkMode}
                          onRefreshData={fetchAllClinicalData}
                        />
                      )}

                      {activeTab === "emergency" && (
                        <EmergencyDashboard 
                          emergencies={emergencies}
                          onDispatch={handleDispatchEmergencyOnBackend}
                          isDarkMode={isDarkMode}
                        />
                      )}

                      {activeTab === "analytics" && (
                        <EnterpriseAnalytics 
                          analyticsData={analyticsData}
                          isDarkMode={isDarkMode}
                        />
                      )}

                      {activeTab === "audits" && (
                        <AdminPanel 
                          auditTrail={auditTrail}
                          isDarkMode={isDarkMode}
                        />
                      )}

                      {activeTab === "settings" && (
                        <SettingsPanel 
                          currentUser={currentUser}
                          isDarkMode={isDarkMode}
                          onToggleTheme={() => setIsDarkMode(!isDarkMode)}
                          language={currentUser.language || "English"}
                          onChangeLanguage={(lang) => setCurrentUser(prev => ({ ...prev, language: lang }))}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                )}
              </main>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
