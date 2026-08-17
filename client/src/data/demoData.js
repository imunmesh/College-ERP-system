// Centralized Demo Data Store for College ERP System

export const initialStudents = [
  {
    id: "student-001",
    rollNumber: "COM2026001",
    name: "Aarav Sharma",
    department: "Computer Engineering",
    semester: 3,
    email: "aarav.sharma@college.edu",
    mobile: "9876543210",
    dob: "2005-04-12",
    address: "B-402 Green Heights, Knowledge Park, City",
    status: "Active"
  },
  {
    id: "student-002",
    rollNumber: "INF2026002",
    name: "Priya Patel",
    department: "Information Technology",
    semester: 3,
    email: "priya.patel@college.edu",
    mobile: "9876543211",
    dob: "2005-08-25",
    address: "A-101 Sunrise Apartments, Station Road, City",
    status: "Active"
  },
  {
    id: "student-003",
    rollNumber: "ELE2026003",
    name: "Rohan Verma",
    department: "Electronics Engineering",
    semester: 5,
    email: "rohan.verma@college.edu",
    mobile: "9876543212",
    dob: "2004-11-05",
    address: "C-12 Royal Colony, Main Street, City",
    status: "Active"
  },
  {
    id: "student-004",
    rollNumber: "CIV2026004",
    name: "Ananya Gupta",
    department: "Civil Engineering",
    semester: 7,
    email: "ananya.gupta@college.edu",
    mobile: "9876543213",
    dob: "2003-02-18",
    address: "D-88 Park View Towers, Ring Road, City",
    status: "Active"
  },
  {
    id: "student-005",
    rollNumber: "MEC2026005",
    name: "Kabir Mehta",
    department: "Mechanical Engineering",
    semester: 3,
    email: "kabir.mehta@college.edu",
    mobile: "9876543214",
    dob: "2005-06-30",
    address: "E-304 Lakeview Residency, Hill Area, City",
    status: "Active"
  },
  {
    id: "student-006",
    rollNumber: "COM2026006",
    name: "Rahul Deshmukh",
    department: "Computer Engineering",
    semester: 3,
    email: "rahul.d@college.edu",
    mobile: "9876543215",
    dob: "2005-01-15",
    address: "Flat 12, Shiv Smruti, Campus Road, City",
    status: "Active"
  },
  {
    id: "student-007",
    rollNumber: "INF2026007",
    name: "Sanya Kulkarni",
    department: "Information Technology",
    semester: 5,
    email: "sanya.k@college.edu",
    mobile: "9876543216",
    dob: "2004-09-09",
    address: "H-501 Tech Park Vista, Cyber Hub, City",
    status: "Active"
  },
  {
    id: "student-008",
    rollNumber: "COM2026008",
    name: "Vikramaditya Nair",
    department: "Computer Engineering",
    semester: 1,
    email: "vikram.n@college.edu",
    mobile: "9876543217",
    dob: "2006-03-22",
    address: "P-45 Palm Grove, East Enclave, City",
    status: "Active"
  }
];

export const initialNotices = [
  {
    id: "notice-001",
    title: "Mid-Semester Examination Schedule Announced",
    description: "The mid-semester examinations for Semesters 3, 5, and 7 will commence from September 1st, 2026. Hall tickets will be issued starting next Monday.",
    category: "Exam",
    priority: "High",
    targetAudience: "Students",
    date: "2026-08-16",
    author: "Academic Cell",
    important: true
  },
  {
    id: "notice-002",
    title: "Annual Hackathon 2026 Registration Open",
    description: "Register your teams of up to 4 members for the 36-hour National Level Hackathon. Cash prizes worth 2 Lakhs plus internship opportunities!",
    category: "Event",
    priority: "Medium",
    targetAudience: "All",
    date: "2026-08-14",
    author: "Tech Club",
    important: false
  },
  {
    id: "notice-003",
    title: "Fee Payment Deadline Reminder - Semester 3",
    description: "Last date to pay semester tuition fees without late charges is August 25, 2026. Please make payments via online portal or accounts desk.",
    category: "Academic",
    priority: "High",
    targetAudience: "Students",
    date: "2026-08-10",
    author: "Accounts Office",
    important: true
  },
  {
    id: "notice-004",
    title: "Faculty Research Grant Applications 2026",
    description: "Faculty members are invited to submit interdisciplinary research proposals for the annual university seed grant program.",
    category: "General",
    priority: "Low",
    targetAudience: "Faculty",
    date: "2026-08-08",
    author: "R&D Directorate",
    important: false
  }
];

export const adminData = {
  stats: {
    students: "50",
    faculty: "36",
    departments: "5",
    subjects: "40+"
  },
  departmentDistribution: [
    { name: "Civil Engineering", count: 10, color: "bg-indigo-600", percentage: 20 },
    { name: "Computer Engineering", count: 10, color: "bg-blue-500", percentage: 20 },
    { name: "Electronics Engineering", count: 10, color: "bg-emerald-500", percentage: 20 },
    { name: "Information Technology", count: 10, color: "bg-amber-500", percentage: 20 },
    { name: "Mechanical Engineering", count: 10, color: "bg-rose-500", percentage: 20 }
  ],
  recentActivities: [
    { id: "act-1", action: "New student added", detail: "Aarav Sharma (COM2026001)", time: "10 mins ago", type: "student" },
    { id: "act-2", action: "New faculty member added", detail: "Dr. Priya Verma (Computer Dept)", time: "45 mins ago", type: "faculty" },
    { id: "act-3", action: "Notice published", detail: "End Semester Exam Schedule 2026", time: "2 hours ago", type: "notice" },
    { id: "act-4", action: "Subject assigned", detail: "Advanced DBMS assigned to Prof. K. Mehta", time: "4 hours ago", type: "subject" },
    { id: "act-5", action: "Result published", detail: "Semester 2 Re-evaluation Results", time: "1 day ago", type: "result" }
  ]
};

