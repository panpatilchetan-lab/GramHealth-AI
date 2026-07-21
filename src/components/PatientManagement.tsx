/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search, Grid, List, PlusCircle, Filter, CheckCircle, Clock, 
  MapPin, User, ChevronRight, Sparkles, UserPlus, FileText,
  Trash2, X, AlertTriangle, Calendar, HeartPulse
} from "lucide-react";
import { Patient, Role } from "../types";
import { VILLAGES } from "../data";

interface PatientManagementProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
  selectedPatientId: string;
  onRegisterPatient: (patientData: any) => void;
  isDarkMode: boolean;
  currentUserRole: Role;
}

export default function PatientManagement({ 
  patients, onSelectPatient, selectedPatientId, onRegisterPatient, isDarkMode, currentUserRole 
}: PatientManagementProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('All');
  const [selectedRisk, setSelectedRisk] = useState('All');
  const [showRegModal, setShowRegModal] = useState(false);

  // Registration form local state
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regGender, setRegGender] = useState<'Male' | 'Female' | 'Other'>("Female");
  const [regVillageInput, setRegVillageInput] = useState("Pipri");
  const [regBp, setRegBp] = useState("120/80 mmHg");
  const [regBs, setRegBs] = useState("95 mg/dL");
  const [regWeight, setRegWeight] = useState("");
  const [regHeight, setRegHeight] = useState("");
  const [regHistory, setRegHistory] = useState("");
  const [regAllergies, setRegAllergies] = useState("");
  const [regMedicines, setRegMedicines] = useState("");
  const [regIsPregnant, setRegIsPregnant] = useState(false);
  const [regLmp, setRegLmp] = useState("");

  const filteredPatients = patients.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.village.toLowerCase().includes(search.toLowerCase());
    const matchesVillage = selectedVillage === "All" || p.village === selectedVillage;
    
    let matchesRisk = true;
    if (selectedRisk !== "All") {
      matchesRisk = p.pregnancyStatus?.riskLevel === selectedRisk;
    }
    return matchesSearch && matchesVillage && matchesRisk;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regAge || !regWeight || !regHeight) {
      alert("Please enter patient name, age, weight, and height coordinates.");
      return;
    }

    const newPatientData = {
      name: regName,
      age: Number(regAge),
      gender: regGender,
      village: regVillageInput,
      bloodPressure: regBp,
      bloodSugar: regBs,
      weight: Number(regWeight),
      height: Number(regHeight),
      medicalHistory: regHistory ? regHistory.split(",").map(s => s.trim()) : [],
      allergies: regAllergies ? regAllergies.split(",").map(s => s.trim()) : [],
      currentMedicines: regMedicines ? regMedicines.split(",").map(s => s.trim()) : [],
      pregnancyStatus: regIsPregnant ? {
        isPregnant: true,
        lastMenstrualPeriodDate: regLmp || undefined,
        ancVisitsCompleted: 0,
        riskLevel: "Low",
        nutritionPlan: ["Regular iron intake", "Increased daily calorie threshold"],
        dangerSigns: ["Severe abdominal pain", "High fever"]
      } : undefined
    };

    onRegisterPatient(newPatientData);
    setShowRegModal(false);

    // Reset local form states
    setRegName("");
    setRegAge("");
    setRegWeight("");
    setRegHeight("");
    setRegHistory("");
    setRegAllergies("");
    setRegMedicines("");
    setRegIsPregnant(false);
    setRegLmp("");
  };

  return (
    <div className="space-y-6 text-left">
      {/* Control Actions Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-4 border border-slate-200/70 dark:border-slate-800/70 rounded-2xl shadow-2xs">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search patient record registries by name, village, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:border-teal-500 text-slate-900 dark:text-white outline-hidden font-medium"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {/* Grid/List toggler */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/50 dark:border-slate-800/50">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-850 shadow-xs text-teal-600' : 'text-slate-500'}`}
              title="Grid View"
            >
              <Grid className="h-4.5 w-4.5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-850 shadow-xs text-teal-600' : 'text-slate-500'}`}
              title="List View"
            >
              <List className="h-4.5 w-4.5" />
            </button>
          </div>

          <button 
            onClick={() => setShowRegModal(true)}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-teal-600/10 cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            Register Patient
          </button>
        </div>
      </div>

      {/* Advanced Filter row */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
        <div className="flex items-center gap-1.5 text-slate-500">
          <Filter className="h-4 w-4" />
          Filter Registers:
        </div>

        {/* Village Select */}
        <select 
          value={selectedVillage}
          onChange={(e) => setSelectedVillage(e.target.value)}
          className="p-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-slate-700 dark:text-slate-300 font-bold outline-hidden"
        >
          <option value="All">All Villages</option>
          {VILLAGES.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>

        {/* Maternal Risk Select */}
        <select 
          value={selectedRisk}
          onChange={(e) => setSelectedRisk(e.target.value)}
          className="p-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-slate-700 dark:text-slate-300 font-bold outline-hidden"
        >
          <option value="All">All Pregnancy Risks</option>
          <option value="Low">Low Risk</option>
          <option value="Medium">Medium Risk</option>
          <option value="High">High Risk</option>
        </select>
      </div>

      {/* Grid Render */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((p) => {
            const isSelected = p.id === selectedPatientId;
            return (
              <div 
                key={p.id}
                onClick={() => onSelectPatient(p.id)}
                className={`p-5 bg-white dark:bg-slate-900 border rounded-2xl shadow-xs transition-all flex flex-col justify-between h-64 cursor-pointer hover:border-teal-500/50 group relative ${
                  isSelected ? 'border-teal-500 ring-2 ring-teal-500/10' : 'border-slate-200/80 dark:border-slate-800/80'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                        <img 
                          src={p.photo || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"} 
                          className="h-full w-full object-cover" 
                          referrerPolicy="no-referrer"
                          alt={p.name} 
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 transition-colors flex items-center gap-1.5">
                          {p.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-medium">Patient ID: {p.id}</p>
                      </div>
                    </div>

                    {/* Pregnancy Risk Badge */}
                    {p.pregnancyStatus?.isPregnant && (
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase border ${
                        p.pregnancyStatus.riskLevel === 'High' 
                          ? 'bg-rose-50 text-rose-700 border-rose-200' 
                          : p.pregnancyStatus.riskLevel === 'Medium'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}>
                        {p.pregnancyStatus.riskLevel} Risk ANC
                      </span>
                    )}

                    {p.childStatus?.isChild && (
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase border bg-blue-50 text-blue-700 border-blue-200">
                        Pediatric
                      </span>
                    )}
                  </div>

                  {/* Summary coordinates */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      Village: <span className="text-slate-800 dark:text-slate-200 font-bold">{p.village}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      Age/Sex: <span className="text-slate-800 dark:text-slate-200 font-bold">{p.age}y / {p.gender[0]}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-3 leading-relaxed">
                    {p.aiSummary || "Digital health record registered. Waiting for diagnostic screening summaries."}
                  </p>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-850 pt-3 flex items-center justify-between text-[11px] font-bold text-teal-600 dark:text-teal-400">
                  <span className="flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-teal-500" />
                    AI Summary Map
                  </span>
                  <span className="flex items-center gap-0.5 hover:translate-x-0.5 transition-all">
                    Open Profile
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List render */
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs font-semibold text-slate-600">
            <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-100 dark:border-slate-850">
              <tr>
                <th className="p-4">Patient Profile</th>
                <th className="p-4">Village</th>
                <th className="p-4">Age / Gender</th>
                <th className="p-4">Condition Focus</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
              {filteredPatients.map((p) => (
                <tr 
                  key={p.id}
                  onClick={() => onSelectPatient(p.id)}
                  className={`hover:bg-slate-50/50 dark:hover:bg-slate-850/40 cursor-pointer transition-all ${p.id === selectedPatientId ? 'bg-teal-50/20 dark:bg-teal-950/10' : ''}`}
                >
                  <td className="p-4 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                      <img src={p.photo || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"} className="h-full w-full object-cover" referrerPolicy="no-referrer" alt={p.name} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{p.name}</p>
                      <p className="text-[10px] text-slate-400">ID: {p.id}</p>
                    </div>
                  </td>
                  <td className="p-4 text-slate-800 dark:text-slate-200">{p.village}</td>
                  <td className="p-4 text-slate-800 dark:text-slate-200">{p.age}y / {p.gender}</td>
                  <td className="p-4">
                    {p.pregnancyStatus?.isPregnant ? (
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase bg-pink-100 text-pink-700">
                        {p.pregnancyStatus.riskLevel} Risk Gestational
                      </span>
                    ) : p.childStatus?.isChild ? (
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase bg-blue-100 text-blue-700">
                        Pediatric Care
                      </span>
                    ) : (
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase bg-slate-100 text-slate-700">
                        Chronic Care
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-teal-600 dark:text-teal-400 font-bold hover:underline">Select</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Patient Registration Modal Overlay */}
      {showRegModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto text-left shadow-2xl relative">
            <button 
              onClick={() => setShowRegModal(false)}
              className="absolute right-4 top-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Register Rural Health Identity</h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">Add vital parameters and register consent flags to sync data with Nagpur servers.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500">Patient Full Name</label>
                  <input required type="text" value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="e.g. Lakshmi Bai" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden focus:border-teal-500 text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500">Age (years)</label>
                  <input required type="number" value={regAge} onChange={(e) => setRegAge(e.target.value)} placeholder="e.g. 27" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden focus:border-teal-500 text-slate-900 dark:text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500">Gender</label>
                  <select value={regGender} onChange={(e) => setRegGender(e.target.value as any)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white">
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500">Mapped Sub-Centre Village</label>
                  <select value={regVillageInput} onChange={(e) => setRegVillageInput(e.target.value)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white">
                    {VILLAGES.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <label className="text-slate-500">Weight (kg)</label>
                    <input required type="number" step="0.1" value={regWeight} onChange={(e) => setRegWeight(e.target.value)} placeholder="54.2" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-500">Height (cm)</label>
                    <input required type="number" value={regHeight} onChange={(e) => setRegHeight(e.target.value)} placeholder="152" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500">Blood Pressure (mmHg)</label>
                  <input type="text" value={regBp} onChange={(e) => setRegBp(e.target.value)} placeholder="110/70" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500">Blood Sugar (mg/dL)</label>
                  <input type="text" value={regBs} onChange={(e) => setRegBs(e.target.value)} placeholder="92" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500">Medical History / Risk Indicators (Comma separated)</label>
                <input type="text" value={regHistory} onChange={(e) => setRegHistory(e.target.value)} placeholder="e.g. Mild nutritional anemia, G1P0" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500">Allergies (Comma separated)</label>
                  <input type="text" value={regAllergies} onChange={(e) => setRegAllergies(e.target.value)} placeholder="e.g. Penicillin" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500">Active Medicines (Comma separated)</label>
                  <input type="text" value={regMedicines} onChange={(e) => setRegMedicines(e.target.value)} placeholder="e.g. IFA red tab (1/day)" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white" />
                </div>
              </div>

              {/* Maternal Health Specific */}
              <div className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-pink-50/20 dark:bg-pink-950/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-pink-500" />
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">Active Obstetric Pregnancy Status</h5>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={regIsPregnant} 
                    onChange={(e) => setRegIsPregnant(e.target.checked)}
                    className="h-4.5 w-4.5 accent-pink-600 rounded-xs cursor-pointer" 
                  />
                </div>

                {regIsPregnant && (
                  <div className="space-y-1.5 pt-1">
                    <label className="text-slate-500">Last Menstrual Period (LMP) Date</label>
                    <input 
                      type="date" 
                      value={regLmp} 
                      onChange={(e) => setRegLmp(e.target.value)} 
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-900 dark:text-white outline-hidden" 
                    />
                  </div>
                )}
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-md shadow-teal-600/10 cursor-pointer animate-pulse"
              >
                <Sparkles className="h-4.5 w-4.5" />
                Create Sovereign Health Record
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
