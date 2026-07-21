/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Redesigned Premium Authentication Gateway - GramHealth AI
 */

import React, { useState, useEffect } from "react";
import { 
  Lock, Mail, ArrowRight, ShieldCheck, RefreshCw, KeyRound, Globe, 
  Smartphone, User, CheckCircle, Fingerprint, KeySquare, HelpCircle,
  AlertTriangle, Eye, EyeOff, Shield, Check, Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Role } from "../types";

interface AuthPageProps {
  onLoginSuccess: (user: any) => void;
  isDarkMode: boolean;
  onBackToLanding: () => void;
}

export default function AuthPage({ onLoginSuccess, isDarkMode, onBackToLanding }: AuthPageProps) {
  // Enhanced Auth Modes representing premium onboarding pages
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'otp' | 'forgot' | 'reset' | 'email-verify'>('login');
  const [selectedRole, setSelectedRole] = useState<Role>('ASHA Worker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Password strength calculation
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, text: "Weak", color: "bg-red-500" });

  useEffect(() => {
    if (!password) {
      setPasswordStrength({ score: 0, text: "None", color: "bg-slate-200" });
      return;
    }
    let score = 0;
    if (password.length >= 6) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    let text = "Weak";
    let color = "bg-red-500";
    if (score === 2) {
      text = "Medium";
      color = "bg-amber-500";
    } else if (score >= 3) {
      text = "Strong";
      color = "bg-emerald-500";
    }
    setPasswordStrength({ score, text, color });
  }, [password]);

  // OTP Timer countdown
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
    
    // Quick validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mockEmail = email.trim();
    if (mockEmail && !emailRegex.test(mockEmail)) {
      setErrorMessage("Please enter a valid clinical identity email.");
      return;
    }

    setIsLoading(true);
    if (!mockEmail) {
      mockEmail = `${selectedRole.toLowerCase().replace(" ", "")}@gramhealth.ai`;
    }
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: mockEmail })
      });
      const data = await res.json();
      
      // Override mock API role based on manual selection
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

      setPhoneNumber(data.user.phone || "+91 88888 77777");
      
      setTimeout(() => {
        setIsLoading(false);
        setSuccessMessage(`Welcome back, ${data.user.name}! Secure login verified.`);
        setTimeout(() => {
          setAuthMode('otp');
          setSuccessMessage('');
        }, 1000);
      }, 1200);
    } catch (err) {
      setIsLoading(false);
      setErrorMessage("Secure login connection failed. Sovereign server is offline.");
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const joinedOtp = otpCode.join("");
    if (joinedOtp.length < 6) {
      setErrorMessage("Please complete the 6-digit verification code.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage("Identity verified successfully! Loading workspace...");
      
      setTimeout(() => {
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
      }, 1000);
    }, 1200);
  };

  const triggerSocialLogin = (provider: string) => {
    setIsLoading(true);
    setSuccessMessage(`Connecting to government sovereign ${provider} identity gateway...`);
    setTimeout(() => {
      setIsLoading(false);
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
      
      {/* Back button */}
      <div className="absolute top-4 left-4">
        <button 
          onClick={onBackToLanding}
          className="text-xs font-bold px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-slate-600 dark:text-slate-300 hover:text-teal-600 cursor-pointer"
        >
          ← Back to Landing
        </button>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl relative min-h-[600px]">
        
        {/* Left Side Branding Frame */}
        <div className="md:col-span-5 bg-teal-600 dark:bg-teal-950 p-8 flex flex-col justify-between text-white relative">
          <div className="absolute inset-0 bg-linear-to-br from-teal-500/10 to-emerald-500/10 mix-blend-overlay" />
          
          <div className="space-y-4 relative z-10 text-left">
            <div className="h-12 w-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/20">
              <KeySquare className="h-6 w-6 text-teal-200" />
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tight">Sovereign Identity Gateway</h3>
              <p className="text-xs text-teal-100/70 mt-1">Unified secure sign-in and credential verification active.</p>
            </div>
          </div>

          {/* Graphical Handshake visualization */}
          <div className="py-6 border-y border-white/10 text-left relative z-10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-200">
              <Shield className="h-4 w-4" />
              Material 3 Security Layer
            </div>
            <p className="text-[11px] text-teal-100/85 leading-relaxed font-medium">
              Every connection is securely verified via state registers, supporting digital audits and real-time offline synchronization.
            </p>
          </div>

          <div className="space-y-3 relative z-10 text-left">
            <div className="flex items-center gap-2 text-[10px] text-teal-200 font-mono tracking-wider">
              <ShieldCheck className="h-4 w-4" />
              AES-256 ENCRYPTED TRANSACTION PROTOCOL
            </div>
          </div>
        </div>

        {/* Right Side Form Workspace */}
        <div className="md:col-span-7 p-8 flex flex-col justify-center text-left relative">
          
          <AnimatePresence mode="wait">
            {/* 1. LOGIN MODE */}
            {authMode === 'login' && (
              <motion.div 
                key="login"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Access Your Workspace</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Select your authorized healthcare role to begin secure logs.</p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-2xl flex items-center gap-2 text-xs text-red-700 dark:text-red-400 font-bold">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                {successMessage && (
                  <div className="p-3.5 bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-900/50 rounded-2xl flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 font-bold">
                    <CheckCircle className="h-4.5 w-4.5 shrink-0 animate-bounce" />
                    {successMessage}
                  </div>
                )}

                {/* Role Selector Grid */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">Authorized Role</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {rolesList.map((item) => (
                      <button
                        key={item.role}
                        type="button"
                        onClick={() => setSelectedRole(item.role)}
                        className={`p-3 border rounded-2xl text-left transition-all flex flex-col justify-between h-20 group cursor-pointer ${
                          selectedRole === item.role 
                            ? 'border-teal-500 ring-2 ring-teal-500/15 bg-teal-50/10 dark:bg-teal-950/10' 
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
                        }`}
                      >
                        <span className="text-lg">{item.icon}</span>
                        <div>
                          <p className="text-xs font-black text-slate-900 dark:text-white">{item.role}</p>
                          <p className="text-[9px] text-slate-400 truncate mt-0.5">{item.desc}</p>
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
                      <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={`${selectedRole.toLowerCase().replace(" ", "")}@gramhealth.ai`}
                        className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-hidden focus:border-teal-500 text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Secure Access PIN / Password</label>
                      <button type="button" onClick={() => setAuthMode('forgot')} className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400">Forgot PIN?</button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-3 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-hidden focus:border-teal-500 text-slate-900 dark:text-white font-medium"
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Password Strength Indicator if password entered */}
                  {password && (
                    <div className="space-y-1 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-150 dark:border-slate-800">
                      <div className="flex justify-between items-center text-[10px] font-bold">
                        <span className="text-slate-400">PIN Strength:</span>
                        <span className="text-slate-600 dark:text-slate-300 font-extrabold">{passwordStrength.text}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${passwordStrength.color} transition-all`} style={{ width: `${(passwordStrength.score / 4) * 100}%` }} />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={rememberMe} 
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 accent-teal-600 rounded-md"
                      />
                      Remember this center
                    </label>
                  </div>

                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-600/10 cursor-pointer"
                  >
                    {isLoading ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        Authenticate Credentials
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Government SSO Single Sign On */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sovereign India SSO</span>
                    <span className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      type="button"
                      onClick={() => triggerSocialLogin("Ayushman Bharat ID")}
                      className="py-3 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Fingerprint className="h-4 w-4 text-rose-500" />
                      Ayushman ABHA ID
                    </button>
                    <button 
                      type="button"
                      onClick={() => triggerSocialLogin("Digital India")}
                      className="py-3 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Globe className="h-4 w-4 text-blue-500" />
                      Digital India SSO
                    </button>
                  </div>
                </div>

                <p className="text-center text-xs text-slate-400 font-semibold">
                  New clinical health center? <button type="button" onClick={() => setAuthMode('signup')} className="text-teal-600 dark:text-teal-400 font-bold hover:underline">Register New Center</button>
                </p>
              </motion.div>
            )}

            {/* 2. OTP VERIFICATION MODE */}
            {authMode === 'otp' && (
              <motion.div 
                key="otp"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Verify Dynamic OTP Code</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                    A secure 6-digit verification code has been dispatched to your registered mobile <span className="text-slate-800 dark:text-slate-200 font-black">{phoneNumber}</span>.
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
                  <div className="flex items-center justify-between gap-2">
                    {otpCode.map((data, index) => (
                      <input
                        key={index}
                        type="text"
                        name="otp"
                        maxLength={1}
                        value={data}
                        onChange={(e) => handleOtpChange(e.target, index)}
                        onFocus={(e) => e.target.select()}
                        className="w-11 h-11 text-center text-lg font-black bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 text-slate-900 dark:text-white outline-hidden"
                      />
                    ))}
                  </div>

                  <div className="text-center">
                    {otpTimer > 0 ? (
                      <p className="text-xs text-slate-500 font-medium">Resend secure code in <span className="text-slate-900 dark:text-white font-extrabold">{otpTimer}s</span></p>
                    ) : (
                      <button 
                        type="button" 
                        onClick={() => { setOtpTimer(30); setSuccessMessage("New secure OTP dispatched!"); }}
                        className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>

                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-600/15 cursor-pointer"
                  >
                    {isLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <>Confirm Sign In <CheckCircle className="h-4.5 w-4.5" /></>}
                  </button>

                  <button 
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-center text-xs text-slate-400 font-bold hover:text-slate-500 cursor-pointer"
                  >
                    Cancel & Go Back
                  </button>
                </form>
              </motion.div>
            )}

            {/* 3. SIGNUP / REGISTER CLINICAL CENTER */}
            {authMode === 'signup' && (
              <motion.div 
                key="signup"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Register Clinical Center</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">Register a primary health sub-centre or CHC for the sovereign network.</p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setAuthMode('email-verify'); }} className="space-y-4 text-xs font-semibold">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-slate-500 dark:text-slate-400">Full Name</label>
                      <input required type="text" placeholder="Rani Shinde" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-slate-500 dark:text-slate-400">Sovereign ID</label>
                      <input required type="text" placeholder="ASHA-NGP-4022" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Facility / Center Name</label>
                    <input required type="text" placeholder="Pipri Sub-Centre" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Mobile Number (OTP Verified)</label>
                    <input required type="tel" placeholder="+91 88888 77777" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500" />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Register Center & Send Verification
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-center text-xs text-slate-400 font-bold hover:text-slate-500 cursor-pointer"
                  >
                    Already registered? Sign In
                  </button>
                </form>
              </motion.div>
            )}

            {/* 4. EMAIL VERIFICATION FLOW */}
            {authMode === 'email-verify' && (
              <motion.div 
                key="email-verify"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-6 text-center py-6"
              >
                <div className="mx-auto h-16 w-16 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center border border-blue-200">
                  <Mail className="h-8 w-8" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Verify Your Clinical Email</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    We have dispatched a verification link to your designated email. Please approve to complete registration.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-150 rounded-xl text-[11px] font-medium text-slate-500 max-w-sm mx-auto flex items-center gap-2 text-left">
                  <Info className="h-5 w-5 text-teal-500 shrink-0" />
                  <span>Verify to activate secure administrative database connections.</span>
                </div>

                <div className="space-y-2 pt-4 max-w-xs mx-auto">
                  <button 
                    onClick={() => { setAuthMode('otp'); setSuccessMessage("Verification simulated! Loading workspace..."); }}
                    className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-md"
                  >
                    I Verified My Email
                  </button>
                  <button 
                    onClick={() => setAuthMode('login')}
                    className="w-full text-xs text-slate-400 hover:text-slate-600 font-bold"
                  >
                    Back to Sign In
                  </button>
                </div>
              </motion.div>
            )}

            {/* 5. FORGOT PASSWORD / PIN RECOVERY */}
            {authMode === 'forgot' && (
              <motion.div 
                key="forgot"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Recover Access PIN</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">Enter your registered medical email to obtain recovery instructions.</p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setAuthMode('reset'); }} className="space-y-4 text-xs font-semibold">
                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Registered Medical Email</label>
                    <input required type="email" placeholder="asha@gramhealth.ai" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500" />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Send Recovery Link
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

            {/* 6. RESET PASSWORD */}
            {authMode === 'reset' && (
              <motion.div 
                key="reset"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Reset Secure PIN</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Define a new 6-digit credential access PIN.</p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setSuccessMessage("Credential reset success!"); setTimeout(() => setAuthMode('login'), 1000); }} className="space-y-4 text-xs font-semibold">
                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">New 6-Digit PIN Code</label>
                    <input required type="password" maxLength={6} placeholder="••••••" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500 font-bold" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-500 dark:text-slate-400">Verify PIN Code</label>
                    <input required type="password" maxLength={6} placeholder="••••••" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white outline-hidden focus:border-teal-500 font-bold" />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Confirm PIN Reset
                    <ShieldCheck className="h-4 w-4" />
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
