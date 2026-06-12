import type { LucideIcon } from 'lucide-react';
import {
    BarChart3,
    BookOpen,
    ClipboardCheck,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    Library,
    Settings,
    Users,
    Wallet,
} from 'lucide-react';

export interface NavItem {
    id: string;
    label: string;
    icon: LucideIcon;
    href?: string;
    children?: { id: string; label: string }[];
}

export const navigation: NavItem[] = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
        href: '/dashboard',
    },
    {
        id: 'students',
        label: 'Student Management',
        icon: GraduationCap,
        href: '/students',
        children: [
            { id: 'students-directory', label: 'Student Directory' },
            { id: 'students-profiles', label: 'Student Profiles' },
            { id: 'students-enrollment', label: 'Enrollment Management' },
            { id: 'students-history', label: 'Academic History' },
            { id: 'students-attendance', label: 'Attendance Records' },
        ],
    },
    {
        id: 'lecturers',
        label: 'Lecturer Management',
        icon: Users,
        href: '/lecturers',
        children: [
            { id: 'lecturers-profiles', label: 'Lecturer Profiles' },
            { id: 'lecturers-departments', label: 'Department Assignments' },
            { id: 'lecturers-schedules', label: 'Teaching Schedules' },
            { id: 'lecturers-performance', label: 'Performance Overview' },
        ],
    },
    {
        id: 'courses',
        label: 'Course Management',
        icon: BookOpen,
        href: '/courses',
        children: [
            { id: 'courses-list', label: 'Courses' },
            { id: 'courses-subjects', label: 'Subjects' },
            { id: 'courses-semesters', label: 'Semester Management' },
            { id: 'courses-timetable', label: 'Timetable Scheduling' },
        ],
    },
    {
        id: 'examinations',
        label: 'Examination Management',
        icon: ClipboardList,
        href: '/examinations',
        children: [
            { id: 'exams-schedules', label: 'Exam Schedules' },
            { id: 'exams-results', label: 'Results Management' },
            { id: 'exams-grades', label: 'Grade Submission' },
            { id: 'exams-transcripts', label: 'Transcript Generation' },
        ],
    },
    {
        id: 'workflows',
        label: 'Administrative Workflows',
        icon: ClipboardCheck,
        href: '/workflows',
        children: [
            { id: 'workflows-leave', label: 'Leave Requests' },
            { id: 'workflows-registration', label: 'Registration Approvals' },
            { id: 'workflows-documents', label: 'Document Verification' },
            { id: 'workflows-enrollment', label: 'Course Enrollment Approvals' },
            { id: 'workflows-scholarship', label: 'Scholarship Applications' },
        ],
    },
    {
        id: 'finance',
        label: 'Finance Module',
        icon: Wallet,
        href: '/finance',
        children: [
            { id: 'finance-payments', label: 'Tuition Payments' },
            { id: 'finance-invoices', label: 'Student Invoices' },
            { id: 'finance-reports', label: 'Financial Reports' },
        ],
    },
    {
        id: 'library',
        label: 'Library Management',
        icon: Library,
        href: '/library',
        children: [
            { id: 'library-inventory', label: 'Book Inventory' },
            { id: 'library-borrowing', label: 'Borrowing Records' },
            { id: 'library-due', label: 'Due Date Tracking' },
        ],
    },
    {
        id: 'reports',
        label: 'Reports & Analytics',
        icon: BarChart3,
        href: '/reports',
        children: [
            { id: 'reports-performance', label: 'Student Performance' },
            { id: 'reports-attendance', label: 'Attendance Reports' },
            { id: 'reports-departments', label: 'Department Statistics' },
            { id: 'reports-financial', label: 'Financial Analytics' },
        ],
    },
    {
        id: 'system',
        label: 'System Administration',
        icon: Settings,
        href: '/system',
        children: [
            { id: 'system-users', label: 'User Management' },
            { id: 'system-roles', label: 'Roles & Permissions' },
            { id: 'system-logs', label: 'Activity Logs' },
            { id: 'system-notifications', label: 'Notifications' },
            { id: 'system-settings', label: 'System Settings' },
        ],
    },
];

