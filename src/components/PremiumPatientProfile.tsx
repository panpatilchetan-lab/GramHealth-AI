/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Heart, Calendar, FileText, User, MapPin, Sparkles, AlertTriangle, 
  TrendingUp, Award, Clock, ChevronRight, Stethoscope, ShieldCheck, 
  Activity, ArrowUpRight, Scale, ActivitySquare, CheckCircle, ListTodo
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import { Patient, MedicalRecord } from "../types";

interface PremiumPatientProfileProps {
  patient: Patient;
  records: MedicalRecord[];
  isDarkMode: boolean;
}

export default function PremiumPatientProfile({ patient, records, isDarkMode }: PremiumPatientProfileProps) {
  const [activeSubTab, setActiveSubTab] = useState<'vitals' | 'records' | 'maternal' | 'child'>('vitals');

  const patientRecords = records.filter(r => r.patientId === patient.id);

  // Generate vitals coordinate simulation data for Recharts
  const vitalsHistory = [
    { date: "May 10", weight: patient.weight - 2.5, bp: 110, sugar: Number(patient.bloodSugar.split(" ")[0]) - 8, hemoglobin: 10.1 },
    { date: "Jun 15", weight: patient.weight - 1.1, bp: 112, sugar: Number(patient.bloodSugar.split(" ")[0]) - 3, hemoglobin: 10.4 },
    { date: "Jul 20", weight: patient.weight, bp: 110, sugar: Number(patient.bloodSugar.split(" ")[0]), hemoglobin: 10.8 }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Patient Header Summary Card */}
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Profile Avatar Frame */}
        <div className="md:col-span-3 flex flex-col items-center text-center space-y-3">
          <div className="h-24 w-24 rounded-full border-4 border-teal-500/10 overflow-hidden shadow-md">
            <img 
              src={patient.photo || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"} 
              className="h-full w-full object-cover" 
              referrerPolicy="no-referrer"
              alt={patient.name} 
            />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">{patient.name}</h3>
            <p className="text-[10px] font-mono text-slate-400 mt-0.5">UID: {patient.id}</p>
          </div>
        </div>

        {/* Essential Metrics Display */}
        <div className="md:col-span-9 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Age / Gender</span>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-1">{patient.age} Yrs / {patient.gender}</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Blood Pressure</span>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-1">{patient.bloodPressure || "N/A"}</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Blood Glucose</span>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-1">{patient.bloodSugar || "N/A"}</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Registered Base</span>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                {patient.village}
              </p>
            </div>
          </div>

          {/* AI Clinical Advisory Panel */}
          <div className="p-4 border border-teal-200/60 dark:border-teal-950/40 bg-teal-50/20 dark:bg-teal-950/20 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-black text-teal-700 dark:text-teal-400">
              <Sparkles className="h-4 w-4" />
              Dynamic AI Clinical Summary
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {patient.aiSummary || "Digital summary loading..."}
            </p>
          </div>
        </div>
      </div>

      {/* Sub Tabs Panel Selection */}
      <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
        <button 
          onClick={() => setActiveSubTab('vitals')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeSubTab === 'vitals' ? 'bg-white dark:bg-slate-850 text-teal-600 shadow-sm' : 'text-slate-500'}`}
        >
          Vitals Trend Metrics
        </button>
        <button 
          onClick={() => setActiveSubTab('records')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeSubTab === 'records' ? 'bg-white dark:bg-slate-850 text-teal-600 shadow-sm' : 'text-slate-500'}`}
        >
          Clinical Records ({patientRecords.length})
        </button>
        {patient.pregnancyStatus?.isPregnant && (
          <button 
            onClick={() => setActiveSubTab('maternal')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeSubTab === 'maternal' ? 'bg-white dark:bg-slate-850 text-teal-600 shadow-sm' : 'text-slate-500'}`}
          >
            Maternal Obstetric Care
          </button>
        )}
        {patient.childStatus?.isChild && (
          <button 
            onClick={() => setActiveSubTab('child')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeSubTab === 'child' ? 'bg-white dark:bg-slate-850 text-teal-600 shadow-sm' : 'text-slate-500'}`}
          >
            Pediatric Immunization
          </button>
        )}
      </div>

      {/* Tab Panels Contents */}
      {activeSubTab === 'vitals' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Weight & Anthropometrics Curve */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-2xl shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <TrendingUp className="h-4.5 w-4.5 text-teal-600" />
              Weight Coordination Curve (kg)
            </h4>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={vitalsHistory}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="weight" stroke="#0d9488" strokeWidth={2.5} fillOpacity={1} fill="url(#weightGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Metrics Checklist */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-2xl shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Active Clinical Focus</h4>
            
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Allergies</span>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {patient.allergies?.join(", ") || "No known allergies"}
                </p>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Current Prescriptions</span>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {patient.currentMedicines?.join(", ") || "No active prescriptions"}
                </p>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">General History</span>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {patient.medicalHistory?.join(", ") || "No medical history recorded."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'records' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Uploaded Clinical Documents</h4>
          </div>

          {patientRecords.length === 0 ? (
            <div className="p-8 border border-slate-100 rounded-2xl text-center space-y-2 bg-white dark:bg-slate-900">
              <FileText className="h-8 w-8 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-400">No scanned prescriptions or lab reports mapped to this patient profile.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {patientRecords.map((rec) => (
                <div 
                  key={rec.id}
                  className="p-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-teal-50 dark:bg-teal-950/40 rounded-xl flex items-center justify-center text-teal-600">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">{rec.recordType}</h5>
                      <p className="text-[10px] text-slate-400 mt-0.5">Scanned by {rec.doctorName} on {rec.date}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 max-w-md font-medium leading-relaxed">{rec.summary}</p>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/40">
                    {rec.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'maternal' && patient.pregnancyStatus && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-2xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                <Heart className="h-5 w-5 text-pink-600 animate-pulse" />
                Maternal Care Obstetric Register
              </h4>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">Obstetric coordinates generated dynamically from gestational schedules.</p>
            </div>

            <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-black">
              Gestational Weeks: {patient.pregnancyStatus.gestationalWeeks} Weeks
            </span>
          </div>

          {/* Pregnancy Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Expected Delivery (EDD)</span>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-1">
                {patient.pregnancyStatus.expectedDeliveryDate || "Calculating..."}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase">ANC Visits Completed</span>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-1">
                {patient.pregnancyStatus.ancVisitsCompleted} Visits Completed
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Obstetric Risk Index</span>
              <p className={`text-sm font-black mt-1 ${
                patient.pregnancyStatus.riskLevel === 'High' ? 'text-rose-600' : 'text-emerald-600'
              }`}>
                {patient.pregnancyStatus.riskLevel} Risk Factor
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Maternal Nutrition Advisory */}
            <div className="p-4 border border-slate-150 dark:border-slate-800 rounded-2xl space-y-3">
              <h5 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Gestational Nutrition Advice</h5>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium list-disc list-inside">
                {patient.pregnancyStatus.nutritionPlan?.map((item, i) => (
                  <li key={i}>{item}</li>
                )) || (
                  <>
                    <li>Supplement daily diet with iron-folic acid formulations.</li>
                    <li>Ensure regular intake of green, protein-dense vegetables.</li>
                  </>
                )}
              </ul>
            </div>

            {/* Obstetric Danger Flags */}
            <div className="p-4 border border-rose-100 dark:border-rose-950/40 bg-rose-50/10 dark:bg-rose-950/10 rounded-2xl space-y-3">
              <h5 className="text-xs font-black text-rose-700 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4" />
                Obstetric Red Alerts (Instruct Family)
              </h5>
              <ul className="space-y-2 text-xs text-rose-600 dark:text-rose-400 font-bold list-disc list-inside">
                {patient.pregnancyStatus.dangerSigns?.map((item, i) => (
                  <li key={i}>{item}</li>
                )) || (
                  <>
                    <li>High fever associated with convulsive spells.</li>
                    <li>Vaginal spotting or active bleeding episodes.</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'child' && patient.childStatus && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-2xl space-y-6">
          <div>
            <h4 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <Award className="h-5 w-5 text-blue-600" />
              Child Postnatal Register
            </h4>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">Immunizations and pediatric milestone tracking.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vaccination Registry Card */}
            <div className="space-y-3">
              <h5 className="text-xs font-black text-slate-500 uppercase tracking-wider">Scheduled Immunizations</h5>
              
              <div className="divide-y divide-slate-100 dark:divide-slate-850 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 text-xs">
                {patient.childStatus.immunizationStatus?.map((imm, i) => (
                  <div key={i} className="p-3 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{imm.vaccine}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Due Date: {imm.date}</p>
                    </div>

                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                      imm.status === 'Given' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {imm.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Development Milestones */}
            <div className="space-y-3">
              <h5 className="text-xs font-black text-slate-500 uppercase tracking-wider">Postnatal Milestone Checks</h5>
              
              <div className="divide-y divide-slate-100 dark:divide-slate-850 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 text-xs">
                {patient.childStatus.developmentalMilestones?.map((mile, i) => (
                  <div key={i} className="p-3 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{mile.milestone}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Recorded: {mile.achievedDate || "Pending"}</p>
                    </div>

                    <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      {mile.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
