import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BarChart3,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  CalendarCheck,
  ShieldCheck
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FeatureCard from '../components/FeatureCard';
import Button from '../components/ui/Button';
import SpecularButton from '../components/ui/SpecularButton';
import { featuresList } from '../data/demoData';
import { Component as ParallaxScrollFeatureSection } from '@/components/ui/parallax-scroll-feature-section';
import Galaxy from '../components/Galaxy';

const Home = () => {
  const statsList = [
    { label: 'Departments', value: '5', icon: Building2, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60' },
    { label: 'Students Enrolled', value: '50+', icon: GraduationCap, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
    { label: 'Faculty Members', value: '36', icon: Users, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60' },
    { label: 'Courses & Subjects', value: '40+', icon: BookOpen, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60' }
  ];

  const aboutPoints = [
    "Comprehensive Student Management & Profile Tracking",
    "Faculty Workload & Department Subject Assignments",
    "Real-time Class Attendance & Automated Metrics",
    "Digital Assignment Creation, Submission & Grading",
    "Exam Marks Entry, SGPA / CGPA Automatic Calculations",
    "Interactive Weekly Timetables & Class Schedules",
    "Instant Broadcast Notifications & Official Noticeboard",
    "Visual Analytical Dashboards & Academic Performance Reports"
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      {/* Top Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Galaxy Background Canvas */}
        <Galaxy
          mouseRepulsion={true}
          mouseInteraction={true}
          density={1.5}
          glowIntensity={0.5}
          saturation={0.8}
          hueShift={240}
          className="opacity-60 dark:opacity-80"
        />

        {/* Subtle Background Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Gen College Administration Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                Smart College Management,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-indigo-400 dark:to-indigo-300">
                  Simplified.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                A modern digital platform for managing students, faculty, academics, attendance, assignments and results in one seamless interface.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link to="/login" className="w-full sm:w-auto">
                  <SpecularButton
                    size="lg"
                    tint="#4f46e5"
                    tintOpacity={0.9}
                    lineColor="#a5b4fc"
                    baseColor="#3730a3"
                    className="w-full justify-center shadow-lg shadow-indigo-600/30"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </SpecularButton>
                </Link>
                <a href="#features" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full justify-center">
                    Explore Features
                  </Button>
                </a>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">99.9%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">System Uptime</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">100%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Paperless Workflows</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">Real-Time</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Academic Analytics</p>
                </div>
              </div>
            </div>

            {/* Right Graphic Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-3xl blur-lg opacity-30 dark:opacity-40 animate-pulse" />
                <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                      <span className="ml-2 text-xs font-semibold text-slate-400 dark:text-slate-500">
                        ERP Preview — Live Analytics
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Online
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                      <p className="text-[10px] font-semibold uppercase text-slate-400">Attendance Rate</p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">94.8%</p>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[95%]" />
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                      <p className="text-[10px] font-semibold uppercase text-slate-400">Active Students</p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">50</p>
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">↑ 100% Enrolled</p>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Recent College Updates</p>
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 text-xs">
                      <CalendarCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">End Sem Exam Timetable</p>
                        <p className="text-[10px] text-slate-500">Published by Academic Office</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/40 text-xs">
                      <BarChart3 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">Sem 2 Results Released</p>
                        <p className="text-[10px] text-slate-500">CGPA calculations updated</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Parallax Scroll Showcase Section */}
      <section id="features" className="py-16 lg:py-24 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Interactive System Overview
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Scroll to Explore Core Modules
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto">
            Experience our animated parallax showcase highlighting how academics, attendance, and communication flow through College ERP.
          </p>
        </div>

        {/* Embedded Parallax Scroll Section */}
        <ParallaxScrollFeatureSection showHero={false} showEnd={false} />

        {/* Modular Grid Features Cards — Ticket Style */}
        <div className="mt-16 pt-14 border-t border-slate-700/60" style={{ background: 'linear-gradient(to bottom, #0f172a, #0a0a1a)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h4 className="text-2xl font-bold text-white">
                All Feature Modules At A Glance
              </h4>
              <p className="text-slate-400 text-sm mt-2">Every module you need — all in one platform.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-16">
              {featuresList.map((feature, idx) => (
                <FeatureCard
                  key={feature.title}
                  iconName={feature.iconName}
                  title={feature.title}
                  description={feature.description}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 lg:py-20 relative overflow-hidden bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight">
              College ERP at a Glance
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Trusted performance numbers powering academic operations everyday.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {statsList.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-slate-800/70 border border-slate-700/80 p-6 text-center shadow-xl hover:border-indigo-500 transition-all duration-300 group"
                >
                  <div className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    {stat.value}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-400 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <ShieldCheck className="w-4 h-4" />
                <span>All-In-One Solution</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Everything Your College Needs in One Platform
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                Eliminate fragmented spreadsheets and legacy portals. College ERP integrates every critical domain of your institution into a high-performance, real-time web application.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {aboutPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link to="/login">
                  <SpecularButton
                    size="md"
                    tint="#4f46e5"
                    tintOpacity={0.9}
                    lineColor="#a5b4fc"
                    baseColor="#3730a3"
                  >
                    <span>Access Portal Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </SpecularButton>
                </Link>
              </div>
            </div>

            {/* About Right Visual Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl w-max">
                    <GraduationCap className="w-8 h-8 text-indigo-200" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold">
                    Built for Modern Academic Excellence
                  </h3>
                  <p className="text-indigo-100 text-sm leading-relaxed">
                    "Our goal is to reduce administrative workload so faculty can focus on teaching and students can excel in their academic journey."
                  </p>
                  <div className="pt-4 border-t border-indigo-400/30 flex items-center justify-between text-xs text-indigo-200 font-semibold">
                    <span>Admin • Faculty • Students</span>
                    <span>Experiment 1 Prototype</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
