/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Users, Award, HeartPulse, AlertTriangle, Calendar, Clock, 
  MapPin, CloudSun, Sparkles, ClipboardList, Send, ArrowUpRight, 
  ChevronRight, AlertCircle, RefreshCw
} from "lucide-react";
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
  const activeEmergencies = emergencies.filter(e => e.status !== 'Resolved');
  const pregnancyCount = patients.filter(p => p.pregnancyStatus?.isPregnant).length;
  const highRiskPregnancies = patients.filter(p => p.pregnancyStatus?.isPregnant && p.pregnancyStatus.riskLevel === 'High').length;

  const quickStats = [
    { label: "Registered Patients", val: patients.length, desc: "Active digital records", icon: Users, color: "text-teal-600 bg-teal-50 dark:bg-teal-950/40" },
    { label: "High Risk Alerts", val: highRiskPregnancies, desc: "Severe maternal flags", icon: AlertTriangle, color: "text-pink-600 bg-pink-50 dark:bg-pink-950/40" },
    { label: "Active Emergencies", val: activeEmergencies.length, desc: "Ambulance dispatches active", icon: HeartPulse, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40" },
    { label: "Vaccines Scheduled", val: "12", desc: "Childhood routine immunizations", icon: Award, color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40" }
  ];

  const subcentreMedicationInventory = [
    { name: "Iron Folic Acid (IFA) Red", count: "1,200 tablets", status: "Adequate Stock", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { name: "Calcium Carbonate 500mg", count: "800 tablets", status: "Adequate Stock", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { name: "Oral Rehydration Salts (ORS)", count: "14 packets", status: "Low Stock Alert", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Top Banner greeting & Weather widgets */}
      <div className="flex flex-col md:flex-row justify-between gap-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-xs">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-teal-700 dark:text-teal-400 bg-teal-50/55 dark:bg-teal-950/30 px-3 py-1 rounded-full border border-teal-200/35">
            <Sparkles className="h-4 w-4" />
            Welcome back to GramHealth AI
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Namaste, {currentUser.name}</h2>
          <p className="text-xs text-slate-500 font-medium">Session Active for: <span className="text-slate-800 dark:text-slate-200 font-extrabold">{currentUser.facility}</span>. Frontline surveys mapped to Nagpur District Health database.</p>
        </div>

        {/* Localized Weather & Outbreak indexes */}
        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shrink-0">
          <CloudSun className="h-10 w-10 text-amber-500" />
          <div className="text-xs">
            <p className="font-extrabold text-slate-900 dark:text-white">32°C Nagpur Rural</p>
            <p className="text-[10px] text-slate-400 mt-0.5">High monsoon humidity index</p>
            <p className="text-[10px] text-rose-500 font-bold mt-1">▲ Suspected Gastro Outbreak Vectors</p>
          </div>
        </div>
      </div>

      {/* KPI statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="p-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{stat.val}</h3>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick short-cuts panel & Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Today's appointments list */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-3xl shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-850">
            <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <Calendar className="h-4.5 w-4.5 text-teal-600" />
              Today&rsquo;s Scheduled Outreaches
            </h4>
            <span className="text-[10px] font-bold text-slate-400">{appointments.length} Total</span>
          </div>

          <div className="space-y-3">
            {appointments.map((apt) => (
              <div key={apt.id} className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl flex justify-between items-center text-xs">
                <div className="space-y-1">
                  <p className="font-extrabold text-slate-900 dark:text-white">{apt.patientName}</p>
                  <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    Sub-centre: {apt.village}
                  </p>
                </div>

                <div className="text-right space-y-1">
                  <p className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1 justify-end">
                    <Clock className="h-3.5 w-3.5 text-teal-600" />
                    {apt.time}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold">{apt.purpose}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right subcentre stock lists */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-3xl shadow-xs space-y-4">
          <div className="pb-2 border-b border-slate-50 dark:border-slate-850">
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Subcentre Medicine Stock</h4>
          </div>

          <div className="space-y-3">
            {subcentreMedicationInventory.map((med, idx) => (
              <div key={idx} className="p-3.5 border border-slate-150 dark:border-slate-800 rounded-2xl flex justify-between items-center text-xs">
                <div className="space-y-1">
                  <p className="font-bold text-slate-800 dark:text-slate-200">{med.name}</p>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${med.color}`}>
                    {med.status}
                  </span>
                </div>

                <p className="font-extrabold text-slate-900 dark:text-white">{med.count}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
