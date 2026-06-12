export const departments = [
    'Computer Science',
    'Engineering',
    'Business Administration',
    'Medicine',
    'Law',
    'Arts & Humanities',
    'Sciences',
    'Mathematics',
    'Physics',
];

export const stats = {
    totalStudents: 12847,
    totalLecturers: 486,
    attendanceRate: 94.2,
    pendingApprovals: 12,
    activeCourses: 312,
    revenueThisMonth: 3500000,
    libraryBooks: 24580,
    graduationRate: 87.5,
};

export const enrollmentTrend = [
    { month: 'Jan', undergraduate: 320, postgraduate: 85, diploma: 45 },
    { month: 'Feb', undergraduate: 280, postgraduate: 72, diploma: 38 },
    { month: 'Mar', undergraduate: 410, postgraduate: 95, diploma: 52 },
    { month: 'Apr', undergraduate: 250, postgraduate: 68, diploma: 30 },
    { month: 'May', undergraduate: 520, postgraduate: 110, diploma: 65 },
    { month: 'Jun', undergraduate: 580, postgraduate: 125, diploma: 72 },
    { month: 'Jul', undergraduate: 390, postgraduate: 88, diploma: 48 },
    { month: 'Aug', undergraduate: 720, postgraduate: 145, diploma: 85 },
    { month: 'Sep', undergraduate: 890, postgraduate: 168, diploma: 95 },
    { month: 'Oct', undergraduate: 310, postgraduate: 75, diploma: 42 },
    { month: 'Nov', undergraduate: 260, postgraduate: 62, diploma: 35 },
    { month: 'Dec', undergraduate: 180, postgraduate: 48, diploma: 28 },
];

export const attendanceOverview = [
    { department: 'Computer Science', rate: 95 },
    { department: 'Engineering', rate: 93 },
    { department: 'Business', rate: 91 },
    { department: 'Medicine', rate: 97 },
    { department: 'Law', rate: 89 },
    { department: 'Sciences', rate: 92 },
];

export const performanceData = [
    { grade: 'A', count: 2840 },
    { grade: 'B', count: 4120 },
    { grade: 'C', count: 3250 },
    { grade: 'D', count: 980 },
    { grade: 'F', count: 320 },
];

export const recentActivities = [
    { id: '1', user: 'James Wilson', action: 'enrolled in', target: 'CS-401 Advanced Algorithms', time: '5 min ago', type: 'payment' },
    { id: '2', user: 'Dr. Emily Chen', action: 'submitted grades for', target: 'MATH-201 Final Exam', time: '12 min ago', type: 'approval' },
    { id: '3', user: 'Admin System', action: 'approved leave request for', target: 'Prof. Michael Brown', time: '28 min ago', type: 'request' },
    { id: '4', user: 'Lisa Anderson', action: 'paid tuition for', target: 'Fall 2026 Semester', time: '1 hour ago', type: 'payment' },
    { id: '5', user: 'Mark Thompson', action: 'verified documents for', target: 'Sophia Martinez', time: '2 hours ago', type: 'document' },
    { id: '6', user: 'System', action: 'flagged overdue book for', target: 'Michael Chen', time: '3 hours ago', type: 'alert' },
];

export const upcomingEvents = [
    { id: '1', title: 'Fall Semester Registration Opens', date: '2026-06-15', location: 'Online Portal', type: 'Academic' },
    { id: '2', title: 'Faculty Senate Meeting', date: '2026-06-18', location: 'Admin Building Rm 301', type: 'Meeting' },
    { id: '3', title: 'Mid-Term Examinations', date: '2026-06-22', location: 'All Campuses', type: 'Exam' },
    { id: '4', title: 'International Students Orientation', date: '2026-06-25', location: 'Student Center', type: 'Social' },
    { id: '5', title: 'Research Symposium 2026', date: '2026-07-02', location: 'Science Hall', type: 'Academic' },
];

