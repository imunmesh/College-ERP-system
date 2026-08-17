import React, { useEffect, useRef } from 'react';
import { Bell, Calendar, Tag, AlertTriangle, Users } from 'lucide-react';
import useForm from '../hooks/useForm';
import Input from './ui/Input';
import Select from './ui/Select';
import Button from './ui/Button';

const validateNoticeForm = (values) => {
  const errors = {};

  if (!values.title || !values.title.trim()) {
    errors.title = 'Notice Title is required';
  }

  if (!values.description || !values.description.trim()) {
    errors.description = 'Notice Description is required';
  } else if (values.description.length < 10) {
    errors.description = 'Description should be at least 10 characters long';
  }

  if (!values.category) {
    errors.category = 'Please select a category';
  }

  if (!values.priority) {
    errors.priority = 'Please select a priority level';
  }

  if (!values.targetAudience) {
    errors.targetAudience = 'Please select target audience';
  }

  if (!values.date) {
    errors.date = 'Publication date is required';
  }

  return errors;
};

const initialNoticeValues = {
  title: '',
  description: '',
  category: 'Academic',
  priority: 'Medium',
  targetAudience: 'All',
  date: new Date().toISOString().split('T')[0]
};

const NoticeForm = ({ onSubmit = null, onCancel = null, isSubmitting = false }) => {
  const titleInputRef = useRef(null);

  const {
    values,
    errors,
    handleChange,
    handleSubmit
  } = useForm(initialNoticeValues, validateNoticeForm);

  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  const categoryOptions = ['Academic', 'Exam', 'Event', 'General'];
  const priorityOptions = ['High', 'Medium', 'Low'];
  const audienceOptions = ['All', 'Students', 'Faculty'];

  const onFormSubmit = async (formValues) => {
    if (onSubmit) {
      await onSubmit(formValues);
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 text-left">
      {/* Title */}
      <Input
        ref={titleInputRef}
        label="Notice Title"
        name="title"
        placeholder="e.g. Mid-Semester Exam Schedule 2026"
        required
        icon={Bell}
        value={values.title}
        onChange={handleChange}
        error={errors.title}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Category */}
        <Select
          label="Category"
          name="category"
          required
          icon={Tag}
          options={categoryOptions}
          value={values.category}
          onChange={handleChange}
          error={errors.category}
        />

        {/* Priority */}
        <Select
          label="Priority Level"
          name="priority"
          required
          icon={AlertTriangle}
          options={priorityOptions}
          value={values.priority}
          onChange={handleChange}
          error={errors.priority}
        />

        {/* Target Audience */}
        <Select
          label="Target Audience"
          name="targetAudience"
          required
          icon={Users}
          options={audienceOptions}
          value={values.targetAudience}
          onChange={handleChange}
          error={errors.targetAudience}
        />
      </div>

      {/* Date */}
      <Input
        label="Publication Date"
        name="date"
        type="date"
        required
        icon={Calendar}
        value={values.date}
        onChange={handleChange}
        error={errors.date}
      />

      {/* Description */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Notice Description <span className="text-rose-500">*</span>
        </label>
        <textarea
          name="description"
          rows={4}
          placeholder="Enter complete notice announcement details..."
          value={values.description}
          onChange={handleChange}
          className={`w-full rounded-lg border text-sm p-3 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 ${
            errors.description
              ? 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200'
              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100'
          }`}
        />
        {errors.description && (
          <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
            {errors.description}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} type="button">
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
        >
          Publish Notice
        </Button>
      </div>
    </form>
  );
};

export default NoticeForm;
