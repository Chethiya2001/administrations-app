import { Calendar, Download, Plus } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { DataTable, type Column } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { courses, departments, semesters, subjects, timetable } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

export function CoursesModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['courses-list'];
    const actions = (<><Button variant="secondary" size="sm"><Download className="h-4 w-4" />Export</Button><Button size="sm"><Plus className="h-4 w-4" />Add Course</Button></>);

    const courseColumns: Column<(typeof courses)[0]>[] = [
        { key: 'id', header: 'Code' }, { key: 'name', header: 'Course Name' }, { key: 'department', header: 'Department' }, { key: 'credits', header: 'Credits' }, { key: 'semester', header: 'Semester' },
        { key: 'enrolled', header: 'Enrollment', render: (row) => (<div className="flex items-center gap-2"><div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-campus-500" style={{ width: `${(row.enrolled / row.capacity) * 100}%` }} /></div><span className="text-xs text-slate-500">{row.enrolled}/{row.capacity}</span></div>) },
        { key: 'lecturer', header: 'Lecturer' },
    ];

    if (route === 'courses-subjects') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Courses', meta.title]} actions={actions} /><DataTable columns={[{ key: 'code', header: 'Code' }, { key: 'name', header: 'Subject' }, { key: 'credits', header: 'Credits' }, { key: 'department', header: 'Department' }, { key: 'prerequisites', header: 'Prerequisites' }]} data={subjects} searchPlaceholder="Search subjects..." /></div>);
    }

    if (route === 'courses-semesters') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Courses', meta.title]} actions={<Button size="sm"><Plus className="h-4 w-4" />New Semester</Button>} /><div className="grid gap-4 md:grid-cols-3">{semesters.map((sem) => (<Card key={sem.id}><div className="flex items-start justify-between"><div><h3 className="font-semibold">{sem.name}</h3><p className="mt-1 text-xs text-slate-500">{sem.start} — {sem.end}</p></div><Badge variant={statusBadge(sem.status)} dot>{sem.status}</Badge></div><p className="mt-4 text-2xl font-bold">{sem.students.toLocaleString()}</p><p className="text-xs text-slate-500">Enrolled students</p></Card>))}</div></div>);
    }

    if (route === 'courses-timetable') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Courses', meta.title]} actions={<Button variant="secondary" size="sm"><Calendar className="h-4 w-4" />Calendar View</Button>} /><Card padding={false}><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-slate-100 bg-slate-50">{['Day', 'Time', 'Course', 'Room', 'Lecturer'].map((h) => (<th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">{h}</th>))}</tr></thead><tbody className="divide-y divide-slate-100">{timetable.map((slot, i) => (<tr key={i} className="hover:bg-slate-50"><td className="px-4 py-3 font-medium">{slot.day}</td><td className="px-4 py-3">{slot.time}</td><td className="px-4 py-3"><Badge variant="primary">{slot.course}</Badge></td><td className="px-4 py-3">{slot.room}</td><td className="px-4 py-3">{slot.lecturer}</td></tr>))}</tbody></table></div></Card></div>);
    }

    return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Courses', meta.title]} actions={actions} /><DataTable columns={courseColumns} data={courses} searchPlaceholder="Search courses..." filters={[{ label: 'Department', options: departments.map((d) => ({ value: d, label: d })) }]} /></div>);
}
