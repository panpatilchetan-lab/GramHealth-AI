/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Check, User, Globe, Shield, MapPin, Sparkles, BookOpen, 
  ArrowLeft, ArrowRight, HelpCircle, Laptop, Camera, Map, Mic
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface OnboardingWizardProps {
  initialUser: any;
  onComplete: (updatedUser: any) => void;
  isDarkMode: boolean;
}

export default function OnboardingWizard({ initialUser, onComplete, isDarkMode }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [role, setRole] = useState(initialUser.role || "ASHA Worker");
  const [name, setName] = useState(initialUser.name || "");
  const [phone, setPhone] = useState(initialUser.phone || "");
  const [facility, setFacility] = useState(initialUser.facility || "Pipri Sub-Centre");
  const [language, setLanguage] = useState("English");
  const [permissions, setPermissions] = useState({
    camera: true,
    location: true,
    mic: false
  });
  const [tutorialIndex, setTutorialIndex] = useState(0);

  const steps = [
    { num: 1, title: "Role Confirmation" },
    { num: 2, title: "Profile Details" },
    { num: 3, title: "Healthcare Center" },
    { num: 4, title: "Language Setup" },
    { num: 5, title: "Device Permissions" },
    { num: 6, title: "Interactive Guide" }
  ];

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    } else {
      const finalUser = {
        ...initialUser,
        role,
        name,
        phone,
        facility,
        language,
        onboardingCompleted: true
      };
      onComplete(finalUser);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const tutorialSlides = [
    {
      title: "Run Multilingual Symptoms Screener",
      desc: "Use the Clinical Triage tab to check 15+ acute symptoms. The agent calculates danger indicators and recommends immediate local OTC remedies.",
      image: "📋"
    },
    {
      title: "Prescription OCR Scanning",
      desc: "Instantly capture or upload printed medical records. Gemini Vision OCR extracts vitals and synchronizes medication histories.",
      image: "📷"
    },
    {
      title: "Outbreak Surveillance Dashboard",
      desc: "District officers track heatmaps, active pregnancies, vaccine coverage, and community hospital stock indices.",
      image: "📊"
    }
  ];

  return (
    <div className={`min-h-screen py-12 px-4 flex items-center justify-center transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800/85 rounded-3xl p-8 shadow-2xl relative text-left">
        
        {/* Wizard Steps Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-bold">
              {currentStep}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Step {currentStep} of 6: {steps[currentStep-1].title}
            </span>
          </div>
          <div className="flex gap-1">
            {steps.map((s) => (
              <span 
                key={s.num} 
                className={`h-1.5 w-6 rounded-full transition-all ${s.num <= currentStep ? 'bg-teal-600' : 'bg-slate-200 dark:bg-slate-800'}`} 
              />
            ))}
          </div>
        </div>

        {/* Form Workspace */}
        <div className="min-h-80 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div 
                key="step-1" 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Confirm Your Sovereign Role</h4>
                  <p className="text-xs text-slate-500 mt-1">Please confirm your active clinical assignment in Nagpur district.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {["ASHA Worker", "ANM", "Doctor", "District Officer", "Patient"].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`p-4 border rounded-2xl text-left transition-all cursor-pointer ${
                        role === r 
                          ? 'border-teal-500 ring-2 ring-teal-500/10 bg-teal-50/10' 
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{r}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Authorized health operations coordinator.</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div 
                key="step-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 text-xs font-semibold"
              >
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Profile Details</h4>
                  <p className="text-xs text-slate-500 mt-1">Add your display coordinates for localized secure communication logs.</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-slate-500 dark:text-slate-400">Display Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rani Shinde"
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-hidden focus:border-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 dark:text-slate-400">OTP Enabled Phone Number</label>
                    <input 
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 88888 77777"
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-hidden focus:border-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div 
                key="step-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Healthcare Facility Mapping</h4>
                  <p className="text-xs text-slate-500 mt-1">Map your operations to any local sub-centre or CHC center.</p>
                </div>

                <div className="space-y-2">
                  {[
                    "Pipri Sub-Centre",
                    "Khadri Sub-Centre",
                    "Pipri Primary Health Centre (PHC)",
                    "Ramtek Community Health Centre (CHC)",
                    "District Health Division Nagpur"
                  ].map((fac) => (
                    <button
                      key={fac}
                      onClick={() => setFacility(fac)}
                      className={`w-full p-3.5 border rounded-xl text-left transition-all flex items-center justify-between cursor-pointer ${
                        facility === fac 
                          ? 'border-teal-500 bg-teal-50/15 text-slate-900 dark:text-white font-bold' 
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-850'
                      }`}
                    >
                      <span className="text-xs sm:text-sm">{fac}</span>
                      {facility === fac && <Check className="h-4.5 w-4.5 text-teal-600" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div 
                key="step-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Active Operational Language</h4>
                  <p className="text-xs text-slate-500 mt-1">Select your primary clinical translation preference for regional care.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { lang: "English", native: "English" },
                    { lang: "Hindi", native: "हिन्दी" },
                    { lang: "Marathi", native: "मराठी" },
                    { lang: "Tamil", native: "தமிழ்" },
                    { lang: "Kannada", native: "ಕನ್ನಡ" },
                    { lang: "Gujarati", native: "ગુજરાતી" }
                  ].map((item) => (
                    <button
                      key={item.lang}
                      onClick={() => setLanguage(item.lang)}
                      className={`p-4 border rounded-2xl text-left transition-all flex justify-between items-center cursor-pointer ${
                        language === item.lang 
                          ? 'border-teal-500 bg-teal-50/10' 
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-400">{item.lang}</p>
                        <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">{item.native}</p>
                      </div>
                      {language === item.lang && <Check className="h-5 w-5 text-teal-600" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 5 && (
              <motion.div 
                key="step-5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">App Frame Permissions</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Allow secure hardware connections to enable OCR camera captures, medical GPS mapping, and vocal first-aid logs.</p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Camera className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-900 dark:text-white">Prescription Vision Scan (Camera)</h5>
                        <p className="text-[10px] text-slate-400">Enables automatic prescription text extraction.</p>
                      </div>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={permissions.camera}
                      onChange={(e) => setPermissions({ ...permissions, camera: e.target.checked })}
                      className="h-4.5 w-4.5 accent-teal-600 rounded-sm"
                    />
                  </div>

                  <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <Map className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-900 dark:text-white">GPS Outreach Coordinates (Location)</h5>
                        <p className="text-[10px] text-slate-400">Enables dynamic ambulance dispatch logs.</p>
                      </div>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={permissions.location}
                      onChange={(e) => setPermissions({ ...permissions, location: e.target.checked })}
                      className="h-4.5 w-4.5 accent-teal-600 rounded-sm"
                    />
                  </div>

                  <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-purple-50 dark:bg-purple-950/40 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400">
                        <Mic className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-900 dark:text-white">Bilingual Audio Logs (Microphone)</h5>
                        <p className="text-[10px] text-slate-400">Supports vocal symptom summaries.</p>
                      </div>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={permissions.mic}
                      onChange={(e) => setPermissions({ ...permissions, mic: e.target.checked })}
                      className="h-4.5 w-4.5 accent-teal-600 rounded-sm"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 6 && (
              <motion.div 
                key="step-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Interactive Platform Tutorial</h4>
                  <p className="text-xs text-slate-500 mt-1">Review the basic digital health coordination steps before loading workspace.</p>
                </div>

                <div className="p-6 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl text-center space-y-4">
                  <span className="text-5xl block">{tutorialSlides[tutorialIndex].image}</span>
                  <div className="space-y-1">
                    <h5 className="text-sm font-black text-slate-900 dark:text-white">{tutorialSlides[tutorialIndex].title}</h5>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{tutorialSlides[tutorialIndex].desc}</p>
                  </div>
                  
                  <div className="flex justify-center gap-1.5">
                    {tutorialSlides.map((_, i) => (
                      <button 
                        key={i} 
                        onClick={() => setTutorialIndex(i)}
                        className={`h-2 w-2 rounded-full cursor-pointer ${tutorialIndex === i ? 'bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'}`} 
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-850 mt-6">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                currentStep === 1 
                  ? 'text-slate-300 pointer-events-none' 
                  : 'text-slate-600 hover:text-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <button
              onClick={handleNext}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center gap-1 shadow-md shadow-teal-600/10 cursor-pointer"
            >
              {currentStep === 6 ? "Launch Workspace" : "Continue"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
