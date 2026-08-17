import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckSquare,
  Users,
  Clock,
  MapPin,
  Sparkles,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import StatsCard from '../components/ui/StatsCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import NoticeCard from '../components/NoticeCard';
import Modal from '../components/ui/Modal';
import useFetch from '../hooks/useFetch';
import mockApi from '../services/mockApi';

const FacultyDashboard = () => {
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [markedTask, setMarkedTask] = useState({});

  // Custom hook: useFetch to fetch faculty data asynchronously
  const {
    data: facultyData,
    loading: facultyLoading,
    error: facultyError,
    refetch: refetchFaculty
  } = useFetch(mockApi.getFacultySchedule);

  // Custom hook: useFetch to load campus notices
  const { data: noticesList } = useFetch(mockApi.getNotices);

  const toggleTaskDone = (taskId) => {
    setMarkedTask(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  return (
    <DashboardLayout role="faculty">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Faculty Academic Workstation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome back, Faculty Member
          </h1>
          <p className="text-sm text-emerald-100 max-w-xl">
            Track today's class schedule, submit attendance, evaluate pending assignments, and view campus notices.
          </p>
        </div>
      </div>

      {facultyLoading ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <LoadingSpinner size="lg" className="text-emerald-600" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Simulating Async Faculty Workstation Fetching...
          </p>
        </div>
      ) : facultyError ? (
        <div className="p-8 text-center rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
          <h3 className="text-base font-bold text-rose-900 dark:text-rose-200">
            Unable to Load Faculty Schedule
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300">{facultyError}</p>
          <Button variant="primary" icon={RefreshCw} onClick={refetchFaculty}>
            Try Again
          </Button>
        </div>
      ) : facultyData ? (
        <>
          {/* Overview Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatsCard
              title="Assigned Subjects"
              value={facultyData.stats.assignedSubjects}
              icon={BookOpen}
              description="Comp & IT Depts"
              color="emerald"
            />
            <StatsCard
              title="Today's Classes"
              value={facultyData.stats.todaysClasses}
              icon={Calendar}
              trend="Next: 11:15 AM"
              trendType="positive"
              color="indigo"
            />
            <StatsCard
              title="Pending Evaluations"
              value={facultyData.stats.pendingEvaluations}
              icon={CheckSquare}
              trend="18 submissions"
              trendType="negative"
              color="amber"
            />
            <StatsCard
              title="Average Attendance"
              value={facultyData.stats.averageAttendance}
              icon={Users}
              trend="High engagement"
              trendType="positive"
              color="blue"
            />
          </div>

          {/* Main Grid: Today's Schedule + Pending Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Today's Schedule */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>Today's Lecture Schedule</span>
                </h2>
                <Badge variant="emerald">{facultyData.todaysSchedule?.length || 0} Classes Scheduled</Badge>
              </div>

              <div className="space-y-3">
                {facultyData.todaysSchedule?.map((cls) => (
                  <div
                    key={cls.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                          {cls.code} • {cls.batch}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
                          {cls.subject}
                        </h3>
                      </div>
                      <Badge
                        variant={
                          cls.status === 'Completed'
                            ? 'success'
                            : cls.status === 'Ongoing'
                            ? 'indigo'
                            : 'warning'
                        }
                      >
                        {cls.status}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {cls.time}
                      </span>
                      <span className="flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {cls.room}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Action Checklist */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Pending Tasks</span>
                </h2>
                <Badge variant="amber">High Priority</Badge>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-3">
                {facultyData.pendingTasks?.map((task) => {
                  const isDone = markedTask[task.id];
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTaskDone(task.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isDone
                          ? 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 opacity-60'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={!!isDone}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-xs font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                            {task.title}
                          </p>
                          <Badge variant={task.priority === 'High' ? 'error' : 'warning'} size="sm">
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {task.detail}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                          Due: {task.dueDate}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* Recent Notices Feed */}
      <div className="space-y-4 pt-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Faculty Notices & Announcements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {noticesList?.slice(0, 3).map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              onReadMore={(n) => setSelectedNotice(n)}
            />
          ))}
        </div>
      </div>

      {/* Notice Detail Modal */}
      <Modal
        isOpen={!!selectedNotice}
        onClose={() => setSelectedNotice(null)}
        title={selectedNotice?.title || 'Notice Details'}
      >
        {selectedNotice && (
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-2">
              <Badge variant="indigo">{selectedNotice.category}</Badge>
              <span className="text-slate-400">• {selectedNotice.date}</span>
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedNotice.description || selectedNotice.summary}
            </p>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-slate-400 font-semibold">
              Author: {selectedNotice.author}
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default FacultyDashboard;
