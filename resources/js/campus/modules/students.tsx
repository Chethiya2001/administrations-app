import { Download, Plus, UserPlus } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { DataTable, type Column } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { ProfileHeader } from '@/components/shared/profile-header';
import { departments, students } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

type Student = (typeof students)[0];

const studentColumns: Column<Student>[] = [
    { key: 'name', header: 'Student', render: (row) => (<div className="flex items-center gap-3"><Avatar name={row.name} size="sm" /><div><p className="font-medium text-slate-900">{row.name}</p><p className="text-xs text-slate-500">{row.id}</p></div></div>) },
    { key: 'email', header: 'Email' }, { key: 'department', header: 'Department' }, { key: 'program', header: 'Program' }, { key: 'year', header: 'Year' },
    { key: 'gpa', header: 'GPA', render: (row) => (row.gpa > 0 ? row.gpa.toFixed(2) : '—') },
    { key: 'status', header: 'Status', render: (row) => <Badge variant={statusBadge(row.status)} dot>{row.status}</Badge> },
];

const deptFilter = { label: 'Department', options: departments.map((d) => ({ value: d, label: d })) };

export function StudentsModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['students-directory'];
    const actions = (<><Button variant="secondary" size="sm"><Download className="h-4 w-4" />Export</Button><Button size="sm"><Plus className="h-4 w-4" />Add Student</Button></>);

    if (route === 'students-profiles') {
        const student = students[0];
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Students', meta.title]} />
                <ProfileHeader name={student.name} subtitle={`${student.program} · Year ${student.year}`} id={student.id} status={student.status} email={student.email} phone="+1 (555) 234-5678" location="Engineering Block, Room 204" stats={[{ label: 'GPA', value: student.gpa.toFixed(2) }, { label: 'Attendance', value: `${student.attendance}%` }, { label: 'Credits', value: '96 / 120' }, { label: 'Enrolled Since', value: 'Aug 2022' }]} actions={<Button variant="secondary"><UserPlus className="h-4 w-4" />Edit Profile</Button>} />
                <div className="grid gap-6 lg:grid-cols-2">
                    <Card><CardHeader title="Personal Information" /><dl className="space-y-3 text-sm">{[['Date of Birth', 'March 15, 2001'], ['Nationality', 'Nigerian'], ['Gender', 'Male']].map(([l, v]) => (<div key={l} className="flex justify-between gap-4"><dt className="text-slate-500">{l}</dt><dd className="font-medium text-slate-900">{v}</dd></div>))}</dl></Card>
                    <Card><CardHeader title="Current Enrollment" /><div className="space-y-3">{['CS401 - Advanced Algorithms', 'CS350 - Database Systems'].map((c) => (<div key={c} className="flex items-center justify-between rounded-lg border border-slate-100 p-3"><span className="text-sm font-medium">{c}</span><Badge variant="success">Enrolled</Badge></div>))}</div></Card>
                </div>
            </div>
        );
    }

    if (route === 'students-enrollment') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Students', meta.title]} actions={actions} /><DataTable columns={studentColumns} data={students} searchPlaceholder="Search enrollments..." filters={[deptFilter]} /></div>);
    }

    if (route === 'students-history') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Students', meta.title]} /><ProfileHeader name={students[0].name} subtitle="Academic progression record" id={students[0].id} status="active" email={students[0].email} /><Card><CardHeader title="Academic Timeline" /><p className="text-sm text-slate-600">Complete semester-by-semester academic records with GPA progression.</p></Card></div>);
    }

    if (route === 'students-attendance') {
        const cols: Column<Student>[] = [...studentColumns.slice(0, 4), { key: 'attendance', header: 'Attendance', render: (row) => (<div className="flex items-center gap-2"><div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${row.attendance >= 90 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${row.attendance}%` }} /></div><span className="text-sm font-medium">{row.attendance}%</span></div>) }, studentColumns[6]];
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Students', meta.title]} actions={actions} /><DataTable columns={cols} data={students} searchPlaceholder="Search attendance..." filters={[deptFilter]} /></div>);
    }

    return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Students', meta.title]} actions={actions} /><DataTable columns={studentColumns} data={students} searchPlaceholder="Search students..." filters={[deptFilter]} /></div>);
}
