import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  GraduationCap,
  Eye,
  EyeOff,
  Lock,
  Mail,
  UserCheck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  KeyRound
} from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ThemeToggle from '../components/ThemeToggle';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@college.edu');
  const [password, setPassword] = useState('Password123!');
  const [role, setRole] = useState('Admin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fillDemoAccount = (demoRole) => {
    setErrorMessage('');
    setSuccessMessage('');
    if (demoRole === 'Admin') {
      setEmail('admin@college.edu');
      setPassword('Password123!');
      setRole('Admin');
    } else if (demoRole === 'Faculty') {
      setEmail('faculty@college.edu');
      setPassword('Password123!');
      setRole('Faculty');
    } else if (demoRole === 'Student') {
      setEmail('student@college.edu');
      setPassword('Password123!');
      setRole('Student');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid college email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    // Simulate real authentication loading delay
    setTimeout(() => {
      setIsLoading(false);
      const normalizedRole = role.toLowerCase();
      
      // Save role to localStorage as required
      localStorage.setItem('demoRole', normalizedRole);
      
      setSuccessMessage(`Authenticated successfully as ${role}! Redirecting...`);

      setTimeout(() => {
        if (normalizedRole === 'admin') {
          navigate('/admin/dashboard');
        } else if (normalizedRole === 'faculty') {
          navigate('/faculty/dashboard');
        } else if (normalizedRole === 'student') {
          navigate('/student/dashboard');
        }
      }, 600);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors duration-200">
      {/* Top Bar with Home Back link & Theme toggle */}
      <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <ThemeToggle />
      </div>

      {/* Main Login Card Container */}
      <div className="w-full max-w-5xl mx-auto px-4 py-6 my-auto">
        <div className="overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left Branding Side (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 p-12 text-white flex-col justify-between relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-400/20 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <span className="text-2xl font-black tracking-tight">College ERP</span>
              </div>

              <div className="space-y-3 pt-6">
                <h2 className="text-3xl font-extrabold leading-tight">
                  Welcome to Academic Management Portal
                </h2>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  Access student records, class schedules, faculty assignments, attendance, and exam results with role-based dashboard controls.
                </p>
              </div>
            </div>

            {/* Feature Bullets on Left Banner */}
            <div className="space-y-3 relative z-10 pt-8 border-t border-indigo-500/40">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">
                Experiment 1 Demo Accounts Available
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  ⚡ Admin
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  ⚡ Faculty
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  ⚡ Student
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Side */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
            {/* Mobile Header Branding */}
            <div className="lg:hidden flex items-center gap-2.5 mb-6">
              <div className="p-2 rounded-xl bg-indigo-600 text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                College ERP
              </span>
            </div>

            <div className="mb-6 space-y-1">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Sign In to Portal
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Select your role and enter credentials to access your dashboard.
              </p>
            </div>

            {/* Feedback Alerts */}
            {errorMessage && (
              <div className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 flex items-center gap-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
            {successMessage && (
              <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Quick Demo Shortcuts Selector */}
            <div className="mb-6 p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 space-y-2">
              <p className="text-xs font-bold text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                <span>Quick Fill Demo Credentials:</span>
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('Admin')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    role === 'Admin'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('Faculty')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    role === 'Faculty'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  Faculty
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('Student')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    role === 'Student'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  Student
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Role Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Select Role <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-500"
                  >
                    <option value="Admin">Administrator (Admin)</option>
                    <option value="Faculty">Faculty Member</option>
                    <option value="Student">Student</option>
                  </select>
                </div>
              </div>

              {/* Email Input */}
              <Input
                label="College Email Address"
                type="email"
                required
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@college.edu"
              />

              {/* Password Input with Show/Hide toggle */}
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                required
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
              />

              {/* Forgot Password Link */}
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => alert('Demo Reset: Password for demo accounts is "Password123!"')}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isLoading}
                  className="w-full justify-center shadow-md shadow-indigo-600/20"
                >
                  Sign In as {role}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer text */}
      <div className="p-4 text-center text-xs text-slate-400">
        © 2026 College ERP • Experiment 1 Responsive UI Prototype
      </div>
    </div>
  );
};

export default Login;
