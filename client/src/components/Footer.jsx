import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-slate-950 dark:text-slate-400 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-600 text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                College<span className="text-indigo-400">ERP</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              A comprehensive digital ERP ecosystem empowering colleges, faculty, and students with modern management tools and analytics.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#features" className="hover:text-indigo-400 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-indigo-400 transition-colors">
                  About ERP
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-indigo-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-indigo-400 transition-colors">
                  Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Modules */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              ERP Modules
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Student Management
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Faculty Directory
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Attendance Tracking
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Results & CGPA
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Class Timetables
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="h-4 w-4 text-indigo-400 shrink-0" />
              <a href="mailto:college@college.edu" className="hover:text-indigo-400 transition-colors">
                college@college.edu
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Phone className="h-4 w-4 text-indigo-400 shrink-0" />
              <span>+1 (800) 123-4567</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>Campus Drive, Knowledge Park, City 400001</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 College ERP. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Academic Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
