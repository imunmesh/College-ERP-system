import React, { useState } from 'react';
import {
  CalendarCheck,
  Award,
  BookOpen,
  Clock,
  CheckSquare,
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

const StudentDashboard = () => {
  const [selectedNotice, setSelectedNotice] = useState(null);

  // Custom hook: useFetch to fetch student metrics and assignments asynchronously
  const {
    data: studentData,
    loading: studentLoading,
    error: studentError,
    refetch: refetchStudent
  } = useFetch(mockApi.getStudentAssignments);

  // Custom hook: useFetch to load campus notices
  const { data: noticesList } = useFetch(mockApi.getNotices);

  return (
    <DashboardLayout role="student">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-700 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Student Academic Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome back, Student
          </h1>
          <p className="text-sm text-blue-100 max-w-xl">
            Track your semester attendance, view upcoming assignments, check daily timetables, and stay updated with college notices.
          </p>
        </div>
      </div>

      {studentLoading ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <LoadingSpinner size="lg" className="text-blue-600" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Simulating Async Student Workspace Fetching...
          </p>
        </div>
      ) : studentError ? (
        <div className="p-8 text-center rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
          <h3 className="text-base font-bold text-rose-900 dark:text-rose-200">
            Unable to Load Student Workspace Data
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300">{studentError}</p>
          <Button variant="primary" icon={RefreshCw} onClick={refetchStudent}>
            Try Again
          </Button>
        </div>
      ) : studentData ? (
        <>
          {/* Overview Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatsCard
              title="Overall Attendance"
              value={studentData.stats.attendance}
              icon={CalendarCheck}
              trend="Above 75% Requirement"
              trendType="positive"
              color="emerald"
            />
            <StatsCard
              title="Current SGPA"
              value={studentData.stats.currentSgpa}
              icon={Award}
              trend="Ranked Top 10%"
              trendType="positive"
              color="indigo"
            />
            <StatsCard
              title="Pending Assignments"
              value={studentData.stats.pendingAssignments}
              icon={CheckSquare}
              trend="Next due in 3 days"
              trendType="negative"
              color="amber"
            />
            <StatsCard
              title="Academic Progress"
              value={studentData.stats.currentSemester}
              icon={BookOpen}
              description="Computer Dept • Batch B1"
              color="blue"
            />
          </div>

          {/* Main Grid: Attendance Overview + Upcoming Assignments */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Attendance Breakdown Progress Bars */}
            <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <CalendarCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <span>Subject Attendance Breakdown</span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Minimum 75% mandatory attendance per subject
                  </p>
                </div>
                <Badge variant="success">{studentData.stats.attendance} Total</Badge>
              </div>

              <div className="space-y-4">
                {studentData.attendanceBreakdown?.map((subj) => (
                  <div key={subj.code} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span>{subj.subject} ({subj.code})</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">
                        {subj.percentage}% ({subj.attended}/{subj.total} Lectures)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          subj.percentage >= 85
                            ? 'bg-emerald-500'
                            : subj.percentage >= 75
                            ? 'bg-indigo-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${subj.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Assignments Panel */}
            <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-amber-500" />
                  <span>Upcoming Assignments</span>
                </h2>
                <Badge variant="amber">{studentData.upcomingAssignments?.length || 0} Deadlines</Badge>
              </div>

              <div className="space-y-3">
                {studentData.upcomingAssignments?.map((asgn) => (
                  <div
                    key={asgn.id}
                    className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-indigo-300 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-500">
                          {asgn.subject}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {asgn.title}
                        </h4>
                      </div>
                      <Badge variant={asgn.priority === 'Urgent' ? 'error' : 'warning'} size="sm">
                        {asgn.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
                      <span className="font-semibold text-rose-600 dark:text-rose-400">
                        Due: {asgn.dueDate}
                      </span>
                      <Button variant="ghost" size="sm">
                        Submit Task
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Timetable & Notices Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            {/* Weekly Timetable */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Today's Class Schedule</span>
                </h2>
                <Badge variant="indigo">{studentData.stats.currentSemester}</Badge>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs divide-y divide-slate-100 dark:divide-slate-800">
                {studentData.weeklyTimetable?.map((slot, idx) => (
                  <div key={idx} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-slate-900 dark:text-slate-100 min-w-[70px]">
                        {slot.time}
                      </span>
                      <div>
                        <p className="font-bold text-indigo-600 dark:text-indigo-400">
                          {slot.subject}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {slot.faculty}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                      {slot.room}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notices Feed */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                College Notices
              </h2>
              <div className="space-y-3">
                {noticesList?.slice(0, 2).map((notice) => (
                  <NoticeCard
                    key={notice.id}
                    notice={notice}
                    onReadMore={(n) => setSelectedNotice(n)}
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}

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

export default StudentDashboard;