export const facultyData = {
  stats: {
    assignedSubjects: "4",
    todaysClasses: "3",
    pendingEvaluations: "18",
    averageAttendance: "91.2%"
  },
  todaysSchedule: [
    { id: "f-sched-1", subject: "Data Structures & Algorithms", code: "CS-302", time: "09:30 AM - 10:30 AM", room: "Lab 3B", batch: "Comp Sem 3", status: "Completed" },
    { id: "f-sched-2", subject: "Database Management Systems", code: "CS-304", time: "11:15 AM - 12:15 PM", room: "Hall A2", batch: "IT Sem 3", status: "Ongoing" },
    { id: "f-sched-3", subject: "Object Oriented Programming Lab", code: "CS-306", time: "02:00 PM - 04:00 PM", room: "Software Lab 1", batch: "Comp Sem 3 (B1)", status: "Upcoming" }
  ],
  pendingTasks: [
    { id: "task-1", title: "Attendance Pending", detail: "CS-304 Database Systems - Batch B2", priority: "High", dueDate: "Today" },
    { id: "task-2", title: "Assignments to Evaluate", detail: "18 submissions for DBMS Assignment 2", priority: "Medium", dueDate: "Tomorrow" },
    { id: "task-3", title: "Internal Marks Pending", detail: "Mid-Sem Practical Marks - OOP Lab", priority: "High", dueDate: "20 Aug 2026" }
  ]
};

export const studentData = {
  stats: {
    attendance: "87.5%",
    currentSgpa: "8.42",
    pendingAssignments: "3",
    currentSemester: "Semester 3"
  },
  attendanceBreakdown: [
    { subject: "Database Management Systems", code: "CS-304", attended: 28, total: 30, percentage: 93.3 },
    { subject: "Data Structures & Algorithms", code: "CS-302", attended: 25, total: 30, percentage: 83.3 },
    { subject: "Discrete Mathematics", code: "MA-301", attended: 27, total: 30, percentage: 90.0 },
    { subject: "Computer Architecture", code: "CS-305", attended: 26, total: 31, percentage: 83.8 }
  ],
  upcomingAssignments: [
    { id: "asgn-1", subject: "Database Management Systems", title: "Normalization & SQL Queries", dueDate: "20 Aug 2026", status: "Pending", priority: "Urgent" },
    { id: "asgn-2", subject: "Data Structures", title: "AVL Trees & Heap Implementation", dueDate: "23 Aug 2026", status: "Pending", priority: "Medium" },
    { id: "asgn-3", subject: "Computer Architecture", title: "Instruction Pipelining Analysis", dueDate: "28 Aug 2026", status: "Pending", priority: "Normal" }
  ],
  weeklyTimetable: [
    { time: "09:30 AM", subject: "Database Systems", room: "Hall A2", faculty: "Prof. K. Mehta" },
    { time: "10:30 AM", subject: "Discrete Maths", room: "Room 105", faculty: "Dr. S. Nair" },
    { time: "11:30 AM", subject: "Break / Library", room: "--", faculty: "--" },
    { time: "12:15 PM", subject: "Data Structures Lab", room: "Lab 3B", faculty: "Prof. V. Sharma" },
    { time: "02:00 PM", subject: "Computer Architecture", room: "Room 201", faculty: "Prof. R. Gupta" }
  ]
};

export const featuresList = [
  {
    iconName: "Users",
    title: "Student Management",
    description: "Manage student profiles, department enrollments, academic progression, and history seamlessly."
  },
  {
    iconName: "UserCheck",
    title: "Faculty Management",
    description: "Assign courses, manage faculty workloads, department responsibilities, and performance."
  },
  {
    iconName: "Calendar",
    title: "Attendance Tracking",
    description: "Track daily and subject-wise attendance with automated percentage calculation and alerts."
  },
  {
    iconName: "BookOpen",
    title: "Assignments Portal",
    description: "Create, distribute, submit, and grade course assignments with real-time deadline monitoring."
  },
  {
    iconName: "Award",
    title: "Results & Grading",
    description: "Manage internal marks, practical assessments, semester grades, CGPA/SGPA calculations."
  },
  {
    iconName: "Clock",
    title: "Timetable Management",
    description: "Dynamic weekly schedules for students and faculty with room allocations and clash detection."
  },
  {
    iconName: "Bell",
    title: "Smart Notifications",
    description: "Broadcast urgent college notices, department updates, and individual notifications instantly."
  },
  {
    iconName: "BarChart3",
    title: "Analytics & Reports",
    description: "Comprehensive visual dashboards for attendance, academic performance, and department metrics."
  }
];