export const students = [
    { id: 'STU-2024-001', name: 'James Wilson', email: 'j.wilson@university.edu', department: 'Computer Science', program: 'BSc Computer Science', year: 3, gpa: 3.72, status: 'active', attendance: 94 },
    { id: 'STU-2024-002', name: 'Emma Thompson', email: 'e.thompson@university.edu', department: 'Business Administration', program: 'BBA', year: 2, gpa: 3.45, status: 'active', attendance: 88 },
    { id: 'STU-2024-003', name: 'Michael Chen', email: 'm.chen@university.edu', department: 'Medicine', program: 'MBBS', year: 4, gpa: 3.91, status: 'active', attendance: 97 },
    { id: 'STU-2024-004', name: 'Sophia Martinez', email: 's.martinez@university.edu', department: 'Law', program: 'LLB', year: 1, gpa: 3.58, status: 'active', attendance: 91 },
    { id: 'STU-2024-005', name: 'David Kim', email: 'd.kim@university.edu', department: 'Engineering', program: 'BEng Mechanical', year: 3, gpa: 3.21, status: 'inactive', attendance: 72 },
    { id: 'STU-2024-006', name: 'Olivia Brown', email: 'o.brown@university.edu', department: 'Arts & Humanities', program: 'BA English', year: 2, gpa: 3.67, status: 'active', attendance: 89 },
    { id: 'STU-2024-007', name: 'Ryan Patel', email: 'r.patel@university.edu', department: 'Computer Science', program: 'MSc Data Science', year: 1, gpa: 3.84, status: 'active', attendance: 96 },
    { id: 'STU-2024-008', name: 'Anna Rodriguez', email: 'a.rodriguez@university.edu', department: 'Sciences', program: 'BSc Biology', year: 4, gpa: 3.95, status: 'active', attendance: 93 },
];

export const lecturers = [
    { id: 'LEC-001', name: 'Dr. Emily Chen', email: 'e.chen@university.edu', department: 'Mathematics', title: 'Associate Professor', courses: 4, students: 186, rating: 4.8, status: 'active' },
    { id: 'LEC-002', name: 'Prof. Michael Brown', email: 'm.brown@university.edu', department: 'Physics', title: 'Professor', courses: 3, students: 142, rating: 4.6, status: 'inactive' },
    { id: 'LEC-003', name: 'Dr. Sarah Mitchell', email: 's.mitchell@university.edu', department: 'Computer Science', title: 'Senior Lecturer', courses: 5, students: 220, rating: 4.9, status: 'active' },
    { id: 'LEC-004', name: 'Dr. Robert Taylor', email: 'r.taylor@university.edu', department: 'Business Administration', title: 'Lecturer', courses: 3, students: 165, rating: 4.4, status: 'active' },
    { id: 'LEC-005', name: 'Prof. Lisa Wang', email: 'l.wang@university.edu', department: 'Medicine', title: 'Professor', courses: 2, students: 98, rating: 4.7, status: 'active' },
];

export const courses = [
    { id: 'CS-401', name: 'Advanced Algorithms', department: 'Computer Science', credits: 4, semester: 'Fall 2026', lecturer: 'Dr. Sarah Mitchell', enrolled: 45, capacity: 50, status: 'active' },
    { id: 'MATH-201', name: 'Calculus II', department: 'Mathematics', credits: 3, semester: 'Fall 2026', lecturer: 'Dr. Emily Chen', enrolled: 120, capacity: 150, status: 'active' },
    { id: 'PHY-101', name: 'Physics Fundamentals', department: 'Physics', credits: 4, semester: 'Fall 2026', lecturer: 'Prof. Michael Brown', enrolled: 85, capacity: 100, status: 'active' },
    { id: 'BUS-301', name: 'Strategic Management', department: 'Business Administration', credits: 3, semester: 'Fall 2026', lecturer: 'Dr. Robert Taylor', enrolled: 62, capacity: 80, status: 'active' },
    { id: 'MED-501', name: 'Clinical Practice', department: 'Medicine', credits: 6, semester: 'Fall 2026', lecturer: 'Prof. Lisa Wang', enrolled: 30, capacity: 30, status: 'active' },
];

export const subjects = [
    { code: 'CS-101', name: 'Introduction to Programming', credits: 3, department: 'Computer Science', prerequisites: 'None' },
    { code: 'MATH-101', name: 'Linear Algebra', credits: 3, department: 'Mathematics', prerequisites: 'MATH-100' },
    { code: 'ENG-201', name: 'Technical Writing', credits: 2, department: 'Arts & Humanities', prerequisites: 'ENG-101' },
    { code: 'BUS-101', name: 'Principles of Management', credits: 3, department: 'Business Administration', prerequisites: 'None' },
];

export const semesters = [
    { id: 'SEM-2026-F', name: 'Fall 2026', start: 'Sep 01, 2026', end: 'Dec 15, 2026', status: 'upcoming', students: 11200 },
    { id: 'SEM-2026-S', name: 'Spring 2026', start: 'Jan 15, 2026', end: 'May 30, 2026', status: 'active', students: 10850 },
    { id: 'SEM-2025-F', name: 'Fall 2025', start: 'Sep 01, 2025', end: 'Dec 15, 2025', status: 'completed', students: 10500 },
];

