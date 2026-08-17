import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  BookOpen,
  Calendar,
  Bell,
  CheckSquare,
  Award,
  Clock,
  User,
  LogOut,
  X,
  Sparkles,
  ChevronRight,
  Code2
} from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import useToggle from '../hooks/useToggle';
import useLocalStorage from '../hooks/useLocalStorage';

const navigation = {
  admin: [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, implemented: true },
    { name: 'Student Management', path: '/admin/students', icon: Users, implemented: true },
    { name: 'Notice Management', path: '/admin/notices', icon: Bell, implemented: true },
    { name: 'Hooks Demo Matrix', path: '/hooks-demo', icon: Code2, implemented: true },
    { name: 'Faculty Directory', path: '/admin/faculty', icon: UserCheck, implemented: false },
    { name: 'Departments', path: '/admin/departments', icon: Building2, implemented: false },
    { name: 'Subjects', path: '/admin/subjects', icon: BookOpen, implemented: false },
    { name: 'Timetable', path: '/admin/timetable', icon: Calendar, implemented: false }
  ],
  faculty: [
    { name: 'Dashboard', path: '/faculty/dashboard', icon: LayoutDashboard, implemented: true },
    { name: 'Hooks Demo Matrix', path: '/hooks-demo', icon: Code2, implemented: true },
    { name: 'My Subjects', path: '/faculty/subjects', icon: BookOpen, implemented: false },
    { name: 'Attendance', path: '/faculty/attendance', icon: Calendar, implemented: false },
    { name: 'Assignments', path: '/faculty/assignments', icon: CheckSquare, implemented: false },
    { name: 'Marks', path: '/faculty/marks', icon: Award, implemented: false }
  ],
  student: [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard, implemented: true },
    { name: 'Hooks Demo Matrix', path: '/hooks-demo', icon: Code2, implemented: true },
    { name: 'Attendance', path: '/student/attendance', icon: Calendar, implemented: false },
    { name: 'Assignments', path: '/student/assignments', icon: CheckSquare, implemented: false },
    { name: 'Results', path: '/student/results', icon: Award, implemented: false },
    { name: 'Timetable', path: '/student/timetable', icon: Clock, implemented: false }
  ]
};

const Sidebar = ({ role = 'admin', isMobileOpen = false, setIsMobileOpen = () => {} }) => {
  const navigate = useNavigate();
  const [comingSoonItem, setComingSoonItem] = useState(null);
  
  // Custom hook useLocalStorage for persistent role tracking
  const [demoRole, setDemoRole] = useLocalStorage('demoRole', role);

  // Custom hook useToggle for coming soon modal state
  const [isModalOpen, toggleModal, closeModal, openModal] = useToggle(false);

  const activeRole = demoRole || role;
  const menuItems = navigation[activeRole?.toLowerCase()] || navigation.admin;

  const handleLogout = () => {
    localStorage.removeItem('demoRole');
    navigate('/login');
  };

  const handleItemClick = (e, item) => {
    if (!item.implemented) {
      e.preventDefault();
      setComingSoonItem(item.name);
      openModal();
      setIsMobileOpen(false);
    } else {
      setIsMobileOpen(false);
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 transition-colors">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-extrabold text-sm">
            ERP
          </div>
          <span className="text-base font-bold text-slate-900 dark:text-slate-100 capitalize">
            {activeRole} Portal
          </span>
        </div>
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Role Badge */}
      <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium">Active Role:</span>
          <span className="font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider bg-indigo-50 dark:bg-indigo-950/80 px-2 py-0.5 rounded">
            {activeRole}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={(e) => handleItemClick(e, item)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive && item.implemented
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </div>
              {!item.implemented ? (
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500">
                  Soon
                </span>
              ) : (
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Footer */}
      <div className="p-4 border-t border-slate-200/80 dark:border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Coming Soon Modal Dialog */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Feature Coming Soon"
        footer={
          <Button variant="primary" onClick={closeModal}>
            Understood
          </Button>
        }
      >
        <div className="text-center py-4 space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {comingSoonItem} Module
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
            The full <strong>{comingSoonItem}</strong> module will be connected in future backend experiments.
          </p>
        </div>
      </Modal>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar (≥1024px) */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer & Backdrop (<1024px) */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative flex-1 max-w-xs w-full bg-white dark:bg-slate-900 shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
