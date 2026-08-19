import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  GraduationCap,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Building2,
  IdCard,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  ShieldCheck,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Galaxy from './Galaxy';
import SpecularButton from './ui/SpecularButton';
import BarLoader from './ui/BarLoader';
import './ui/Loader.css';

export const AuthSwitch = ({ initialMode = 'login', className }) => {
  const navigate = useNavigate();
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'

  // Common / Login form state
  const [loginEmail, setLoginEmail] = useState('admin@college.edu');
  const [loginPassword, setLoginPassword] = useState('Password123!');
  const [loginRole, setLoginRole] = useState('Admin');
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up form state
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupRole, setSignupRole] = useState('Student');
  const [department, setDepartment] = useState('Computer Science');
  const [idNumber, setIdNumber] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [redirectRole, setRedirectRole] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Preset demo account handler
  const fillDemoAccount = (demoRole) => {
    setErrorMessage('');
    setSuccessMessage('');
    setLoginRole(demoRole);
    if (demoRole === 'Admin') {
      setLoginEmail('admin@college.edu');
      setLoginPassword('Password123!');
    } else if (demoRole === 'Faculty') {
      setLoginEmail('faculty@college.edu');
      setLoginPassword('Password123!');
    } else if (demoRole === 'Student') {
      setLoginEmail('student@college.edu');
      setLoginPassword('Password123!');
    }
  };

  const switchTab = (newMode) => {
    setErrorMessage('');
    setSuccessMessage('');
    setMode(newMode);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!loginEmail || !loginEmail.includes('@')) {
      setErrorMessage('Please enter a valid college email address.');
      return;
    }
    if (!loginPassword || loginPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const normalizedRole = loginRole.toLowerCase();
      localStorage.setItem('demoRole', normalizedRole);
      // Show full-screen redirect overlay
      setRedirectRole(loginRole);
      setRedirecting(true);

      setTimeout(() => {
        if (normalizedRole === 'admin') {
          navigate('/admin/dashboard');
        } else if (normalizedRole === 'faculty') {
          navigate('/faculty/dashboard');
        } else if (normalizedRole === 'student') {
          navigate('/student/dashboard');
        }
      }, 1600);
    }, 800);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!signupEmail || !signupEmail.includes('@')) {
      setErrorMessage('Please enter a valid college email address.');
      return;
    }
    if (!signupPassword || signupPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    if (signupPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify.');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('You must accept the Terms of Service & Privacy Policy.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const normalizedRole = signupRole.toLowerCase();
      localStorage.setItem('demoRole', normalizedRole);
      // Show full-screen redirect overlay
      setRedirectRole(signupRole);
      setRedirecting(true);

      setTimeout(() => {
        if (normalizedRole === 'admin') {
          navigate('/admin/dashboard');
        } else if (normalizedRole === 'faculty') {
          navigate('/faculty/dashboard');
        } else if (normalizedRole === 'student') {
          navigate('/student/dashboard');
        }
      }, 1600);
    }, 1000);
  };

  return (
    <>
      {/* Full-screen post-login loading overlay */}
      {redirecting && (
        <div className="auth-overlay">
          <div className="auth-overlay__glow" />
          <div className="auth-overlay__icon">
            <GraduationCap size={28} strokeWidth={1.8} />
          </div>
          <div className="auth-overlay__role">College ERP</div>
          <BarLoader size="md" color="rgba(165,180,252,0.9)" />
          <div className="auth-overlay__message">Signing in as {redirectRole}</div>
        </div>
      )}

    <div className={cn("w-full max-w-5xl mx-auto px-4 py-4 sm:py-8", className)}>
      <div className="overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 transition-all duration-300">
        
        {/* Left Branding Banner */}
        <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 p-8 xl:p-10 text-white flex-col justify-between relative overflow-hidden">
          {/* Interactive Galaxy Background */}
          <Galaxy
            mouseRepulsion={true}
            mouseInteraction={true}
            density={1.2}
            glowIntensity={0.6}
            saturation={0.9}
            hueShift={240}
            className="opacity-50 pointer-events-none"
          />

          {/* Animated decorative glow circles */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-400/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight block">College ERP</span>
                <span className="text-xs text-indigo-200 font-medium">Academic Portal</span>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <h2 className="text-2xl xl:text-3xl font-extrabold leading-snug">
                {mode === 'login' ? 'Welcome Back to Your Academic Hub' : 'Join Our Academic Community'}
              </h2>
              <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed opacity-90">
                {mode === 'login'
                  ? 'Access courses, manage faculty records, check attendance, and view real-time performance analytics.'
                  : 'Register as a Student, Faculty, or Administrator to gain access to the campus digital workspace.'}
              </p>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-4 relative z-10 pt-6 border-t border-indigo-500/40">
            <div className="flex items-center gap-3 text-xs text-indigo-100">
              <ShieldCheck className="w-4 h-4 text-indigo-300 shrink-0" />
              <span>Role-Based Secure Access Control</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-indigo-100">
              <BookOpen className="w-4 h-4 text-indigo-300 shrink-0" />
              <span>Real-time Attendance & Gradebook</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-indigo-100">
              <Sparkles className="w-4 h-4 text-indigo-300 shrink-0" />
              <span>Instant Departmental Notices</span>
            </div>
          </div>

          {/* Mode Switch Helper Card */}
          <div className="relative z-10 mt-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <p className="text-xs text-indigo-100 font-medium">
              {mode === 'login' ? "Don't have an account yet?" : 'Already have an existing account?'}
            </p>
            <button
              onClick={() => switchTab(mode === 'login' ? 'signup' : 'login')}
              className="mt-2 text-xs font-bold text-white hover:underline flex items-center gap-1.5 transition-all"
            >
              <span>{mode === 'login' ? 'Create a New Account' : 'Sign In with Credentials'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Form Switch Area */}
        <div className="lg:col-span-7 p-6 sm:p-8 xl:p-10 flex flex-col justify-center">
          
          {/* Mobile Header Branding */}
          <div className="lg:hidden flex items-center gap-2.5 mb-4">
            <div className="p-2 rounded-xl bg-indigo-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              College ERP
            </span>
          </div>

          {/* Segmented Control / Tab Switcher */}
          <div className="mb-6 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl flex items-center border border-slate-200 dark:border-slate-700/60">
            <button
              type="button"
              onClick={() => switchTab('login')}
              className={cn(
                "flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2",
                mode === 'login'
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-800"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              )}
            >
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('signup')}
              className={cn(
                "flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2",
                mode === 'signup'
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-800"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              )}
            >
              <span>Create Account</span>
            </button>
          </div>

          {/* Dynamic Header Title */}
          <div className="mb-5 space-y-1">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {mode === 'login' ? 'Sign In to Portal' : 'Register New Account'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {mode === 'login'
                ? 'Select your role and enter credentials to open your dashboard.'
                : 'Fill in your academic details to register for campus access.'}
            </p>
          </div>

          {/* Error and Success Alerts */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 flex items-center gap-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
          {successMessage && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 animate-in fade-in duration-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Quick Demo Credentials Switcher (In Login Mode) */}
          {mode === 'login' && (
            <div className="mb-5 p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Quick Fill Demo Credentials:</span>
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('Admin')}
                  className={cn(
                    "px-2 py-1.5 rounded-lg text-xs font-semibold border transition-all text-center",
                    loginRole === 'Admin'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  )}
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('Faculty')}
                  className={cn(
                    "px-2 py-1.5 rounded-lg text-xs font-semibold border transition-all text-center",
                    loginRole === 'Faculty'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  )}
                >
                  Faculty
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('Student')}
                  className={cn(
                    "px-2 py-1.5 rounded-lg text-xs font-semibold border transition-all text-center",
                    loginRole === 'Student'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  )}
                >
                  Student
                </button>
              </div>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Role Select */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Select System Role <span className="text-rose-500">*</span>
                </label>
                <select
                  value={loginRole}
                  onChange={(e) => setLoginRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs sm:text-sm px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all"
                >
                  <option value="Admin">Administrator (Admin)</option>
                  <option value="Faculty">Faculty Member</option>
                  <option value="Student">Student</option>
                </select>
              </div>

              {/* Email Input */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  College Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@college.edu"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Remember this device</span>
                </label>
                <button
                  type="button"
                  onClick={() => alert('Demo Reset: Demo account password is "Password123!"')}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <SpecularButton
                type="submit"
                disabled={isLoading}
                size="md"
                tint="#4f46e5"
                tintOpacity={0.9}
                lineColor="#a5b4fc"
                baseColor="#3730a3"
                className="w-full mt-2 justify-center shadow-md shadow-indigo-600/20"
              >
                {isLoading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In as {loginRole}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </SpecularButton>
            </form>
          )}

          {/* SIGN UP FORM */}
          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              {/* Role & Dept Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Register As <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={signupRole}
                    onChange={(e) => setSignupRole(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  >
                    <option value="Student">Student</option>
                    <option value="Faculty">Faculty Member</option>
                    <option value="Admin">Administrator</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Department <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Building2 className="w-3.5 h-3.5" />
                    </div>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="Electronics & Comm">Electronics & Comm</option>
                      <option value="Mechanical Eng">Mechanical Eng</option>
                      <option value="Civil Eng">Civil Eng</option>
                      <option value="Information Tech">Information Tech</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  />
                </div>
              </div>

              {/* Email & Roll/ID Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    College Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="user@college.edu"
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {signupRole === 'Student' ? 'Roll Number' : 'Employee ID'}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <IdCard className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      placeholder={signupRole === 'Student' ? 'e.g. CS-2026-042' : 'e.g. EMP-1092'}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Password & Confirm Password Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className="w-full pl-8 pr-8 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Confirm Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full pl-8 pr-8 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms checkbox */}
              <div className="pt-1">
                <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>
                    I agree to the <span className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Academic Acceptable Use Policy</span> & Privacy Guidelines.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <SpecularButton
                type="submit"
                disabled={isLoading}
                size="md"
                tint="#4f46e5"
                tintOpacity={0.9}
                lineColor="#a5b4fc"
                baseColor="#3730a3"
                className="w-full mt-2 justify-center shadow-md shadow-indigo-600/20"
              >
                {isLoading ? (
                  <span>Registering Account...</span>
                ) : (
                  <>
                    <span>Create {signupRole} Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </SpecularButton>
            </form>
          )}

          {/* Toggle link for mobile */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center lg:hidden">
            <button
              onClick={() => switchTab(mode === 'login' ? 'signup' : 'login')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {mode === 'login'
                ? "Don't have an account? Sign up here"
                : 'Already have an account? Sign in here'}
            </button>
          </div>

        </div>
      </div>
    </div>
    </>
  );
};

export default AuthSwitch;