export const timetable = [
    { day: 'Monday', time: '8:00 - 10:00', course: 'CS-401', room: 'Lab 201', lecturer: 'Dr. Sarah Mitchell' },
    { day: 'Monday', time: '10:00 - 12:00', course: 'MATH-201', room: 'Hall A', lecturer: 'Dr. Emily Chen' },
    { day: 'Tuesday', time: '9:00 - 11:00', course: 'PHY-101', room: 'Lab 3', lecturer: 'Prof. Michael Brown' },
    { day: 'Wednesday', time: '14:00 - 16:00', course: 'BUS-301', room: 'Room 204', lecturer: 'Dr. Robert Taylor' },
    { day: 'Thursday', time: '8:00 - 12:00', course: 'MED-501', room: 'Clinic A', lecturer: 'Prof. Lisa Wang' },
    { day: 'Friday', time: '10:00 - 12:00', course: 'CS-401', room: 'Lab 201', lecturer: 'Dr. Sarah Mitchell' },
];

export const exams = [
    { id: 'EX-001', course: 'CS-401 Advanced Algorithms', type: 'Final', date: 'Jun 22, 2026', time: '9:00 AM - 12:00 PM', venue: 'Hall A', students: 45, status: 'scheduled' },
    { id: 'EX-002', course: 'MATH-201 Calculus II', type: 'Mid-Term', date: 'Jun 20, 2026', time: '2:00 PM - 4:00 PM', venue: 'Hall B', students: 120, status: 'scheduled' },
    { id: 'EX-003', course: 'PHY-101 Physics Fundamentals', type: 'Final', date: 'Jun 25, 2026', time: '10:00 AM - 1:00 PM', venue: 'Lab 3', students: 85, status: 'scheduled' },
    { id: 'EX-004', course: 'BUS-301 Strategic Management', type: 'Final', date: 'Jun 28, 2026', time: '9:00 AM - 11:00 AM', venue: 'Room 204', students: 62, status: 'pending' },
];

export const examResults = [
    { student: 'James Wilson', course: 'CS-401', score: 88, grade: 'A-', status: 'published' },
    { student: 'Emma Thompson', course: 'MATH-201', score: 76, grade: 'B', status: 'published' },
    { student: 'Michael Chen', course: 'MED-501', score: 94, grade: 'A', status: 'published' },
    { student: 'Sophia Martinez', course: 'BUS-301', score: 82, grade: 'B+', status: 'pending' },
    { student: 'Ryan Patel', course: 'CS-401', score: 91, grade: 'A', status: 'published' },
];

export const approvals = [
    { id: 'APR-001', type: 'Leave Request', requester: 'Prof. Michael Brown', date: '2 hours ago', status: 'pending', priority: 'high', description: 'Medical leave for 2 weeks' },
    { id: 'APR-002', type: 'Registration', requester: 'Sophia Martinez', date: '4 hours ago', status: 'pending', priority: 'medium', description: 'New student registration - Law program' },
    { id: 'APR-003', type: 'Course Enrollment', requester: 'Ryan Patel', date: '6 hours ago', status: 'pending', priority: 'low', description: 'Enrollment in CS-401 Advanced Algorithms' },
    { id: 'APR-004', type: 'Scholarship', requester: 'James Wilson', date: '1 day ago', status: 'pending', priority: 'high', description: 'Merit scholarship application' },
    { id: 'APR-005', type: 'Document Verification', requester: 'Emma Thompson', date: '1 day ago', status: 'approved', priority: 'medium', description: 'Transcript verification for transfer' },
];

export const invoices = [
    { id: 'INV-2026-001', student: 'James Wilson', amount: 4500, due: 'Jun 30, 2026', status: 'paid' },
    { id: 'INV-2026-002', student: 'Emma Thompson', amount: 4200, due: 'Jun 30, 2026', status: 'pending' },
    { id: 'INV-2026-003', student: 'Michael Chen', amount: 6800, due: 'Jun 30, 2026', status: 'paid' },
    { id: 'INV-2026-004', student: 'David Kim', amount: 4500, due: 'Jun 15, 2026', status: 'overdue' },
    { id: 'INV-2026-005', student: 'Olivia Brown', amount: 3900, due: 'Jul 15, 2026', status: 'pending' },
];

