# CampusAdmin

Enterprise-grade **Campus Administration Dashboard** for universities, colleges, and educational institutes. A modern admin UI for managing students, lecturers, courses, examinations, finances, library operations, and campus workflows — built as a premium SaaS-style interface with mock data, ready to connect to a Laravel backend.

![PHP](https://img.shields.io/badge/PHP-8.3+-777BB4?style=flat-square&logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## Overview

CampusAdmin centralizes academic and administrative operations into a single, data-driven dashboard. The current release is a **UI-first implementation**: all screens are fully interactive with realistic mock data, charts, tables, filters, approval workflows, and profile pages — designed to map directly onto the database schema below.

| Layer | Status |
|-------|--------|
| Dashboard UI & component kit | ✅ Complete |
| Login page | ✅ Complete (UI only) |
| Mock data layer | ✅ Complete |
| Database migrations & models | 🔲 Planned |
| API / authentication | 🔲 Planned |

---

## Features

### Dashboard
- Student, faculty, course, and attendance statistics
- Enrollment trend charts
- Department attendance overview
- Academic performance analytics
- Upcoming events calendar
- Recent activity feed

### Student Management
- Student directory with advanced filters
- Detailed student profiles
- Enrollment management
- Academic history timeline
- Attendance records with progress bars

### Lecturer Management
- Faculty profiles and qualifications
- Department assignments
- Weekly teaching schedules
- Performance overview

### Course Management
- Course catalog with enrollment capacity
- Subject configuration
- Semester management
- Timetable scheduling grid

### Examination Management
- Exam schedules
- Results management
- Grade submission queue with approvals
- Transcript generation form

### Administrative Workflows
- Leave requests
- Student registration approvals
- Document verification checklists
- Course enrollment approvals
- Scholarship applications

### Finance Module
- Tuition payment tracking
- Student invoices
- Revenue vs. expenses charts
- Department revenue breakdown

### Library Management
- Book inventory
- Borrowing records
- Due date & overdue tracking

### Reports & Analytics
- Student performance reports
- Attendance reports
- Department statistics
- Financial analytics

### System Administration
- User management
- Roles & permissions
- Activity logs
- Notification settings
- System configuration

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Backend | Laravel 13, Inertia.js 3 |
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Charts | Recharts |
| Icons | Lucide React |
| Build | Vite 8 |
| Font | Instrument Sans |

---

## Getting Started

### Prerequisites

- PHP **8.3+**
- Composer
- Node.js **20+** and npm
- A database (MySQL / PostgreSQL / SQLite) — required for Laravel, not yet used by the UI

### Installation

```bash
# Clone and enter the project
cd admin-app

# Install PHP dependencies
composer install

# Install Node dependencies
npm install

# Environment setup
cp .env.example .env
php artisan key:generate
```

### Development

Run both servers in separate terminals:

```bash
# Terminal 1 — Vite dev server
npm run dev

# Terminal 2 — Laravel
php artisan serve
```

Open **[http://localhost:8000](http://localhost:8000)** — you will be redirected to the login page.

### Demo Login

The login page is UI-only. Use any credentials or click a quick-demo account:

| Role | Email |
|------|-------|
| Super Admin | `admin@campus.edu` |
| Registrar | `registrar@campus.edu` |
| Finance Officer | `finance@campus.edu` |

Submitting the form navigates to the dashboard at `/campus`.

### Production Build

```bash
npm run build
php artisan serve
```

---

## Routes

| URL | Page |
|-----|------|
| `/` | Redirects to `/login` |
| `/login` | Sign-in page |
| `/campus` | Main dashboard (hash-based module navigation) |
| `/dashboard` | Redirects to `/campus` |

Module navigation inside `/campus` uses URL hashes (e.g. `/campus#students-directory`, `/campus#finance-invoices`).

---

## Project Structure

```
admin-app/
├── docs/
│   └── er-diagram.png          # Database ER diagram
├── resources/
│   ├── css/
│   │   └── app.css             # Tailwind theme & design tokens
│   └── js/
│       ├── campus/
│       │   ├── CampusApp.tsx   # Hash router & module resolver
│       │   └── modules/        # Feature module screens
│       ├── components/
│       │   ├── layout/         # AppLayout, Sidebar, Header
│       │   └── ui/             # Reusable UI kit components
│       ├── config/
│       │   └── navigation.ts   # Sidebar navigation config
│       ├── data/
│       │   └── mock.ts         # Mock data for all modules
│       └── pages/
│           ├── auth/
│           │   └── login.tsx   # Login page
│           └── campus/
│               └── index.tsx   # Dashboard entry point
└── routes/
    └── web.php                 # Inertia routes
```

### UI Component Kit

Reusable components in `resources/js/components/ui/`:

| Component | Purpose |
|-----------|---------|
| `Button` | Primary, secondary, ghost, danger variants |
| `Badge` / `StatusBadge` | Status indicators with color coding |
| `Card` | Content containers with headers |
| `DataTable` | Sortable tables with pagination |
| `FilterBar` | Search + dropdown filters |
| `StatCard` | KPI metric cards with trend indicators |
| `Tabs` | Tabbed section navigation |
| `ProfileHeader` | User/student profile hero |
| `ApprovalCard` | Workflow approval cards |
| `charts` | Recharts wrappers (enrollment, attendance, revenue) |
| `ActivityFeed` | Recent activity timeline |
| `EventCalendar` | Upcoming events list |

---

## Database Schema

The UI is designed around the following relational schema. Migrations and Eloquent models are planned as the next backend phase.

![Campus Administration ER Diagram](docs/er-diagram.png)

### Entity Relationship Overview

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : assigned
    ROLES ||--o{ ROLE_PERMISSIONS : has
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : granted

    DEPARTMENTS ||--o{ LECTURERS : employs
    DEPARTMENTS ||--o{ STUDENTS : enrolls
    DEPARTMENTS ||--o{ COURSES : offers

    USERS ||--o| LECTURERS : links
    USERS ||--o| STUDENTS : links

    COURSES ||--o{ COURSE_OFFERINGS : scheduled
    SEMESTERS ||--o{ COURSE_OFFERINGS : in
    LECTURERS ||--o{ COURSE_OFFERINGS : teaches

    STUDENTS ||--o{ ENROLLMENTS : has
    COURSE_OFFERINGS ||--o{ ENROLLMENTS : accepts

    STUDENTS ||--o{ ATTENDANCE : records
    COURSE_OFFERINGS ||--o{ ATTENDANCE : tracks

    COURSE_OFFERINGS ||--o{ EXAMS : hosts
    EXAMS ||--o{ RESULTS : produces
    STUDENTS ||--o{ RESULTS : receives

    STUDENTS ||--o{ LEAVE_REQUESTS : submits
    STUDENTS ||--o{ SCHOLARSHIP_APPLICATIONS : applies
    STUDENTS ||--o{ DOCUMENT_REQUESTS : requests
    STUDENTS ||--o{ INVOICES : billed
    INVOICES ||--o{ PAYMENTS : settled
    STUDENTS ||--o{ PAYMENTS : makes
```

### Tables

#### Access Control (RBAC)

| Table | Key Columns | Description |
|-------|-------------|-------------|
| `users` | `id`, `name`, `email`, `password` | System accounts |
| `roles` | `id`, `name` | Admin, Registrar, Lecturer, etc. |
| `permissions` | `id`, `name` | Granular access permissions |
| `user_roles` | `user_id`, `role_id` | User ↔ role pivot |
| `role_permissions` | `role_id`, `permission_id` | Role ↔ permission pivot |

#### Academic Structure

| Table | Key Columns | Description |
|-------|-------------|-------------|
| `departments` | `id`, `name`, `code` | Faculties / academic units |
| `semesters` | `id`, `year`, `semester`, `start_date`, `end_date` | Academic terms |
| `courses` | `id`, `code`, `name`, `credits`, `department_id` | Course catalog |
| `course_offerings` | `id`, `course_id`, `semester_id`, `lecturer_id` | Course instances per term |

#### People

| Table | Key Columns | Description |
|-------|-------------|-------------|
| `lecturers` | `id`, `employee_id`, `name`, `email`, `department_id`, `user_id` | Faculty members |
| `students` | `id`, `student_no`, `first_name`, `last_name`, `email`, `department_id`, `user_id` | Enrolled students |

#### Academic Operations

| Table | Key Columns | Description |
|-------|-------------|-------------|
| `enrollments` | `id`, `student_id`, `course_offering_id`, `enrollment_date`, `status` | Student course registrations |
| `attendance` | `id`, `student_id`, `course_offering_id`, `attendance_date`, `status` | Daily attendance records |
| `exams` | `id`, `course_offering_id`, `exam_date`, `total_marks` | Scheduled examinations |
| `results` | `id`, `exam_id`, `student_id`, `marks`, `grade` | Exam scores and grades |

#### Administrative & Financial

| Table | Key Columns | Description |
|-------|-------------|-------------|
| `leave_requests` | `id`, `student_id`, `reason`, `status`, `approved_by` | Leave applications |
| `scholarship_applications` | `id`, `student_id`, `status` | Scholarship requests |
| `document_requests` | `id`, `student_id`, `document_type`, `status` | Document verification |
| `invoices` | `id`, `student_id`, `amount`, `status` | Tuition billing |
| `payments` | `id`, `invoice_id`, `student_id`, `amount`, `paid_at`, `payment_method` | Payment records |

### UI ↔ Database Mapping

| UI Module | Primary Tables |
|-----------|----------------|
| Dashboard | Aggregates across all tables |
| Student Management | `students`, `enrollments`, `attendance`, `results` |
| Lecturer Management | `lecturers`, `course_offerings`, `departments` |
| Course Management | `courses`, `course_offerings`, `semesters` |
| Examination Management | `exams`, `results` |
| Workflows | `leave_requests`, `scholarship_applications`, `document_requests` |
| Finance | `invoices`, `payments` |
| System Admin | `users`, `roles`, `permissions` |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production frontend build |
| `npm run types:check` | TypeScript type checking |
| `npm run lint` | ESLint with auto-fix |
| `npm run format` | Prettier formatting |
| `php artisan serve` | Start Laravel dev server |

---

## Roadmap

- [ ] Database migrations from ER schema
- [ ] Eloquent models and relationships
- [ ] Laravel authentication (Breeze / Fortify)
- [ ] API controllers wired to UI modules
- [ ] Replace mock data with live Inertia props
- [ ] File uploads (documents, transcripts)
- [ ] Email notifications for workflows
- [ ] Export (PDF transcripts, CSV reports)

---

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
