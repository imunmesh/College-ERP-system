import React, { useState, useEffect, useContext, useMemo, useCallback, useRef } from 'react';
import { Code2, Sparkles, RefreshCw, CheckCircle2, Play } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import { useTheme } from '../context/ThemeContext';
import useForm from '../hooks/useForm';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import useLocalStorage from '../hooks/useLocalStorage';
import useToggle from '../hooks/useToggle';
import mockApi from '../services/mockApi';

const HooksDemo = () => {
  // 1. useState
  const [counter, setCounter] = useState(0);

  // 2. useEffect
  const [renderTime, setRenderTime] = useState('');
  useEffect(() => {
    setRenderTime(new Date().toLocaleTimeString());
  }, [counter]);

  // 3. useContext
  const { theme, toggleTheme } = useTheme();

  // 4. useRef
  const inputRef = useRef(null);
  const handleFocusClick = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  // 5. useLocalStorage
  const [savedNote, setSavedNote] = useLocalStorage('hooks_demo_note', 'Persistent React Hook note!');

  // 6. useToggle
  const [isToggled, toggleValue, setOff, setOn] = useToggle(false);

  // 7. useDebounce
  const [rawText, setRawText] = useState('');
  const debouncedText = useDebounce(rawText, 500);

  // 8. useMemo
  const memoizedFactorial = useMemo(() => {
    const calcFactorial = (n) => (n <= 1 ? 1 : n * calcFactorial(n - 1));
    return calcFactorial(Math.min(counter, 10));
  }, [counter]);

  // 9. useCallback
  const handleIncrement = useCallback(() => {
    setCounter(prev => prev + 1);
  }, []);

  // 10. useFetch
  const { data: students, loading, refetch } = useFetch(mockApi.getStudents);

  // 11. useForm
  const { values, handleChange, resetForm } = useForm({ testInput: 'Custom Hook Form Input' });

  return (
    <DashboardLayout role="admin">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-700 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-purple-200" />
            <span>Experiment 2 Practical Matrix</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            React Hooks Interactive Matrix
          </h1>
          <p className="text-xs sm:text-sm text-purple-100 max-w-xl">
            Live interactive demonstration of all 6 built-in React hooks and 5 custom hooks for viva & practical evaluation.
          </p>
        </div>
      </div>

      {/* Grid of 11 Hooks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* 1. useState & 9. useCallback */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="indigo">useState & useCallback</Badge>
            <Code2 className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            State & Callback Counter
          </h3>
          <p className="text-xs text-slate-500">Counter Value: <strong className="text-indigo-600 text-sm">{counter}</strong></p>
          <Button variant="primary" size="sm" onClick={handleIncrement} icon={Play}>
            Increment (useCallback)
          </Button>
        </div>

        {/* 2. useEffect */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="emerald">useEffect</Badge>
            <Code2 className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Side Effect Sync
          </h3>
          <p className="text-xs text-slate-500">Last Effect Triggered At:</p>
          <p className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 p-2 rounded">
            {renderTime || 'Mounted'}
          </p>
        </div>

        {/* 3. useContext */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="amber">useContext</Badge>
            <Code2 className="w-4 h-4 text-amber-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Theme Context Access
          </h3>
          <p className="text-xs text-slate-500">Current Theme: <strong className="capitalize">{theme}</strong></p>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            Toggle Theme Context
          </Button>
        </div>

        {/* 4. useMemo */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="info">useMemo</Badge>
            <Code2 className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Computed Calculation
          </h3>
          <p className="text-xs text-slate-500">Factorial({Math.min(counter, 10)}):</p>
          <p className="text-xs font-mono font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 p-2 rounded">
            {memoizedFactorial}
          </p>
        </div>

        {/* 5. useRef */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="error">useRef</Badge>
            <Code2 className="w-4 h-4 text-rose-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            DOM Reference Focus
          </h3>
          <input
            ref={inputRef}
            type="text"
            placeholder="Target input..."
            className="w-full text-xs p-2 rounded border border-slate-300 dark:border-slate-700 bg-transparent"
          />
          <Button variant="outline" size="sm" onClick={handleFocusClick}>
            Focus Input via useRef
          </Button>
        </div>

        {/* 6. useLocalStorage */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="indigo">useLocalStorage</Badge>
            <Code2 className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Persistent Store Sync
          </h3>
          <input
            type="text"
            value={savedNote}
            onChange={(e) => setSavedNote(e.target.value)}
            className="w-full text-xs p-2 rounded border border-slate-300 dark:border-slate-700 bg-transparent"
          />
          <p className="text-[10px] text-slate-400">Persists automatically across refresh!</p>
        </div>

        {/* 7. useToggle */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="emerald">useToggle</Badge>
            <Code2 className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Boolean Toggle State
          </h3>
          <p className="text-xs text-slate-500">Toggle Status: <strong className="text-emerald-600">{isToggled ? 'ACTIVE (TRUE)' : 'INACTIVE (FALSE)'}</strong></p>
          <Button variant="secondary" size="sm" onClick={toggleValue}>
            Toggle Boolean
          </Button>
        </div>

        {/* 8. useDebounce */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="amber">useDebounce</Badge>
            <Code2 className="w-4 h-4 text-amber-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Search Input Delay (500ms)
          </h3>
          <input
            type="text"
            placeholder="Type fast here..."
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full text-xs p-2 rounded border border-slate-300 dark:border-slate-700 bg-transparent"
          />
          <p className="text-xs text-slate-500">Debounced Result: <strong className="text-amber-600">{debouncedText || '--'}</strong></p>
        </div>

        {/* 9. useFetch */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="info">useFetch</Badge>
            <Code2 className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Simulated Async Fetch
          </h3>
          <p className="text-xs text-slate-500">
            {loading ? 'Fetching...' : `Loaded ${students?.length || 0} Students`}
          </p>
          <Button variant="primary" size="sm" icon={RefreshCw} onClick={refetch} isLoading={loading}>
            Refetch Data
          </Button>
        </div>

        {/* 10. useForm */}
        <div className="md:col-span-2 lg:col-span-3 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="indigo">useForm Custom Hook</Badge>
            <Code2 className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Reusable Form State & Validation Controller
          </h3>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Input
              name="testInput"
              value={values.testInput || ''}
              onChange={handleChange}
              placeholder="Test input controlled by useForm"
            />
            <Button variant="secondary" size="sm" onClick={resetForm} className="shrink-0">
              Reset Form
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HooksDemo;