export const payments = [
    { id: 'PAY-001', student: 'James Wilson', amount: 4500, method: 'Credit Card', date: 'Jun 10, 2026', status: 'completed' },
    { id: 'PAY-002', student: 'Michael Chen', amount: 6800, method: 'Bank Transfer', date: 'Jun 08, 2026', status: 'completed' },
    { id: 'PAY-003', student: 'Anna Rodriguez', amount: 4200, method: 'Credit Card', date: 'Jun 05, 2026', status: 'completed' },
    { id: 'PAY-004', student: 'Emma Thompson', amount: 4200, method: '-', date: '-', status: 'pending' },
];

export const revenueData = [
    { month: 'Jan', revenue: 2400000, expenses: 1800000 },
    { month: 'Feb', revenue: 2100000, expenses: 1750000 },
    { month: 'Mar', revenue: 2800000, expenses: 1900000 },
    { month: 'Apr', revenue: 3200000, expenses: 2100000 },
    { month: 'May', revenue: 2900000, expenses: 2000000 },
    { month: 'Jun', revenue: 3500000, expenses: 2200000 },
];

export const books = [
    { id: 'BK-001', title: 'Introduction to Algorithms', author: 'Cormen et al.', isbn: '978-0262033848', category: 'Computer Science', copies: 12, available: 8, status: 'available' },
    { id: 'BK-002', title: 'Principles of Economics', author: 'Mankiw', isbn: '978-1305585126', category: 'Business', copies: 8, available: 3, status: 'available' },
    { id: 'BK-003', title: "Gray's Anatomy", author: 'Standring', isbn: '978-0702053043', category: 'Medicine', copies: 5, available: 0, status: 'borrowed' },
    { id: 'BK-004', title: 'The Art of War', author: 'Sun Tzu', isbn: '978-1599869773', category: 'History', copies: 15, available: 12, status: 'available' },
];

export const borrowings = [
    { id: 'BR-001', book: 'Introduction to Algorithms', student: 'James Wilson', borrowed: 'May 15, 2026', due: 'Jun 15, 2026', status: 'active' },
    { id: 'BR-002', book: 'Principles of Economics', student: 'Emma Thompson', borrowed: 'May 20, 2026', due: 'Jun 20, 2026', status: 'active' },
    { id: 'BR-003', book: "Gray's Anatomy", student: 'Michael Chen', borrowed: 'Apr 10, 2026', due: 'May 10, 2026', status: 'overdue' },
    { id: 'BR-004', book: 'The Art of War', student: 'Anna Rodriguez', borrowed: 'Jun 01, 2026', due: 'Jul 01, 2026', status: 'active' },
];

export const systemUsers = [
    { id: 'USR-001', name: 'Dr. Sarah Mitchell', email: 's.mitchell@university.edu', role: 'Registrar Admin', department: 'Administration', lastActive: 'Just now', status: 'active' },
    { id: 'USR-002', name: 'John Davis', email: 'j.davis@university.edu', role: 'Finance Officer', department: 'Finance', lastActive: '2 hours ago', status: 'active' },
    { id: 'USR-003', name: 'Maria Garcia', email: 'm.garcia@university.edu', role: 'Department Head', department: 'Computer Science', lastActive: '1 day ago', status: 'active' },
    { id: 'USR-004', name: 'Tom Wilson', email: 't.wilson@university.edu', role: 'Librarian', department: 'Library', lastActive: '3 hours ago', status: 'active' },
];

export const roles = [
    { id: 'ROLE-001', name: 'Super Admin', users: 2, permissions: 48, description: 'Full system access' },
    { id: 'ROLE-002', name: 'Registrar Admin', users: 5, permissions: 36, description: 'Student and academic management' },
    { id: 'ROLE-003', name: 'Finance Officer', users: 8, permissions: 18, description: 'Financial operations' },
    { id: 'ROLE-004', name: 'Department Head', users: 24, permissions: 22, description: 'Department-level management' },
    { id: 'ROLE-005', name: 'Lecturer', users: 486, permissions: 12, description: 'Teaching and grading' },
];

export const activityLogs = [
    { time: 'Jun 12, 2026 09:15 AM', user: 'Dr. Sarah Mitchell', action: 'Updated student record', module: 'Students', ip: '192.168.1.45' },
    { time: 'Jun 12, 2026 08:42 AM', user: 'John Davis', action: 'Processed payment', module: 'Finance', ip: '192.168.1.52' },
    { time: 'Jun 11, 2026 04:30 PM', user: 'Maria Garcia', action: 'Approved course enrollment', module: 'Courses', ip: '192.168.1.38' },
    { time: 'Jun 11, 2026 02:00 AM', user: 'System', action: 'Automated backup completed', module: 'System', ip: 'System' },
];
