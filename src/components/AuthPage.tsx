/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Lock, Mail, ArrowRight, ShieldCheck, RefreshCw, KeyRound, Globe, 
  Smartphone, User, CheckCircle, Fingerprint, KeySquare, HelpCircle,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Role } from "../types";

interface AuthPageProps {
  onLoginSuccess: (user: any) => void;
  isDarkMode: boolean;
  onBackToLanding: () => void;
}

export default function AuthPage({ onLoginSuccess, isDarkMode, onBackToLanding }: AuthPageProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'otp' | 'forgot'>('login');
  const [selectedRole, setSelectedRole] = useState<Role>('ASHA Worker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(30);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // OTP Timer countdown simulator
  useEffect(() => {
    let interval: any;
    if (authMode === 'otp' && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [authMode, otpTimer]);

  const rolesList: { role: Role; desc: string; icon: string; color: string }[] = [
    { role: 'ASHA Worker', desc: 'Frontline village surveys & care rounds', icon: '👩‍⚕️', color: 'border-teal-500/20 text-teal-600 dark:text-teal-400 bg-teal-50/50 dark:bg-teal-950/20' },
    { role: 'ANM', desc: 'Vaccinations & health sub-centre manager', icon: '👩‍🔬', color: 'border-blue-500/20 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/20' },
    { role: 'Doctor', desc: 'Clinical validation & hospital consults', icon: '👨‍⚕️', color: 'border-purple-500/20 text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20' },
    { role: 'Patient', desc: 'Personal metrics, scans & appointment access', icon: '🤰', color: 'border-pink-500/20 text-pink-600 dark:text-pink-400 bg-pink-50/50 dark:bg-pink-950/20' },
    { role: 'District Officer', desc: 'Outbreak heatmaps & worker management', icon: '👔', color: 'border-amber-500/20 text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20' },
    { role: 'Admin', desc: 'Global configuration & secure audit logs', icon: '⚙️', color: 'border-slate-500/20 text-slate-600 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-950/20' }
  ];

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    // Assign preset roles based on credentials or standard values
    let mockEmail = email.trim() || `${selectedRole.toLowerCase().replace(" ", "")}@gramhealth.ai`;
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: mockEmail })
      });
      const data = await res.json();
      
      // Override mock API role if user explicitly selected a role on the UI card
      data.user.role = selectedRole;
      if (selectedRole === 'Doctor') {
        data.user.name = "Dr. Alok Sen";
        data.user.facility = "Pipri Primary Health Centre (PHC)";
      } else if (selectedRole === 'District Officer') {
        data.user.name = "Chetna Deshpande";
        data.user.facility = "Nagpur Health Division HQ";
      } else if (selectedRole === 'Patient') {
        data.user.name = "Lakshmi Bai";
        data.user.id = "pat-1";
        data.user.facility = "Pipri Sub-Centre Home Monitor";
      } else if (selectedRole === 'ANM') {
        data.user.name = "Sunita Deshmukh";
        data.user.facility = "Khadri Sub-Centre";
      } else if (selectedRole === 'Admin') {
        data.user.name = "Sanjay Kumar";
        data.user.facility = "Sovereign Health Cluster Server Core";
      } else {
        data.user.name = "Rani Shinde";
        data.user.facility = "Pipri Sub-Centre";
      }

      setSuccessMessage(`Welcome back, ${data.user.name}! Initiating OTP Verification...`);
      setPhoneNumber(data.user.phone || "+91 88888 77777");
      
      setTimeout(() => {
        setAuthMode('otp');
        setSuccessMessage('');
      }, 1000);
    } catch (err) {
      setErrorMessage("Secure login connection failed. Please check network.");
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const joinedOtp = otpCode.join("");
    if (joinedOtp.length < 6) {
      setErrorMessage("Please complete the 6-digit verification code.");
      return;
    }

    setSuccessMessage("Identity verified successfully! Loading workspace...");
    
    setTimeout(() => {
      // Reconstruct user payload based on selected role
      let finalUser = {
        id: selectedRole === 'Patient' ? 'pat-1' : 'u-1',
        name: selectedRole === 'Doctor' ? 'Dr. Alok Sen' : selectedRole === 'District Officer' ? 'Chetna Deshpande' : selectedRole === 'Patient' ? 'Lakshmi Bai' : selectedRole === 'ANM' ? 'Sunita Deshmukh' : selectedRole === 'Admin' ? 'Sanjay Kumar' : 'Rani Shinde',
        email: email || `${selectedRole.toLowerCase().replace(" ", "")}@gramhealth.ai`,
        role: selectedRole,
        village: selectedRole === 'Patient' ? 'Pipri' : selectedRole === 'ANM' ? 'Khadri' : 'Pipri',
        facility: selectedRole === 'Doctor' ? 'Pipri Primary Health Centre (PHC)' : selectedRole === 'District Officer' ? 'Nagpur Health Division HQ' : selectedRole === 'Patient' ? 'Pipri Sub-Centre Home Monitor' : selectedRole === 'ANM' ? 'Khadri Sub-Centre' : selectedRole === 'Admin' ? 'Sovereign Health Cluster Server Core' : 'Pipri Sub-Centre',
        phone: phoneNumber || "+91 88888 77777"
      };
      onLoginSuccess(finalUser);
    }, 1200);
  };

  const triggerSocialLogin = (provider: string) => {
    setSuccessMessage(`Connecting to government sovereign ${provider} identity gateway...`);
    setTimeout(() => {
      const finalUser = {
        id: "u-1",
        name: "Rani Shinde (GovVerified)",
        email: "ranishinde@gov.in",
        role: selectedRole,
        village: "Pipri",
        facility: "Pipri Sub-Centre",
        phone: "+91 88888 77777"
      };
      onLoginSuccess(finalUser);
    }, 1500);
  };

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;
    const nextOtp = [...otpCode];
    nextOtp[index] = element.value;
    setOtpCode(nextOtp);

    // Auto focus next input
    if (element.nextSibling && element.value !== "") {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  return (
    <div className={`min-h-screen py-12 px-4 flex items-center justify-center transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="absolute top-4 left-4">
        <button 
          onClick={onBackToLanding}
          className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs text-slate-600 dark:text-slate-300 hover:text-teal-600 cursor-pointer"
        >
          ← Back to Landing Page
        </button>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800/85 rounded-3xl overflow-hidden shadow-2xl relative">
        
        {/* Left Side Branding Frame */}
        <div className="md:col-span-5 bg-teal-600 dark:bg-teal-950/40 p-8 flex flex-col justify-between text-white relative">
          <div className="absolute inset-0 bg-linear-to-br from-teal-500/10 to-emerald-500/10 mix-blend-overlay" />
          
          <div className="space-y-4 relative z-10 text-left">
            <div className="h-10 w-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
              <KeySquare className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">Sovereign Healthcare Gateway</h3>
              <p className="text-xs text-teal-100/80 mt-1">Sovereign India health service portal integration active.</p>
            </div>
          </div>

          <div className="space-y-4 relative z-10 text-left">
            <div className="p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
              <p className="text-xs italic font-medium leading-relaxed">
                &ldquo;Frontline workers can securely authenticate via standard digital OTP registers to ensure clinical audit logs are captured correctly.&rdquo;
              </p>
              <span className="text-[10px] font-bold text-teal-200 mt-2 block">— Nagpur Health Authority</span>
            </div>
            
            <div className="flex items-center gap-2 text-[10px] text-teal-200/80 font-mono">
              <ShieldCheck className="h-4 w-4" />
              AES-256 ENCRYPTED TRACE ACTIVE
            </div>
          </div>
        </div>

        {/* Right Side Form Workspace */}
        <div className="md:col-span-7 p-8 flex flex-col justify-center text-left">
          
          <AnimatePresence mode="wait">
            {/* 1. LOGIN MODE */}
            {authMode === 'login' && (
              <motion.div 
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Access Your Workspace</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Select your authorized healthcare role to begin session auditing.</p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl flex items-center gap-2 text-xs text-red-700 dark:text-red-400 font-bold">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                {successMessage && (
                  <div className="p-3.5 bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-900/50 rounded-xl flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 font-bold">
                    <CheckCircle className="h-4.5 w-4.5 shrink-0 animate-bounce" />
                    {successMessage}
                  </div>
                )}

                {/* Role Selector Grid */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Authorized Role</label>
                  <div className="grid grid-cols-2 gap-2">
                    {rolesList.map((item) => (
                      <button
                        key={item.role}
                        type="button"
                        onClick={() => setSelectedRole(item.role)}
                        className={`p-3 border rounded-xl text-left transition-all relative overflow-hidden flex flex-col justify-between h-20 group cursor-pointer ${
                          selectedRole === item.role 
                            ? 'border-teal-500 dark:border-teal-400 ring-2 ring-teal-500/20 dark:ring-teal-400/20 bg-teal-50/20 dark:bg-teal-950/10' 
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30'
                        }`}
                      >
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <p className="text-xs font-black text-slate-900 dark:text-white">{item.role}</p>
                          <p className="text-[9px] text-slate-400 group-hover:text-slate-500 truncate mt-0.5">{item.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Auth Form */}
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Clinical Identity Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={`${selectedRole.toLowerCase().replace(" ", "")}@gramhealth.ai`}
                        className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-hidden focus:border-teal-500 dark:focus:border-teal-400 font-medium text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Secure Access PIN / Password</label>
                      <button type="button" onClick={() => setAuthMode('forgot')} className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300">Forgot?</button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-hidden focus:border-teal-500 dark:focus:border-teal-400 font-medium text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-md shadow-teal-600/10 cursor-pointer"
                  >
                    Authenticate Credentials
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </form>

                {/* Third party / Goverment Social Single Sign On */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sovereign SSO Gateway</span>
                    <span className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      type="button"
                      onClick={() => triggerSocialLogin("Ayushman Bharat ID")}
                      className="py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Fingerprint className="h-4 w-4 text-rose-500" />
                      Ayushman ID
                    </button>
                    <button 
                      type="button"
                      onClick={() => triggerSocialLogin("Digital India")}
                      className="py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Globe className="h-4 w-4 text-blue-500" />
                      Digital India SSO
                    </button>
                  </div>
                </div>

                <p className="text-center text-[11px] text-slate-400 font-semibold">
                  New clinical health worker? <button type="button" onClick={() => setAuthMode('signup')} className="text-teal-600 dark:text-teal-400 font-bold hover:underline">Register New Center</button>
                </p>
              </motion.div>
            )}

            {/* 2. OTP VERIFICATION MODE */}
            {authMode === 'otp' && (
              <motion.div 
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Verify Dynamic OTP Code</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    A secure 6-digit confirmation code has been dispatched to Nagpur district registered phone <span className="text-slate-800 dark:text-slate-200 font-bold">{phoneNumber}</span>.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl flex items-center gap-2 text-xs text-red-700 dark:text-red-400 font-bold">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                {successMessage && (
                  <div className="p-3.5 bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-900/50 rounded-xl flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 font-bold">
                    <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                    {successMessage}
                  </div>
                )}

                <form onSubmit={handleOtpSubmit} className="space-y-6">
                  {/* OTP Code Inputs */}
                  <div className="flex items-center justify-between gap-2.5">
                    {otpCode.map((data, index) => (
                      <input
                        key={index}
                        type="text"
                        name="otp"
                        maxLength={1}
                        value={data}
                        onChange={(e) => handleOtpChange(e.target, index)}
                        onFocus={(e) => e.target.select()}
                        className="w-12 h-12 text-center text-lg font-black bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 text-slate-900 dark:text-white outline-hidden"
                      />
                    ))}
                  </div>

                  <div className="text-center">
                    {otpTimer > 0 ? (
                      <p className="text-xs text-slate-500 font-medium">Resend secure code in <span className="text-slate-900 dark:text-white font-extrabold">{otpTimer}s</span></p>
                    ) : (
                      <button 
                        type="button" 
                        onClick={() => { setOtpTimer(30); setSuccessMessage("New OTP code dispatched!"); }}
                        className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-md shadow-teal-600/15 cursor-pointer"
                  >
                    Confirm & Complete Sign In
                    <CheckCircle className="h-4.5 w-4.5" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-center text-xs text-slate-400 font-bold hover:text-slate-500 cursor-pointer"
                  >
                    Cancel Verification & Go Back
                  </button>
                </form>
              </motion.div>
            )}

            {/* 3. SIGNUP / REGISTER CLINICAL CENTER */}
            {authMode === 'signup' && (
              <motion.div 
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Register Clinical Center</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Register a primary health sub-centre or CHC for the district network.</p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setSuccessMessage("Sovereign request registered! Loading workspace..."); setTimeout(() => onLoginSuccess({ id: 'u-1', name: 'Rani Shinde', role: selectedRole, facility: 'Pipri Sub-Centre' }), 1000); }} className="space-y-4 text-xs font-semibold">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-slate-500 dark:text-slate-400">Full Name</label>
                      <input required type="text" placeholder="e.g. Rani Shinde" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-slate-500 dark:text-slate-400">Authorized Worker ID</label>
                      <input required type="text" placeholder="e.g. ASHA-NGP-4022" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Assigned Sub-Centre / Facility Name</label>
                    <input required type="text" placeholder="e.g. Pipri Sub-Centre" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Mobile Number (OTP Enabled)</label>
                    <input required type="tel" placeholder="+91 88888 77777" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden" />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Submit Center Registry Request
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-center text-xs text-slate-400 font-bold hover:text-slate-500 cursor-pointer"
                  >
                    Already registered? Back to Sign In
                  </button>
                </form>
              </motion.div>
            )}

            {/* 4. FORGOT / RESET Access Key */}
            {authMode === 'forgot' && (
              <motion.div 
                key="forgot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Recover Secure Pin</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Verify your registered medical sub-centre ID to recover password credentials.</p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setSuccessMessage("Identity recovery code dispatched to your phone."); setTimeout(() => setAuthMode('otp'), 1000); }} className="space-y-4 text-xs font-semibold">
                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Registered Medical Email</label>
                    <input required type="email" placeholder="asha@gramhealth.ai" className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden" />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Dispatch Recovery Code
                    <KeyRound className="h-4 w-4" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-center text-xs text-slate-400 font-bold hover:text-slate-500 cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
