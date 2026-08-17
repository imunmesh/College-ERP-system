import { initialStudents, initialNotices, adminData, facultyData, studentData } from '../data/demoData';

// Helper to access or initialize simulated database in localStorage
const getLocalCollection = (key, defaultData) => {
  try {
    const item = localStorage.getItem(key);
    if (item) return JSON.parse(item);
    localStorage.setItem(key, JSON.stringify(defaultData));
    return defaultData;
  } catch (e) {
    return defaultData;
  }
};

const saveLocalCollection = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Failed to save ${key} to localStorage`, e);
  }
};

/**
 * Simulated Async Mock API Service
 * Encapsulates async network delays (600-800ms) and local CRUD persistence.
 */
export const mockApi = {
  // --- STUDENT APIs ---
  getStudents: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const collection = getLocalCollection('erp_students_db', initialStudents);
        resolve([...collection]);
      }, 700);
    });
  },

  createStudent: (newStudent) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const collection = getLocalCollection('erp_students_db', initialStudents);
        const createdItem = {
          id: `student-${Date.now()}`,
          status: 'Active',
          ...newStudent
        };
        const updated = [createdItem, ...collection];
        saveLocalCollection('erp_students_db', updated);
        resolve(createdItem);
      }, 800);
    });
  },

  updateStudent: (id, updatedFields) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const collection = getLocalCollection('erp_students_db', initialStudents);
        const index = collection.findIndex(s => s.id === id);
        if (index === -1) {
          reject(new Error("Student record not found"));
          return;
        }
        collection[index] = { ...collection[index], ...updatedFields };
        saveLocalCollection('erp_students_db', collection);
        resolve(collection[index]);
      }, 700);
    });
  },

  deleteStudent: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const collection = getLocalCollection('erp_students_db', initialStudents);
        const updated = collection.filter(s => s.id !== id);
        saveLocalCollection('erp_students_db', updated);
        resolve({ success: true, id });
      }, 600);
    });
  },

  // --- NOTICE APIs ---
  getNotices: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const collection = getLocalCollection('erp_notices_db', initialNotices);
        resolve([...collection]);
      }, 650);
    });
  },

  createNotice: (newNotice) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const collection = getLocalCollection('erp_notices_db', initialNotices);
        const createdNotice = {
          id: `notice-${Date.now()}`,
          date: newNotice.date || new Date().toISOString().split('T')[0],
          author: newNotice.author || 'Academic Cell',
          important: newNotice.priority === 'High',
          ...newNotice
        };
        const updated = [createdNotice, ...collection];
        saveLocalCollection('erp_notices_db', updated);
        resolve(createdNotice);
      }, 800);
    });
  },

  // --- DASHBOARD STATS APIs ---
  getAdminStats: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const students = getLocalCollection('erp_students_db', initialStudents);
        resolve({
          ...adminData,
          stats: {
            ...adminData.stats,
            students: String(students.length)
          }
        });
      }, 600);
    });
  },

  getFacultySchedule: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...facultyData });
      }, 650);
    });
  },

  getStudentAssignments: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...studentData });
      }, 650);
    });
  }
};

export default mockApi;
