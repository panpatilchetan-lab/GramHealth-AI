/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Redesigned Premium Executive Dashboard - GramHealth AI
 */

import React, { useState } from "react";
import { 
  Users, Award, HeartPulse, AlertTriangle, Calendar, Clock, 
  MapPin, CloudSun, Sparkles, ClipboardList, Send, ArrowUpRight, 
  ChevronRight, AlertCircle, RefreshCw, Smartphone, TrendingUp,
  Activity, ShieldAlert, Heart, CheckCircle, Flame, Plus, Thermometer
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Patient, EmergencyCase, Appointment, Role } from "../types";

interface DashboardOverviewProps {
  patients: Patient[];
  emergencies: EmergencyCase[];
  appointments: Appointment[];
  currentUser: any;
  onNavigateTab: (tab: string) => void;
  isDarkMode: boolean;
}

export default function DashboardOverview({ 
  patients, emergencies, appointments, currentUser, onNavigateTab, isDarkMode 
}: DashboardOverviewProps) {
  const [showQuickSOS, setShowQuickSOS] = useState(false);
  const [selectedHeatmapVillage, setSelectedHeatmapVillage] = useState<string>("Pipri");

  const activeEmergencies = emergencies.filter(e => e.status !== 'Resolved');
  const pregnancyCount = patients.filter(p => p.pregnancyStatus?.isPregnant).length;
  const highRiskPregnancies = patients.filter(p => p.pregnancyStatus?.isPregnant && p.pregnancyStatus.riskLevel === 'High').length;
  const highRiskPatients = patients.filter(p => p.pregnancyStatus?.riskLevel === 'High');

  // High-contrast, beautifully themed Material Design 3 stats cards
  const bentoStats = [
    { label: "Active Registries", val: patients.length, desc: "Sovereign health files", icon: Users, color: "text-teal-600 bg-teal-50 dark:bg-teal-950/40 border-teal-100 dark:border-teal-900/30" },
    { label: "Maternal High Risk", val: highRiskPregnancies, desc: "Severe obstetric flags", icon: AlertTriangle, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/30" },
    { label: "Active Emergencies", val: activeEmergencies.length, desc: "Ambulance dispatches live", icon: HeartPulse, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/30" },
    { label: "High Risk Vitals", val: highRiskPatients.length, desc: "Urgent checkups needed", icon: ShieldAlert, color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/30" }
  ];

  // Dynamic charts representation using recharts
  const chartData = [
    { name: "Week 1", maternalVisits: 14, routineImmunizations: 28, outbreakSuspects: 4 },
    { name: "Week 2", maternalVisits: 22, routineImmunizations: 35, outbreakSuspects: 12 },
    { name: "Week 3", maternalVisits: 18, routineImmunizations: 44, outbreakSuspects: 8 },
    { name: "Week 4", maternalVisits: 28, routineImmunizations: 52, outbreakSuspects: 18 },
    { name: "Week 5", maternalVisits: 35, routineImmunizations: 50, outbreakSuspects: 14 }
  ];

  // Subcentre stock metrics
  const medicineInventory = [
    { name: "Iron Folic Acid (IFA) Red", qty: "1,200 tabs", status: "Adequate Stock", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { name: "Calcium Carbonate 500mg", qty: "800 tabs", status: "Adequate Stock", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { name: "Oral Rehydration Salts (ORS)", qty: "14 packets", status: "Low Stock Alert", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" },
    { name: "Albendazole 400mg", qty: "30 tabs", status: "Critical Stock", color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40" }
  ];

  // Outbreak heatmap data representable in Material Design grid
  const surveillanceHeatmap = [
    { village: "Pipri", cases: 2, threat: "Low", score: 88, temp: "34°C" },
    { village: "Khadri", cases: 1, threat: "Minimal", score: 92, temp: "33°C" },
    { village: "Mansar", cases: 18, threat: "High (Gastro)", score: 62, temp: "36°C" },
    { village: "Bhandara", cases: 5, threat: "Moderate", score: 81, temp: "34°C" }
  ];

  return (
    <div className="space-y-6 text-left">
      
      {/* Top Welcome Banner & Localized Telemetry */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-3xl shadow-xs">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200/50">
            <Sparkles className="h-4 w-4 text-teal-500 animate-pulse" />
            GramHealth AI Executive Panel
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Namaste, {currentUser.name}</h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            Authorized session running for <strong className="text-slate-800 dark:text-slate-200">{currentUser.facility}</strong>. Mapped to state NHM standards.
          </p>
        </div>

        {/* Live Weather & Outbreak indexes */}
        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-2xl shrink-0">
          <div className="p-3 bg-amber-100 dark:bg-amber-950/40 rounded-xl">
            <CloudSun className="h-6 w-6 text-amber-500" />
          </div>
          <div className="text-xs">
            <p className="font-black text-slate-900 dark:text-white">32°C Nagpur Rural</p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">High monsoon humidity index</p>
            <p className="text-[10px] text-rose-500 font-extrabold flex items-center gap-1 mt-1.5 animate-pulse">
              <Thermometer className="h-3.5 w-3.5" />
              Suspected Gastroenteritis Outbreak: Mansar
            </p>
          </div>
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 p-4 rounded-3xl flex flex-wrap items-center gap-3 shadow-2xs">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-3">Quick Actions:</span>
        <button 
          onClick={() => onNavigateTab("patient-dir")}
          className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-teal-600/10"
        >
          <Plus className="h-4 w-4" /> Register New Patient
        </button>
        <button 
          onClick={() => onNavigateTab("chat")}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-teal-500" /> Open AI Chat Assist
        </button>
        <button 
          onClick={() => onNavigateTab("emergency")}
          className="px-4 py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-200/30 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <HeartPulse className="h-4 w-4 text-rose-500" /> Dispatch SOS Ambulance
        </button>
        <button 
          onClick={() => onNavigateTab("analytics")}
          className="px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-200/30 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <TrendingUp className="h-4 w-4 text-blue-500" /> View Outbreak Map
        </button>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bentoStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className={`p-6 bg-white dark:bg-slate-900 border rounded-2xl shadow-xs space-y-4 hover:shadow-md transition-all flex flex-col justify-between ${stat.color}`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">{stat.label}</span>
                <div className="p-2 rounded-xl bg-white dark:bg-slate-950 shadow-2xs border border-slate-100 dark:border-slate-850">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-none">{stat.val}</h3>
                <p className="text-[10px] text-slate-500 font-bold mt-1.5">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Analytical Section with Dynamic Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic Area Chart Block */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 p-6 rounded-3xl shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-teal-600" />
              Weekly Clinical Operations & Outreach Index
            </h3>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-md">Live Telemetry</span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend />
                <Area type="monotone" name="Maternal Visits" dataKey="maternalVisits" stroke="#0d9488" fill="#0d9488" fillOpacity={0.04} strokeWidth={2.5} />
                <Area type="monotone" name="Routine Immunizations" dataKey="routineImmunizations" stroke="#2563eb" fill="#2563eb" fillOpacity={0.04} strokeWidth={2.5} />
                <Area type="monotone" name="Outbreak Suspects" dataKey="outbreakSuspects" stroke="#dc2626" fill="#dc2626" fillOpacity={0.04} strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Outbreak Heatmap List */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 p-6 rounded-3xl shadow-xs space-y-4">
          <div className="pb-2 border-b border-slate-100 dark:border-slate-850">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="h-5 w-5 text-rose-500 animate-bounce" />
              District Surveillance Heatmap
            </h3>
          </div>

          <div className="space-y-2.5">
            {surveillanceHeatmap.map((heatmap, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedHeatmapVillage(heatmap.village)}
                className={`p-3 border rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                  selectedHeatmapVillage === heatmap.village 
                    ? "bg-slate-50 dark:bg-slate-950 border-teal-500/50" 
                    : "border-slate-150 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-950/40"
                }`}
              >
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {heatmap.village}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold">Threat: <span className={heatmap.threat.includes("High") ? "text-rose-500 font-black" : "text-slate-500"}>{heatmap.threat}</span></p>
                </div>
                
                <div className="text-right space-y-1">
                  <p className="text-xs font-black text-rose-600">{heatmap.cases} cases logged</p>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                    Score: {heatmap.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Two Column Section for Lists & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Alerts, Visits & High-Risk Pregnancies */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Upcoming visits & schedule list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 p-6 rounded-3xl shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
              <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="h-5 w-5 text-teal-600" />
                Upcoming Gestational & Vaccination Visits
              </h4>
              <span className="text-[10px] font-bold text-slate-400">{appointments.length} Appointments</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {appointments.slice(0, 4).map((apt) => (
                <div key={apt.id} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-2 text-xs hover:border-slate-300 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-black text-slate-900 dark:text-white">{apt.patientName}</p>
                      <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {apt.village} Sub-Centre
                      </p>
                    </div>
                    <span className="bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 text-[9px] font-black px-2 py-0.5 rounded-full uppercase border border-teal-200/30">
                      {apt.purpose.split(" ")[0]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-150 dark:border-slate-850 text-[10px]">
                    <span className="text-slate-400 font-bold">Planned Time:</span>
                    <strong className="text-slate-850 dark:text-slate-100 flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-teal-500" />
                      {apt.time}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Critical Patients Profile Overview Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 rounded-3xl overflow-hidden shadow-xs">
            <div className="p-5 border-b border-slate-100 dark:border-slate-850 flex justify-between items-center">
              <h4 className="text-sm font-black text-slate-900 dark:text-white">Active High Risk & Critical Patient Profiles</h4>
              <button onClick={() => onNavigateTab("patient-dir")} className="text-xs font-black text-teal-600 hover:underline">View All Registry →</button>
            </div>

            <table className="w-full text-left text-xs font-semibold text-slate-600">
              <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 uppercase text-[9px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Condition / Pregnancy</th>
                  <th className="p-4">Last Measured Vitals</th>
                  <th className="p-4 text-right">Risk Assessment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                {patients.slice(0, 3).map((pat) => (
                  <tr key={pat.id} className="hover:bg-slate-50/50">
                    <td className="p-4 font-black text-slate-900 dark:text-white flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                        <img src={pat.photo || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"} className="h-full w-full object-cover" alt="" />
                      </div>
                      <div>
                        <span>{pat.name}</span>
                        <p className="text-[9px] text-slate-400 font-bold mt-0.5">{pat.age}y / {pat.village}</p>
                      </div>
                    </td>
                    <td className="p-4 text-slate-800 dark:text-slate-200">
                      {pat.pregnancyStatus?.isPregnant ? (
                        <span className="text-pink-600 font-black">
                          Week {pat.pregnancyStatus.gestationalWeeks || "N/A"} Gestation
                        </span>
                      ) : (
                        <span className="text-slate-500 font-bold">General Wellness Monitoring</span>
                      )}
                    </td>
                    <td className="p-4 text-slate-500 font-medium">
                      BP: <strong className="text-slate-800 dark:text-slate-100">{pat.bloodPressure || "120/80"}</strong> | Weight: <strong>{pat.weight || "55"} kg</strong>
                    </td>
                    <td className="p-4 text-right">
                      <span className={`text-[9px] font-black px-2.5 py-1 rounded-full ${
                        pat.pregnancyStatus?.riskLevel === 'High'
                          ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/30"
                          : "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-200/30"
                      }`}>
                        Risk Level: {pat.pregnancyStatus?.riskLevel || "Low"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Right Column: Medicine Inventory & AI Recommendations */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Medical Stock Alerts */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850 p-6 rounded-3xl shadow-xs space-y-4">
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Subcentre Medicine Stock Registry</h4>
            <div className="space-y-2.5">
              {medicineInventory.map((med, idx) => (
                <div key={idx} className="p-3 border border-slate-150 dark:border-slate-800 rounded-2xl flex justify-between items-center text-xs">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-850 dark:text-slate-200">{med.name}</p>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${med.color}`}>
                      {med.status}
                    </span>
                  </div>
                  <strong className="text-slate-900 dark:text-white font-black">{med.qty}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* AI Advisor Panel */}
          <div className="bg-teal-600 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden space-y-4">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 mix-blend-overlay" />
            <div className="flex items-center gap-2 relative z-10 text-teal-100">
              <Sparkles className="h-5 w-5 text-teal-200" />
              <h4 className="text-xs font-black uppercase tracking-wider">Dynamic AI Recommendations</h4>
            </div>

            <div className="space-y-3 text-xs leading-relaxed relative z-10 font-medium text-teal-50">
              <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                <p className="font-bold text-white flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" /> Gestational Warning
                </p>
                <p className="mt-1">Schedule third Antenatal Checkup (ANC 3) for high-risk obstetric cases. Diastolic pressure checks recommended on next home visit.</p>
              </div>

              <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                <p className="font-bold text-white flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> Outreach Opportunity
                </p>
                <p className="mt-1">Coordinate Indradhanush catch-up immunization rounds in Nagpur rural; vaccine inventory shows adequate supplies.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
