import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Building2,
  BookOpen,
  Plus,
  Bell,
  UserPlus,
  FilePlus2,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import StatsCard from '../components/ui/StatsCard';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import useFetch from '../hooks/useFetch';
import useToggle from '../hooks/useToggle';
import mockApi from '../services/mockApi';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null); // 'student', 'faculty', 'notice', 'subject'
  const [actionSuccess, setActionSuccess] = useState('');

  // Demonstration of custom hook: useFetch for dynamic async stats loading
  const {
    data: adminData,
    loading,
    error,
    refetch
  } = useFetch(mockApi.getAdminStats);

  const handleQuickAction = (modalType) => {
    if (modalType === 'student') {
      navigate('/admin/students');
    } else if (modalType === 'notice') {
      navigate('/admin/notices');
    } else {
      setActiveModal(modalType);
    }
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    const modalNameMap = {
      faculty: 'Faculty Member',
      subject: 'Subject Curriculum'
    };
    setActionSuccess(`${modalNameMap[activeModal]} created successfully!`);
    setActiveModal(null);

    setTimeout(() => {
      setActionSuccess('');
    }, 4000);
  };

  return (
    <DashboardLayout role="admin">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
            <span>Administrator Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome back, Administrator
          </h1>
          <p className="text-sm text-indigo-100 max-w-xl">
            Overview of overall college statistics, department distribution, quick academic actions, and system logs.
          </p>
        </div>
      </div>

      {/* Success Notification Alert */}
      {actionSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Async Data Fetching View (Loading / Error / Main Grid) */}
      {loading ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <LoadingSpinner size="lg" className="text-indigo-600" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Simulating Async Stats Fetching...
          </p>
        </div>
      ) : error ? (
        <div className="p-8 text-center rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
          <h3 className="text-base font-bold text-rose-900 dark:text-rose-200">
            Unable to Load Administrator Dashboard Data
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300">{error}</p>
          <Button variant="primary" icon={RefreshCw} onClick={refetch}>
            Try Again
          </Button>
        </div>
      ) : adminData ? (
        <>
          {/* Overview Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatsCard
              title="Total Students"
              value={adminData.stats.students}
              icon={Users}
              trend="+12% this semester"
              trendType="positive"
              color="indigo"
            />
            <StatsCard
              title="Total Faculty"
              value={adminData.stats.faculty}
              icon={UserCheck}
              trend="Full Faculty Strength"
              trendType="positive"
              color="emerald"
            />
            <StatsCard
              title="Departments"
              value={adminData.stats.departments}
              icon={Building2}
              description="Engineering & Tech"
              color="amber"
            />
            <StatsCard
              title="Subjects Offered"
              value={adminData.stats.subjects}
              icon={BookOpen}
              trend="Across 5 Depts"
              trendType="neutral"
              color="blue"
            />
          </div>

          {/* Dashboard Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Quick Actions Panel */}
            <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>Quick Management Actions</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Perform administrative tasks instantly:
              </p>

              <div className="space-y-3 pt-2">
                <button
                  onClick={() => handleQuickAction('student')}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                      <UserPlus className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Student Directory & Forms</p>
                      <p className="text-[10px] text-slate-500">Add, edit, search & filter students</p>
                    </div>
                  </div>
                  <Plus className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
                </button>

                <button
                  onClick={() => handleQuickAction('notice')}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-amber-500 hover:bg-amber-50/50 dark:hover:bg-amber-950/30 transition-all text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 group-hover:scale-105 transition-transform">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Broadcast Notice</p>
                      <p className="text-[10px] text-slate-500">Publish notice with validation</p>
                    </div>
                  </div>
                  <Plus className="w-4 h-4 text-slate-400 group-hover:text-amber-600" />
                </button>

                <button
                  onClick={() => handleQuickAction('faculty')}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 transition-all text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Add Faculty</p>
                      <p className="text-[10px] text-slate-500">Register faculty staff</p>
                    </div>
                  </div>
                  <Plus className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
                </button>

                <button
                  onClick={() => handleQuickAction('subject')}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition-all text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                      <FilePlus2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Manage Subjects</p>
                      <p className="text-[10px] text-slate-500">Assign course subjects</p>
                    </div>
                  </div>
                  <Plus className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </button>
              </div>
            </div>

            {/* Department Distribution */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      Student Distribution by Department
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Distribution across 5 engineering streams
                    </p>
                  </div>
                  <Badge variant="indigo">5 Departments</Badge>
                </div>

                <div className="space-y-4 pt-1">
                  {adminData.departmentDistribution.map((dept) => (
                    <div key={dept.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <span>{dept.name}</span>
                        <span className="text-slate-500 font-medium">
                          {dept.count} Students ({dept.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${dept.color} transition-all duration-500`}
                          style={{ width: `${dept.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activities Log */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Recent College Activities</span>
                </h2>

                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {adminData.recentActivities.map((act) => (
                    <div key={act.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {act.action}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">
                          {act.detail}
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 shrink-0">
                        {act.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* Action Modals */}
      <Modal
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
        title={
          activeModal === 'faculty'
            ? 'Add New Faculty Member'
            : 'Manage Subjects'
        }
      >
        <form onSubmit={handleModalSubmit} className="space-y-4">
          {activeModal === 'faculty' && (
            <>
              <Input label="Faculty Name" placeholder="e.g. Dr. Priya Verma" required />
              <Input label="Email Address" type="email" placeholder="faculty@college.edu" required />
              <Input label="Assigned Subject" placeholder="e.g. Data Structures" required />
            </>
          )}

          {activeModal === 'subject' && (
            <>
              <Input label="Subject Name" placeholder="e.g. Advanced Database Management" required />
              <Input label="Subject Code" placeholder="e.g. CS-401" required />
              <Input label="Credits" type="number" defaultValue="4" required />
            </>
          )}

          <div className="pt-2 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setActiveModal(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Entry
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default AdminDashboard;
