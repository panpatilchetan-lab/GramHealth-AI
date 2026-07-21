/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Shield, UserCheck, Database, ClipboardList, Sparkles, MapPin, 
  RefreshCw, CheckCircle, AlertCircle
} from "lucide-react";
import { AuditLog, Role } from "../types";

interface AdminPanelProps {
  auditTrail: AuditLog[];
  isDarkMode: boolean;
}

export default function AdminPanel({ auditTrail, isDarkMode }: AdminPanelProps) {
  
  const systemUsers = [
    { name: "Rani Shinde", role: "ASHA Worker" as Role, center: "Pipri Sub-Centre", status: "Active" },
    { name: "Dr. Alok Sen", role: "Doctor" as Role, center: "Pipri PHC", status: "Active" },
    { name: "Sunita Deshmukh", role: "ANM" as Role, center: "Khadri Sub-Centre", status: "Active" },
    { name: "Chetna Deshpande", role: "District Officer" as Role, center: "Nagpur Health Division", status: "Active" }
  ];

  return (
    <div className="space-y-6 text-left">
      
      {/* Admin Panel Header */}
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-xs space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-black text-purple-700 bg-purple-50 dark:bg-purple-950/40 px-3 py-1 rounded-full">
          <Shield className="h-4 w-4" />
          Sovereign Security & Governance Audit Portal
        </div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">Global Clinical System Governance</h2>
        <p className="text-xs text-slate-500 font-medium">Trace all real-time patient record lookups, prescriptions Vision scans, and authentication logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* User Role Management */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
            <UserCheck className="h-4.5 w-4.5 text-teal-600" />
            Registered Field Coordinators
          </h3>

          <div className="space-y-3">
            {systemUsers.map((user, i) => (
              <div key={i} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <p className="font-extrabold text-slate-900 dark:text-white">{user.name}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{user.center}</p>
                </div>

                <div className="text-right">
                  <span className="text-[9px] font-black px-2 py-0.5 bg-teal-50 text-teal-700 rounded-full">
                    {user.role}
                  </span>
                  <p className="text-[9px] text-emerald-600 font-extrabold mt-1">● Active</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Trails list */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
            <ClipboardList className="h-4.5 w-4.5 text-blue-600" />
            Cryptographic Access Logs (Sovereign Audits)
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-850 max-h-96 overflow-y-auto pr-2">
            {auditTrail.map((log) => (
              <div key={log.id} className="py-3 flex flex-col sm:flex-row justify-between gap-2 text-xs">
                <div className="space-y-1">
                  <p className="font-extrabold text-slate-900 dark:text-white">
                    {log.action}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {log.details}
                  </p>
                </div>

                <div className="text-left sm:text-right text-[10px] text-slate-400 font-medium">
                  <p className="font-extrabold text-slate-600 dark:text-slate-300">
                    By {log.userName} ({log.userRole})
                  </p>
                  <p className="mt-0.5">IP: {log.ipAddress} | {new Date(log.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
