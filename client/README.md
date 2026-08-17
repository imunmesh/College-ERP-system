# College ERP System — Experiments 1 & 2

A modern, responsive, and interactive frontend for a **College ERP System** built using **React.js + Vite + Tailwind CSS (v4) + React Router DOM + Lucide React Icons**.

---

## 🎯 Experiment 2 – React Hooks Overview

Experiment 2 extends the College ERP System with practical demonstrations of built-in React hooks, custom hooks, form validation, debounced search, memoized derived state, DOM references, and simulated async data operations with loading and error boundaries.

### 🧩 Demonstrated React Hooks

| Hook | Demonstrated Usage | File Location |
| :--- | :--- | :--- |
| `useState` | Form inputs, modal toggles, search text, active filters | `StudentManagement.jsx`, `NoticeManagement.jsx` |
| `useEffect` | Data fetching triggers, document theme sync, unmount cleanup | `useFetch.js`, `ThemeContext.jsx` |
| `useContext` | Dark/Light mode theme state provider | `ThemeContext.jsx` |
| `useMemo` | Derived filtering of students & notices by search, dept, semester | `StudentManagement.jsx`, `NoticeManagement.jsx` |
| `useCallback` | Memoized handlers for delete & form submissions | `StudentManagement.jsx` |
| `useRef` | Auto-focusing "Full Name" input upon form mount | `StudentForm.jsx`, `NoticeForm.jsx` |
| `useForm` | **Custom Hook**: Values, errors, validation, reset, setValues | `hooks/useForm.js`, `StudentForm.jsx` |
| `useFetch` | **Custom Hook**: `{ data, loading, error, refetch }` data loader | `hooks/useFetch.js`, `StudentManagement.jsx` |
| `useDebounce` | **Custom Hook**: 400ms search input debouncing | `hooks/useDebounce.js`, `StudentManagement.jsx` |
| `useLocalStorage` | **Custom Hook**: Persistent storage for theme & role | `hooks/useLocalStorage.js`, `ThemeContext.jsx` |
| `useToggle` | **Custom Hook**: Boolean toggling for modals & drawers | `hooks/useToggle.js`, `Sidebar.jsx` |

---

## 🛠️ Architecture & Service Layer (`mockApi.js`)

All pages fetch datasets asynchronously through `src/services/mockApi.js` using `useFetch`:

```text
demoData.js → mockApi.js (Simulated 600-800ms delays + localStorage CRUD) → useFetch() → Page → Components
```

This guarantees seamless replacement with real Express REST API endpoints in future experiments without rewriting UI components.

---

## 🚦 Available Routes

- `/` → Home Landing Page
- `/login` → Role Selection & Quick Demo Login
- `/admin/dashboard` → Admin Overview & Statistics
- `/faculty/dashboard` → Faculty Workstation & Schedules
- `/student/dashboard` → Student Dashboard & Attendance Meter
- `/admin/students` → **Student Directory & Enrollment** (Debounced search, filters, Add/Edit/Delete CRUD)
- `/admin/notices` → **Campus Noticeboard Management** (Broadcast notices with full validation)
- `/hooks-demo` → **Interactive React Hooks Matrix** (Live lab & viva demonstration page)

---

## 🔑 Demo Login Credentials

- **Admin**: `admin@college.edu` | Password: `Password123!`
- **Faculty**: `faculty@college.edu` | Password: `Password123!`
- **Student**: `student@college.edu` | Password: `Password123!`

---

## 🔧 Getting Started

```bash
# 1. Install dependencies
cd client
npm install

# 2. Run local dev server
npm run dev

# 3. Build for production
npm run build
```
