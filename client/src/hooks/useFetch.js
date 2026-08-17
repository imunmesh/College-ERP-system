import { useState, useEffect, useCallback } from 'react';

/**
 * Custom Hook: useFetch
 * Executes async data fetching with loading, error states, refetch handler, and unmount safety.
 */
export const useFetch = (fetchFn, autoFetch = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState(null);

  const executeFetch = useCallback(async () => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn();
      if (isMounted) {
        setData(result);
        setLoading(false);
      }
    } catch (err) {
      if (isMounted) {
        setError(err?.message || 'Failed to fetch data');
        setLoading(false);
      }
    }

    return () => {
      isMounted = false;
    };
  }, [fetchFn]);

  useEffect(() => {
    if (autoFetch) {
      executeFetch();
    }
  }, [executeFetch, autoFetch]);

  return {
    data,
    loading,
    error,
    refetch: executeFetch
  };
};

export default useFetch;