export const pageMeta: Record<string, { title: string; description: string }> = {
    dashboard: {
        title: 'Dashboard',
        description: 'Overview of campus operations, enrollment, and academic performance.',
    },
    'students-directory': {
        title: 'Student Directory',
        description: 'Browse and manage all enrolled students across departments.',
    },
    'students-profiles': {
        title: 'Student Profiles',
        description: 'Detailed student information, contact details, and academic standing.',
    },
    'students-enrollment': {
        title: 'Enrollment Management',
        description: 'Manage student enrollments, transfers, and program assignments.',
    },
    'students-history': {
        title: 'Academic History',
        description: 'View complete academic records and progression history.',
    },
    'students-attendance': {
        title: 'Attendance Records',
        description: 'Track and analyze student attendance across courses.',
    },
    'lecturers-profiles': {
        title: 'Lecturer Profiles',
        description: 'Manage faculty profiles, qualifications, and contact information.',
    },
    'lecturers-departments': {
        title: 'Department Assignments',
        description: 'Assign lecturers to departments and academic units.',
    },
    'lecturers-schedules': {
        title: 'Teaching Schedules',
        description: 'View and manage lecturer teaching timetables.',
    },
    'lecturers-performance': {
        title: 'Performance Overview',
        description: 'Faculty performance metrics, evaluations, and feedback.',
    },
    'courses-list': {
        title: 'Courses',
        description: 'Manage academic programs and course offerings.',
    },
    'courses-subjects': {
        title: 'Subjects',
        description: 'Configure subjects, credits, and prerequisites.',
    },
    'courses-semesters': {
        title: 'Semester Management',
        description: 'Academic calendar, semesters, and term configurations.',
    },
    'courses-timetable': {
        title: 'Timetable Scheduling',
        description: 'Schedule classes, rooms, and time slots.',
    },
    'exams-schedules': {
        title: 'Exam Schedules',
        description: 'Plan and publish examination timetables.',
    },
    'exams-results': {
        title: 'Results Management',
        description: 'Publish and manage examination results.',
    },
    'exams-grades': {
        title: 'Grade Submission',
        description: 'Review and approve lecturer grade submissions.',
    },
    'exams-transcripts': {
        title: 'Transcript Generation',
        description: 'Generate official academic transcripts for students.',
    },
    'workflows-leave': {
        title: 'Leave Requests',
        description: 'Review and approve student and staff leave applications.',
    },
    'workflows-registration': {
        title: 'Registration Approvals',
        description: 'Process new student registration applications.',
    },
    'workflows-documents': {
        title: 'Document Verification',
        description: 'Verify submitted academic and identity documents.',
    },
    'workflows-enrollment': {
        title: 'Course Enrollment Approvals',
        description: 'Approve student course enrollment requests.',
    },
    'workflows-scholarship': {
        title: 'Scholarship Applications',
        description: 'Review scholarship applications and award decisions.',
    },
    'finance-payments': {
        title: 'Tuition Payments',
        description: 'Track tuition fee payments and payment methods.',
    },
    'finance-invoices': {
        title: 'Student Invoices',
        description: 'Generate and manage student billing invoices.',
    },
    'finance-reports': {
        title: 'Financial Reports',
        description: 'Revenue analytics, outstanding balances, and financial summaries.',
    },
    'library-inventory': {
        title: 'Book Inventory',
        description: 'Manage library catalog and book stock levels.',
    },
    'library-borrowing': {
        title: 'Borrowing Records',
        description: 'Track book loans and return history.',
    },
    'library-due': {
        title: 'Due Date Tracking',
        description: 'Monitor overdue books and send reminders.',
    },
    'reports-performance': {
        title: 'Student Performance Reports',
        description: 'Academic performance analytics across programs.',
    },
    'reports-attendance': {
        title: 'Attendance Reports',
        description: 'Institution-wide attendance trends and compliance.',
    },
    'reports-departments': {
        title: 'Department Statistics',
        description: 'Department-level enrollment, staffing, and outcomes.',
    },
    'reports-financial': {
        title: 'Financial Analytics',
        description: 'Revenue, expenses, and financial forecasting.',
    },
    'system-users': {
        title: 'User Management',
        description: 'Manage system users and account access.',
    },
    'system-roles': {
        title: 'Roles & Permissions',
        description: 'Configure role-based access control policies.',
    },
    'system-logs': {
        title: 'Activity Logs',
        description: 'Audit trail of system activities and changes.',
    },
    'system-notifications': {
        title: 'Notifications',
        description: 'Configure and manage system notifications.',
    },
    'system-settings': {
        title: 'System Settings',
        description: 'General campus system configuration and preferences.',
    },
};
