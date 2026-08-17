import React, { useState, useMemo, useCallback } from 'react';
import {
  Users,
  UserPlus,
  Filter,
  RefreshCw,
  Sparkles,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import SearchBar from '../components/SearchBar';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DataTable from '../components/DataTable';
import StudentForm from '../components/StudentForm';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import useToggle from '../hooks/useToggle';
import mockApi from '../services/mockApi';

const StudentManagement = () => {
  // Local state for search, filter criteria, and notification feedback
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedStudentForEdit, setSelectedStudentForEdit] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isActionLoading, setIsActionLoading] = useState(false);

  // Demonstration of custom hook: useToggle for modal visibility
  const [isFormModalOpen, toggleFormModal, closeFormModal, openFormModal] = useToggle(false);

  // Demonstration of custom hook: useFetch to load student list asynchronously
  const {
    data: studentsList,
    loading,
    error,
    refetch
  } = useFetch(mockApi.getStudents);

  // Demonstration of custom hook: useDebounce for search input (400ms delay)
  const debouncedSearch = useDebounce(searchTerm, 400);

  // Demonstration of React Hook: useMemo for computed derived filtering
  const filteredStudents = useMemo(() => {
    if (!studentsList) return [];

    return studentsList.filter(student => {
      // Name, Roll Number, or Email match
      const matchesSearch =
        !debouncedSearch ||
        student.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        student.email.toLowerCase().includes(debouncedSearch.toLowerCase());

      // Department filter match
      const matchesDepartment =
        !selectedDepartment || student.department === selectedDepartment;

      // Semester filter match
      const matchesSemester =
        !selectedSemester || String(student.semester) === String(selectedSemester);

      return matchesSearch && matchesDepartment && matchesSemester;
    });
  }, [studentsList, debouncedSearch, selectedDepartment, selectedSemester]);

  // Demonstration of React Hook: useCallback for memoized delete handler
  const handleDeleteStudent = useCallback(async (id) => {
    if (window.confirm("Are you sure you want to delete this student record?")) {
      setIsActionLoading(true);
      try {
        await mockApi.deleteStudent(id);
        setFeedbackMessage("Student record deleted successfully.");
        await refetch();
      } catch (err) {
        setFeedbackMessage("Failed to delete student record.");
      } finally {
        setIsActionLoading(false);
        setTimeout(() => setFeedbackMessage(''), 4000);
      }
    }
  }, [refetch]);

  // Handle Edit Student button click
  const handleEditClick = useCallback((student) => {
    setSelectedStudentForEdit(student);
    openFormModal();
  }, [openFormModal]);

  // Handle Add New Student button click
  const handleAddNewClick = () => {
    setSelectedStudentForEdit(null);
    openFormModal();
  };

  // Handle StudentForm submission (handles both Create and Update)
  const handleFormSubmit = async (formData) => {
    setIsActionLoading(true);
    try {
      if (selectedStudentForEdit) {
        // Edit Mode
        await mockApi.updateStudent(selectedStudentForEdit.id, formData);
        setFeedbackMessage(`Updated student record for "${formData.name}".`);
      } else {
        // Add Mode
        await mockApi.createStudent(formData);
        setFeedbackMessage(`Successfully enrolled new student "${formData.name}".`);
      }
      closeFormModal();
      await refetch();
    } catch (err) {
      setFeedbackMessage(err?.message || "Failed to save student record.");
    } finally {
      setIsActionLoading(false);
      setTimeout(() => setFeedbackMessage(''), 4000);
    }
  };

  const departmentOptions = [
    'Civil Engineering',
    'Computer Engineering',
    'Electronics Engineering',
    'Information Technology',
    'Mechanical Engineering'
  ];

  const semesterOptions = ['1', '2', '3', '4', '5', '6', '7', '8'];

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('');
    setSelectedSemester('');
  };

  return (
    <DashboardLayout role="admin">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Academic Directory • React Hooks Demo</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Student Directory & Enrollment
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 max-w-xl">
              Search, filter, enroll, and manage student profiles using debounced search, memoized filters, and reusable custom hooks.
            </p>
          </div>
          <Button
            variant="primary"
            icon={UserPlus}
            onClick={handleAddNewClick}
            className="shrink-0 bg-white text-indigo-900 hover:bg-slate-100 border-none shadow-lg font-bold"
          >
            Add New Student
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
          {/* Debounced Search Input */}
          <div className="md:col-span-6">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by name, roll number, or email..."
              isDebouncing={searchTerm !== debouncedSearch}
            />
          </div>

          {/* Department Filter Select */}
          <div className="md:col-span-3">
            <Select
              options={departmentOptions}
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              placeholder="All Departments"
            />
          </div>

          {/* Semester Filter Select */}
          <div className="md:col-span-3">
            <Select
              options={semesterOptions.map(s => ({ label: `Semester ${s}`, value: s }))}
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              placeholder="All Semesters"
            />
          </div>
        </div>

        {/* Active Filters Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Filter className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>
              Showing <strong>{filteredStudents.length}</strong> of <strong>{studentsList?.length || 0}</strong> students
            </span>
            {searchTerm !== debouncedSearch && (
              <span className="text-[10px] text-amber-500 font-semibold">(Debouncing...)</span>
            )}
          </div>

          {(searchTerm || selectedDepartment || selectedSemester) && (
            <button
              onClick={clearAllFilters}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Main Content View (Loading / Error / Table) */}
      {loading ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <LoadingSpinner size="lg" className="text-indigo-600" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Simulating API Data Fetching...
          </p>
        </div>
      ) : error ? (
        <div className="p-8 text-center rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
          <h3 className="text-base font-bold text-rose-900 dark:text-rose-200">
            Unable to Load Student Records
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300">{error}</p>
          <Button variant="primary" icon={RefreshCw} onClick={refetch}>
            Try Again
          </Button>
        </div>
      ) : (
        <DataTable
          students={filteredStudents}
          onEdit={handleEditClick}
          onDelete={handleDeleteStudent}
          onClearFilters={clearAllFilters}
        />
      )}

      {/* Student Form Modal (Add / Edit) */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={closeFormModal}
        title={selectedStudentForEdit ? `Edit Record: ${selectedStudentForEdit.name}` : 'Enroll New Student'}
        size="lg"
      >
        <StudentForm
          initialData={selectedStudentForEdit}
          onSubmit={handleFormSubmit}
          onCancel={closeFormModal}
          isSubmitting={isActionLoading}
        />
      </Modal>
    </DashboardLayout>
  );
};

export default StudentManagement;
