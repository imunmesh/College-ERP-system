import { useState, useCallback } from 'react';

/**
 * Custom Hook: useForm
 * Handles form state, custom validation, error tracking, field changes, and submission.
 */
export const useForm = (initialValues = {}, validate = null) => {
  const [values, setValuesState] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update a single field value or batch object
  const handleChange = useCallback((eOrName, val) => {
    if (eOrName && eOrName.target) {
      const { name, value, type, checked } = eOrName.target;
      setValuesState(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
      // Clear error on change if present
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    } else if (typeof eOrName === 'string') {
      setValuesState(prev => ({
        ...prev,
        [eOrName]: val
      }));
      if (errors[eOrName]) {
        setErrors(prev => ({ ...prev, [eOrName]: '' }));
      }
    }
  }, [errors]);

  // Set all form values (useful for pre-filling edit forms)
  const setValues = useCallback((newValues) => {
    setValuesState(newValues);
    setErrors({});
  }, []);

  // Reset form to initial state
  const resetForm = useCallback(() => {
    setValuesState(initialValues);
    setErrors({});
    setIsSubmitting(false);
  }, [initialValues]);

  // Handle form submission
  const handleSubmit = useCallback((onSubmitCallback) => async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    setIsSubmitting(true);

    let validationErrors = {};
    if (validate) {
      validationErrors = validate(values);
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        await onSubmitCallback(values);
      } catch (err) {
        console.error("Form submission error:", err);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setIsSubmitting(false);
    }
  }, [values, validate]);

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setValues,
    setErrors
  };
};

export default useForm;
