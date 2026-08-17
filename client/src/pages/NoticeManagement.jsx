import React, { useState, useMemo } from 'react';
import { Bell, Plus, Filter, AlertCircle, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import SearchBar from '../components/SearchBar';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import NoticeCard from '../components/NoticeCard';
import NoticeForm from '../components/NoticeForm';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import useToggle from '../hooks/useToggle';
import mockApi from '../services/mockApi';

const NoticeManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [selectedNoticeForModal, setSelectedNoticeForModal] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Demonstration of custom hook: useToggle for creation form modal
  const [isFormModalOpen, toggleFormModal, closeFormModal, openFormModal] = useToggle(false);

  // Demonstration of custom hook: useFetch
  const {
    data: noticesList,
    loading,
    error,
    refetch
  } = useFetch(mockApi.getNotices);

  // Demonstration of custom hook: useDebounce
  const debouncedSearch = useDebounce(searchTerm, 400);

  // Demonstration of React Hook: useMemo
  const filteredNotices = useMemo(() => {
    if (!noticesList) return [];

    return noticesList.filter(notice => {
      const matchesSearch =
        !debouncedSearch ||
        notice.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        notice.description?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        notice.author?.toLowerCase().includes(debouncedSearch.toLowerCase());

      const matchesCategory = !selectedCategory || notice.category === selectedCategory;
      const matchesPriority = !selectedPriority || notice.priority === selectedPriority;

      return matchesSearch && matchesCategory && matchesPriority;
    });
  }, [noticesList, debouncedSearch, selectedCategory, selectedPriority]);

  const handleCreateNoticeSubmit = async (noticeData) => {
    setIsSubmitting(true);
    try {
      await mockApi.createNotice(noticeData);
      setFeedbackMessage(`Notice "${noticeData.title}" published successfully!`);
      closeFormModal();
      await refetch();
    } catch (err) {
      setFeedbackMessage(err?.message || "Failed to publish notice.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFeedbackMessage(''), 4000);
    }
  };

  return (
    <DashboardLayout role="admin">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 via-indigo-700 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>Campus Noticeboard Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Notices & Announcements
            </h1>
            <p className="text-xs sm:text-sm text-amber-100 max-w-xl">
              Broadcast academic notices, exam timetables, event alerts, and institutional updates across target audiences.
            </p>
          </div>
          <Button
            variant="primary"
            icon={Plus}
            onClick={openFormModal}
            className="shrink-0 bg-white text-slate-900 hover:bg-slate-100 border-none shadow-lg font-bold"
          >
            Create New Notice
          </Button>
        </div>
      </div>

      {/* Action Feedback Alert */}
      {feedbackMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* Search and Filters Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
          <div className="md:col-span-6">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search notices by title, description, or author..."
              isDebouncing={searchTerm !== debouncedSearch}
            />
          </div>

          <div className="md:col-span-3">
            <Select
              options={['Academic', 'Exam', 'Event', 'General']}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              placeholder="All Categories"
            />
          </div>

          <div className="md:col-span-3">
            <Select
              options={['High', 'Medium', 'Low']}
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              placeholder="All Priorities"
            />
          </div>
        </div>
      </div>

      {/* Main Notices View (Loading / Error / Cards Grid) */}
      {loading ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <LoadingSpinner size="lg" className="text-amber-600" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Fetching Campus Announcements...
          </p>
        </div>
      ) : error ? (
        <div className="p-8 text-center rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
          <h3 className="text-base font-bold text-rose-900 dark:text-rose-200">
            Unable to Load Notices
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300">{error}</p>
          <Button variant="primary" icon={RefreshCw} onClick={refetch}>
            Try Again
          </Button>
        </div>
      ) : filteredNotices.length === 0 ? (
        <div className="py-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <Bell className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            No Notices Match Criteria
          </h3>
          <p className="text-xs text-slate-500">
            Try clearing search filters or create a new notice.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredNotices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              onReadMore={(n) => setSelectedNoticeForModal(n)}
            />
          ))}
        </div>
      )}

      {/* Notice Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={closeFormModal}
        title="Broadcast New Notice"
        size="lg"
      >
        <NoticeForm
          onSubmit={handleCreateNoticeSubmit}
          onCancel={closeFormModal}
          isSubmitting={isSubmitting}
        />
      </Modal>

      {/* Notice Reader Modal */}
      <Modal
        isOpen={!!selectedNoticeForModal}
        onClose={() => setSelectedNoticeForModal(null)}
        title={selectedNoticeForModal?.title || 'Notice Announcement'}
      >
        {selectedNoticeForModal && (
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="indigo">{selectedNoticeForModal.category}</Badge>
              <Badge variant={selectedNoticeForModal.priority === 'High' ? 'error' : 'warning'}>
                {selectedNoticeForModal.priority} Priority
              </Badge>
              <span className="text-slate-400 text-xs">• {selectedNoticeForModal.date}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2 text-slate-700 dark:text-slate-200">
              <p className="font-semibold text-xs text-slate-400">Notice Body:</p>
              <p className="leading-relaxed whitespace-pre-line">
                {selectedNoticeForModal.description || selectedNoticeForModal.summary}
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs text-slate-400">
              <span>Author: {selectedNoticeForModal.author}</span>
              <span>Target: {selectedNoticeForModal.targetAudience || 'All'}</span>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default NoticeManagement;
