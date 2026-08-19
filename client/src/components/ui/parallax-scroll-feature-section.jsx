'use client'

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

const SectionItem = ({ section }) => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center start"]
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const clipProgress = useTransform(scrollYProgress, [0, 0.7], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const translateContent = useTransform(scrollYProgress, [0, 1], [-40, 0]);

  return (
    <div
      ref={sectionRef}
      className={cn(
        "min-h-[85vh] flex flex-col md:flex-row items-center justify-center md:gap-24 lg:gap-32 gap-12 py-12 px-4 sm:px-8",
        section.reverse ? "md:flex-row-reverse" : ""
      )}
    >
      <motion.div style={{ y: translateContent }} className="max-w-md space-y-5">
        {section.badge && (
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800">
            {section.badge}
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {section.title}
        </h2>
        <motion.p
          style={{ y: translateContent }}
          className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal"
        >
          {section.description}
        </motion.p>
      </motion.div>

      <motion.div
        style={{
          opacity: opacityContent,
          clipPath: clipProgress,
        }}
        className="relative overflow-hidden rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 shrink-0"
      >
        <img
          src={section.imageUrl}
          className="w-72 h-72 sm:w-96 sm:h-96 object-cover rounded-3xl transition-transform duration-500 hover:scale-105"
          alt={`Section ${section.id}`}
        />
      </motion.div>
    </div>
  );
};

export const Component = ({
  customSections,
  showHero = false,
  showEnd = false,
  heroTitle = "PARALLAX SCROLL FEATURE SECTION",
  className
}) => {
  const defaultSections = [
    {
      id: 1,
      badge: "Academic Management",
      title: "Course & Curriculum Portal",
      description: "Organize semester subjects, track syllabus progress, and assign faculty members with automated timetable scheduling.",
      imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      reverse: false
    },
    {
      id: 2,
      badge: "Analytics & Reports",
      title: "Real-Time Attendance & Grades",
      description: "Log daily class attendance, calculate automated SGPA / CGPA metrics, and release semester marksheets instantly.",
      imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      reverse: true
    },
    {
      id: 3,
      badge: "Communication",
      title: "Digital Noticeboard & Circulars",
      description: "Broadcast instant departmental notices, exam timetables, and official announcements directly to student portals.",
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      reverse: false
    }
  ];

  const sections = customSections || defaultSections;

  return (
    <div className={cn("w-full text-slate-900 dark:text-slate-100 transition-colors duration-200", className)}>
      {/* Optional Hero Header */}
      {showHero && (
        <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 text-center">
          <h1 className="text-4xl sm:text-6xl font-black max-w-3xl tracking-tight leading-tight text-slate-900 dark:text-white">
            {heroTitle}
          </h1>
          <p className="mt-16 flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 animate-bounce">
            SCROLL DOWN <ArrowDown size={16} />
          </p>
        </div>
      )}

      {/* Sections List */}
      <div className="flex flex-col max-w-7xl mx-auto px-4">
        {sections.map((section) => (
          <SectionItem key={section.id} section={section} />
        ))}
      </div>

      {/* Optional End Footer Banner */}
      {showEnd && (
        <div className="min-h-[50vh] w-full flex flex-col items-center justify-center p-6 text-center border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-5xl sm:text-7xl font-extrabold text-indigo-600 dark:text-indigo-400">
            The End
          </h2>
        </div>
      )}
    </div>
  );
};

export default Component;
