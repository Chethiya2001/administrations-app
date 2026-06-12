import { Download, Plus } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { DataTable, type Column } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { departments, lecturers, timetable } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

type Lecturer = (typeof lecturers)[0];

const columns: Column<Lecturer>[] = [
    { key: 'name', header: 'Lecturer', render: (row) => (<div className="flex items-center gap-3"><Avatar name={row.name} size="sm" /><div><p className="font-medium">{row.name}</p><p className="text-xs text-slate-500">{row.id}</p></div></div>) },
    { key: 'department', header: 'Department' }, { key: 'title', header: 'Title' }, { key: 'courses', header: 'Courses' }, { key: 'students', header: 'Students' },
    { key: 'rating', header: 'Rating', render: (row) => <Badge variant="warning">★ {row.rating}</Badge> },
    { key: 'status', header: 'Status', render: (row) => <Badge variant={statusBadge(row.status)} dot>{row.status}</Badge> },
];

export function LecturersModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['lecturers-profiles'];
    const actions = (<><Button variant="secondary" size="sm"><Download className="h-4 w-4" />Export</Button><Button size="sm"><Plus className="h-4 w-4" />Add Lecturer</Button></>);

    if (route === 'lecturers-departments') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Lecturers', meta.title]} /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{departments.slice(0, 6).map((dept) => { const dl = lecturers.filter((l) => l.department === dept); return (<Card key={dept}><CardHeader title={dept} description={`${dl.length} lecturers`} /><div className="space-y-2">{dl.slice(0, 3).map((l) => (<div key={l.id} className="flex items-center gap-2"><Avatar name={l.name} size="sm" /><div><p className="text-sm font-medium">{l.name}</p><p className="text-xs text-slate-400">{l.title}</p></div></div>))}</div></Card>); })}</div></div>);
    }

    if (route === 'lecturers-schedules') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Lecturers', meta.title]} /><DataTable columns={[{ key: 'day', header: 'Day' }, { key: 'time', header: 'Time' }, { key: 'course', header: 'Course' }, { key: 'room', header: 'Room' }, { key: 'lecturer', header: 'Lecturer' }]} data={timetable} searchPlaceholder="Search schedules..." /></div>);
    }

    if (route === 'lecturers-performance') {
        return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Lecturers', meta.title]} /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{lecturers.map((l) => (<Card key={l.id}><div className="flex items-center gap-3"><Avatar name={l.name} /><div className="flex-1"><p className="font-medium">{l.name}</p><p className="text-sm text-slate-500">{l.department}</p></div><Badge variant="warning">★ {l.rating}</Badge></div></Card>))}</div></div>);
    }

    return (<div><PageHeader title={meta.title} description={meta.description} breadcrumbs={['Lecturers', meta.title]} actions={actions} /><DataTable columns={columns} data={lecturers} searchPlaceholder="Search lecturers..." filters={[{ label: 'Department', options: departments.map((d) => ({ value: d, label: d })) }]} /></div>);
}
