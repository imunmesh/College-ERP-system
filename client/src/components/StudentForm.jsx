import React, { useEffect, useRef } from 'react';
import { User, Mail, Hash, Phone, Calendar, MapPin, Building2 } from 'lucide-react';
import useForm from '../hooks/useForm';
import Input from './ui/Input';
import Select from './ui/Select';
import Button from './ui/Button';

// Custom validation function for Student Form
const validateStudentForm = (values) => {
  const errors = {};

  if (!values.name || !values.name.trim()) {
    errors.name = 'Full Name is required';
  }

  if (!values.email) {
    errors.email = 'Email address is required';
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!values.rollNumber || !values.rollNumber.trim()) {
    errors.rollNumber = 'Roll Number is required';
  }

  if (!values.department) {
    errors.department = 'Please select a department';
  }

  if (!values.semester) {
    errors.semester = 'Please select a semester';
  }

  if (!values.mobile) {
    errors.mobile = 'Mobile number is required';
  } else if (!/^\d{10}$/.test(values.mobile)) {
    errors.mobile = 'Must be a valid 10-digit mobile number';
  }

  if (!values.dob) {
    errors.dob = 'Date of birth is required';
  }

  return errors;
};

const initialFormValues = {
  name: '',
  email: '',
  rollNumber: '',
  department: 'Computer Engineering',
  semester: '3',
  mobile: '',
  dob: '',
  address: ''
};

const StudentForm = ({
  initialData = null,
  onSubmit = null,
  onCancel = null,
  isSubmitting = false
}) => {
  // useRef demonstration: auto-focus the Full Name input field on mount
  const nameInputRef = useRef(null);

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    setValues
  } = useForm(initialFormValues, validateStudentForm);

  // If initialData is provided (Edit Mode), setValues to pre-fill form
  useEffect(() => {
    if (initialData) {
      setValues({
        name: initialData.name || '',
        email: initialData.email || '',
        rollNumber: initialData.rollNumber || '',
        department: initialData.department || 'Computer Engineering',
        semester: String(initialData.semester || '3'),
        mobile: initialData.mobile || '',
        dob: initialData.dob || '',
        address: initialData.address || ''
      });
    } else {
      setValues(initialFormValues);
    }
  }, [initialData, setValues]);

  // Focus Full Name input field using useRef
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const departmentOptions = [
    'Civil Engineering',
    'Computer Engineering',
    'Electronics Engineering',
    'Information Technology',
    'Mechanical Engineering'
  ];

  const semesterOptions = ['1', '2', '3', '4', '5', '6', '7', '8'];

  const onFormSubmit = async (formValues) => {
    if (onSubmit) {
      await onSubmit(formValues);
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name with useRef auto-focus */}
        <Input
          ref={nameInputRef}
          label="Full Name"
          name="name"
          placeholder="e.g. Aarav Sharma"
          required
          icon={User}
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />

        {/* Email */}
        <Input
          label="College Email"
          name="email"
          type="email"
          placeholder="name@college.edu"
          required
          icon={Mail}
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />

        {/* Roll Number */}
        <Input
          label="Roll / Enrollment Number"
          name="rollNumber"
          placeholder="e.g. COM2026001"
          required
          icon={Hash}
          value={values.rollNumber}
          onChange={handleChange}
          error={errors.rollNumber}
        />

        {/* Mobile Number */}
        <Input
          label="Mobile Number (10 digits)"
          name="mobile"
          placeholder="9876543210"
          required
          icon={Phone}
          value={values.mobile}
          onChange={handleChange}
          error={errors.mobile}
        />

        {/* Department */}
        <Select
          label="Department"
          name="department"
          required
          icon={Building2}
          options={departmentOptions}
          value={values.department}
          onChange={handleChange}
          error={errors.department}
        />

        {/* Semester */}
        <Select
          label="Semester"
          name="semester"
          required
          options={semesterOptions}
          value={values.semester}
          onChange={handleChange}
          error={errors.semester}
        />

        {/* Date of Birth */}
        <Input
          label="Date of Birth"
          name="dob"
          type="date"
          required
          icon={Calendar}
          value={values.dob}
          onChange={handleChange}
          error={errors.dob}
        />

        {/* Address */}
        <Input
          label="Residential Address"
          name="address"
          placeholder="Street, City, Pincode"
          icon={MapPin}
          value={values.address}
          onChange={handleChange}
          error={errors.address}
        />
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
          {initialData ? 'Update Student Record' : 'Create Student Profile'}
        </Button>
      </div>
    </form>
  );
};

export default StudentForm;
