/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  BarChart2, TrendingUp, AlertTriangle, Activity, Sparkles, MapPin, 
  Award, HeartPulse, Shield, RefreshCw
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from "recharts";

interface EnterpriseAnalyticsProps {
  analyticsData: any;
  isDarkMode: boolean;
}

export default function EnterpriseAnalytics({ analyticsData, isDarkMode }: EnterpriseAnalyticsProps) {
  
  // High fidelity default mock data if analyticsData is null
  const fallbackVillageStats = [
    { villageName: "Pipri", healthScore: 78.5, population: 1420, vaccinatedPercentage: 92.4, highRiskPregnanciesCount: 3, diabetesCount: 8, hypertensionCount: 16 },
    { villageName: "Khadri", healthScore: 81.2, population: 890, vaccinatedPercentage: 95.0, highRiskPregnanciesCount: 1, diabetesCount: 4, hypertensionCount: 9 },
    { villageName: "Mansar", healthScore: 69.4, population: 1750, vaccinatedPercentage: 84.1, highRiskPregnanciesCount: 5, diabetesCount: 12, hypertensionCount: 22 },
    { villageName: "Bhandara", healthScore: 84.8, population: 2100, vaccinatedPercentage: 97.2, highRiskPregnanciesCount: 2, diabetesCount: 7, hypertensionCount: 14 }
  ];

  const fallbackDiseaseTrends = [
    { month: "Jan", malaria: 4, dengue: 2, diarrhea: 28 },
    { month: "Feb", malaria: 3, dengue: 1, diarrhea: 20 },
    { month: "Mar", malaria: 6, dengue: 3, diarrhea: 35 },
    { month: "Apr", malaria: 12, dengue: 8, diarrhea: 54 },
    { month: "May", malaria: 24, dengue: 18, diarrhea: 72 },
    { month: "Jun", malaria: 42, dengue: 35, diarrhea: 98 },
    { month: "Jul", malaria: 38, dengue: 40, diarrhea: 88 }
  ];

  const fallbackImmunization = [
    { vaccine: "BCG", percentage: 98 },
    { vaccine: "OPV 3", percentage: 94 },
    { vaccine: "Pentavalent 3", percentage: 92 },
    { vaccine: "Measles-Rubella 1", percentage: 89 },
    { vaccine: "DPT Booster 1", percentage: 81 }
  ];

  const villageStats = analyticsData?.villageStats || fallbackVillageStats;
  const diseaseTrends = analyticsData?.diseaseTrends || fallbackDiseaseTrends;
  const immunizationCoverage = analyticsData?.immunizationCoverage || fallbackImmunization;

  return (
    <div className="space-y-6 text-left">
      
      {/* Analytics Banner */}
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-xs space-y-2">
        <div className="inline-flex items-center gap-1 text-xs font-black text-blue-700 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
          <Sparkles className="h-4 w-4" />
          Nagpur District Health Outbreak Surveillance Gateway
        </div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">Epidemiological Surveillance Dashboard</h2>
        <p className="text-xs text-slate-500">Autonomous disease forecasting model running on centralized health registries.</p>
      </div>

      {/* Primary Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Outbreak trends Area chart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
            <TrendingUp className="h-4.5 w-4.5 text-blue-600" />
            Seasonal Disease Trends (Monthly Case Counts)
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={diseaseTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="malaria" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.05} strokeWidth={2} />
                <Area type="monotone" dataKey="dengue" stroke="#ec4899" fill="#ec4899" fillOpacity={0.05} strokeWidth={2} />
                <Area type="monotone" dataKey="diarrhea" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.05} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Immunization coverage Bar chart */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
            <Award className="h-4.5 w-4.5 text-teal-600" />
            Immunization Coverage Indexes (%)
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={immunizationCoverage}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="vaccine" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip />
                <Bar dataKey="percentage" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Village stats index tables */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-850">
          <h3 className="text-sm font-bold text-slate-850 dark:text-white">Nagpur Sub-centre Health Scores</h3>
        </div>

        <table className="w-full text-left text-xs font-semibold text-slate-600">
          <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-100">
            <tr>
              <th className="p-4">Sub-centre Village</th>
              <th className="p-4">Population</th>
              <th className="p-4">Maternal Risk Alerts</th>
              <th className="p-4">Hypertension Casecount</th>
              <th className="p-4">Sovereign Health Index</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
            {villageStats.map((item: any, i: number) => (
              <tr key={i} className="hover:bg-slate-50/50">
                <td className="p-4 text-slate-900 dark:text-white font-bold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {item.villageName}
                </td>
                <td className="p-4 text-slate-800 dark:text-slate-200">{item.population}</td>
                <td className="p-4 text-rose-600 font-extrabold">{item.highRiskPregnanciesCount} active</td>
                <td className="p-4 text-slate-800 dark:text-slate-200">{item.hypertensionCount} cases</td>
                <td className="p-4">
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
                    item.healthScore > 80 
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}>
                    {item.healthScore.toFixed(1)} / 100
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
