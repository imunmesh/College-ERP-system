import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import AuthSwitch from '../components/auth-switch';

const Login = ({ initialMode = 'login' }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors duration-200">
      {/* Top Header Bar */}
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

      {/* Interactive AuthSwitch Container */}
      <div className="w-full my-auto">
        <AuthSwitch initialMode={initialMode} />
      </div>

      {/* Page Footer */}
      <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-600">
        © 2026 College ERP • Experiment 1 Academic Management Portal
      </div>
    </div>
  );
};

export default Login;
