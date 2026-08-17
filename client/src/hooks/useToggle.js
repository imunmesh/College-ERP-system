import { useState, useCallback } from 'react';

/**
 * Custom Hook: useToggle
 * Provides state management for boolean toggles (modals, drawers, switches).
 */
export const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(prev => !prev);
  }, []);

  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  return [value, toggle, setFalse, setTrue, setValue];
};

export default useToggle;
