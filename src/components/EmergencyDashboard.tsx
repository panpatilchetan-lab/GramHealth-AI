/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ShieldAlert, PhoneCall, AlertTriangle, MapPin, Sparkles, Send, 
  Clock, Activity, Map, ArrowUpRight, CheckCircle, Home
} from "lucide-react";
import { EmergencyCase } from "../types";
import { VILLAGES } from "../data";

interface EmergencyDashboardProps {
  emergencies: EmergencyCase[];
  onDispatch: (emgData: any) => void;
  isDarkMode: boolean;
}

export default function EmergencyDashboard({ emergencies, onDispatch, isDarkMode }: EmergencyDashboardProps) {
  const [emgName, setEmgName] = useState("");
  const [emgVillage, setEmgVillage] = useState("Pipri");
  const [emgSymptoms, setEmgSymptoms] = useState("");
  const [emgSeverity, setEmgSeverity] = useState<'Critical' | 'Severe'>("Critical");

  const referralHospitals = [
    { name: "Pipri Primary Health Centre (PHC)", type: "PHC", beds: 4, distance: "2 km", status: "Active Capacity", contact: "+91-712-40112" },
    { name: "Ramtek Community Health Centre (CHC)", type: "CHC", beds: 18, distance: "11 km", status: "Active Capacity", contact: "+91-712-40114" },
    { name: "District General Hospital Nagpur", type: "District Hospital", beds: 42, distance: "38 km", status: "Active Capacity", contact: "+91-712-40220" }
  ];

  const bloodInventory = [
    { type: "O+ Positive", units: "12 units available", PHC: "Ramtek CHC" },
    { type: "B+ Positive", units: "8 units available", PHC: "District Hospital" },
    { type: "A+ Positive", units: "Low Stock (2 units)", PHC: "Pipri PHC" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emgName || !emgSymptoms) {
      alert("Please complete patient name and active symptoms parameters.");
      return;
    }

    const payload = {
      patientName: emgName,
      village: emgVillage,
      symptoms: emgSymptoms,
      severity: emgSeverity
    };

    onDispatch(payload);
    setEmgName("");
    setEmgSymptoms("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
      
      {/* Left side dispatch form */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-xs space-y-4">
        <div className="space-y-1">
          <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1 text-rose-600">
            <ShieldAlert className="h-5 w-5 animate-pulse" />
            Trigger Emergency SOS
          </h4>
          <p className="text-xs text-slate-500 font-medium">Instantly coordinate medical evacuations and dispatch Nagpur district ambulances.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div className="space-y-1.5">
            <label className="text-slate-500 dark:text-slate-400">Patient Name</label>
            <input 
              required 
              type="text" 
              value={emgName}
              onChange={(e) => setEmgName(e.target.value)}
              // Oh wait, the state name is emgName, let's fix that
              placeholder="e.g. Savitri Kadam"
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden focus:border-rose-500 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-slate-500 dark:text-slate-400">Village Location</label>
              <select 
                value={emgVillage}
                onChange={(e) => setEmgVillage(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white"
              >
                {VILLAGES.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 dark:text-slate-400">Severity Index</label>
              <select 
                value={emgSeverity}
                onChange={(e) => setEmgSeverity(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden text-slate-900 dark:text-white"
              >
                <option value="Critical">Critical (Sepsis, Hemorrhage)</option>
                <option value="Severe">Severe (High Fever, Injury)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-500 dark:text-slate-400">Active Symptoms / Trauma parameters</label>
            <textarea 
              required
              rows={3}
              value={emgSymptoms}
              onChange={(e) => setEmgSymptoms(e.target.value)}
              placeholder="e.g. Postpartum hemorrhage, high grade pediatric malaria convulsions..."
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-hidden focus:border-rose-500 text-slate-900 dark:text-white"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/10 cursor-pointer animate-pulse"
          >
            <PhoneCall className="h-4 w-4" />
            Dispatch Ambulance Gateway
          </button>
        </form>
      </div>

      {/* Right side hospital lists & active logs */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Referral Referral hospitals capacity */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-3xl shadow-xs space-y-4">
          <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Referral Hospital Capacity</h4>
          
          <div className="space-y-3 text-xs">
            {referralHospitals.map((h, i) => (
              <div key={i} className="p-3.5 border border-slate-150 dark:border-slate-800 rounded-2xl flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-extrabold text-slate-900 dark:text-white">{h.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium">Distance: {h.distance} | Hotline: {h.contact}</p>
                </div>

                <div className="text-right space-y-1">
                  <span className="text-[9px] font-black px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                    {h.beds} ICU beds available
                  </span>
                  <p className="text-[10px] text-slate-400 font-bold">{h.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Emergency Dispatch Logs */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-3xl shadow-xs space-y-3">
          <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Active Evacuation Coordinates</h4>
          
          <div className="divide-y divide-slate-100 dark:divide-slate-850">
            {emergencies.map((emg) => (
              <div key={emg.id} className="py-3 flex justify-between items-center text-xs">
                <div>
                  <p className="font-extrabold text-slate-900 dark:text-white">{emg.patientName} ({emg.village})</p>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">Dispatched: {emg.ambulanceId} ➜ {emg.targetHospital}</p>
                </div>

                <span className="text-[9px] font-black px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 uppercase">
                  {emg.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
