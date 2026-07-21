/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Settings, User, Languages, Shield, HelpCircle, Laptop, Bell, 
  Accessibility, Globe, CheckCircle, RefreshCw, Smartphone
} from "lucide-react";
import { Role } from "../types";

interface SettingsPanelProps {
  currentUser: any;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: string;
  onChangeLanguage: (lang: string) => void;
}

export default function SettingsPanel({ 
  currentUser, isDarkMode, onToggleTheme, language, onChangeLanguage 
}: SettingsPanelProps) {
  const [successMsg, setSuccessMsg] = useState("");
  const [largerText, setLargerText] = useState(false);
  const [offlineCaches, setOfflineCaches] = useState(true);

  const handleSave = () => {
    setSuccessMsg("System preferences updated and synchronized to district servers.");
    setTimeout(() => setSuccessMsg(""), 2000);
  };

  return (
    <div className="max-w-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl text-xs sm:text-sm text-slate-500 font-semibold text-left space-y-6">
      
      <div className="pb-3 border-b border-slate-100 dark:border-slate-850">
        <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5">
          <Settings className="h-5 w-5 text-teal-600" />
          Platform System Settings
        </h3>
        <p className="text-[11px] text-slate-400 font-medium mt-0.5">Customize operational language, local storage options, and security profiles.</p>
      </div>

      {successMsg && (
        <div className="p-3 bg-teal-50 dark:bg-teal-950/20 border border-teal-200 text-teal-700 rounded-xl flex items-center gap-2 font-bold text-xs">
          <CheckCircle className="h-4.5 w-4.5" />
          {successMsg}
        </div>
      )}

      {/* Visual Prefs */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Appearance & Languages</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Dark Mode toggle */}
          <div className="p-4 border border-slate-200 dark:border-slate-850 rounded-2xl flex items-center justify-between">
            <div>
              <p className="font-extrabold text-slate-900 dark:text-white">Dark Theme Interface</p>
              <p className="text-[10px] text-slate-400">Eye-safe twilight dark mode</p>
            </div>
            <button 
              onClick={onToggleTheme}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${isDarkMode ? 'bg-teal-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
            >
              {isDarkMode ? "Enabled" : "Disabled"}
            </button>
          </div>

          {/* Operational Language */}
          <div className="p-4 border border-slate-200 dark:border-slate-850 rounded-2xl flex items-center justify-between">
            <div>
              <p className="font-extrabold text-slate-900 dark:text-white">Regional Care Language</p>
              <p className="text-[10px] text-slate-400">Default dictionary translation</p>
            </div>
            <select 
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value)}
              className="p-1.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-lg font-bold"
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी (Hindi)</option>
              <option value="Marathi">मराठी (Marathi)</option>
              <option value="Tamil">தமிழ் (Tamil)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Accessibility Preferences */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Accessibility & Offline Sync</h4>

        <div className="space-y-3">
          <div className="p-4 border border-slate-200 dark:border-slate-850 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Accessibility className="h-5 w-5 text-teal-600" />
              <div>
                <p className="font-extrabold text-slate-900 dark:text-white">Larger Interactive Buttons</p>
                <p className="text-[10px] text-slate-400">Enlarges touch target vectors to 44px for field use</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={largerText}
              onChange={(e) => setLargerText(e.target.checked)}
              className="h-4.5 w-4.5 accent-teal-600 cursor-pointer"
            />
          </div>

          <div className="p-4 border border-slate-200 dark:border-slate-850 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-teal-600" />
              <div>
                <p className="font-extrabold text-slate-900 dark:text-white">Offline-First Synced Storage</p>
                <p className="text-[10px] text-slate-400">Cache patient records locally to enable zero-connectivity operations</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={offlineCaches}
              onChange={(e) => setOfflineCaches(e.target.checked)}
              className="h-4.5 w-4.5 accent-teal-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <button 
        onClick={handleSave}
        className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase cursor-pointer"
      >
        Save System Preferences
      </button>

    </div>
  );
}
