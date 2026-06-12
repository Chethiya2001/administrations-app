import { Download, FileText, Plus, Upload } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { DataTable } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { examResults, exams, students } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

export function ExaminationsModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['exams-schedules'];

    if (route === 'exams-results') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Examinations', meta.title]} actions={<Button variant="secondary" size="sm"><Download className="h-4 w-4" />Export Results</Button>} />
                <DataTable
                    columns={[
                        { key: 'student', header: 'Student' },
                        { key: 'course', header: 'Course' },
                        { key: 'score', header: 'Score', render: (r) => <span className="font-semibold">{r.score}%</span> },
                        { key: 'grade', header: 'Grade', render: (r) => <Badge variant="primary">{r.grade}</Badge> },
                        { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                    ]}
                    data={examResults}
                    searchPlaceholder="Search results..."
                />
            </div>
        );
    }

    if (route === 'exams-grades') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Examinations', meta.title]} />
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    {[{ label: 'Pending Submission', value: '12', color: 'text-amber-600' }, { label: 'Awaiting Approval', value: '8', color: 'text-sky-600' }, { label: 'Published', value: '156', color: 'text-emerald-600' }].map((s) => (
                        <Card key={s.label}><p className="text-sm text-slate-500">{s.label}</p><p className={`mt-1 text-2xl font-bold ${s.color}`}>{s.value}</p></Card>
                    ))}
                </div>
                <Card>
                    <CardHeader title="Grade Submission Portal" action={<Button size="sm"><Upload className="h-4 w-4" />Upload Grades</Button>} />
                    <DataTable columns={[{ key: 'student', header: 'Student' }, { key: 'course', header: 'Course' }, { key: 'score', header: 'Score' }, { key: 'grade', header: 'Grade' }, { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> }]} data={examResults} />
                </Card>
            </div>
        );
    }

    if (route === 'exams-transcripts') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Examinations', meta.title]} />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {students.slice(0, 6).map((student) => (
                        <Card key={student.id}>
                            <div className="flex items-start gap-3">
                                <Avatar name={student.name} />
                                <div className="flex-1">
                                    <p className="font-medium text-slate-900">{student.name}</p>
                                    <p className="text-sm text-slate-500">{student.id}</p>
                                    <Badge variant="primary" className="mt-2">GPA {student.gpa.toFixed(2)}</Badge>
                                </div>
                            </div>
                            <Button variant="secondary" className="mt-4 w-full"><FileText className="h-4 w-4" />Generate Transcript</Button>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Examinations', meta.title]} actions={<Button size="sm"><Plus className="h-4 w-4" />Schedule Exam</Button>} />
            <DataTable
                columns={[
                    { key: 'id', header: 'Exam ID' },
                    { key: 'course', header: 'Course' },
                    { key: 'type', header: 'Type', render: (r) => <Badge variant="info">{r.type}</Badge> },
                    { key: 'date', header: 'Date' },
                    { key: 'time', header: 'Time' },
                    { key: 'venue', header: 'Venue' },
                    { key: 'students', header: 'Students' },
                    { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                ]}
                data={exams}
                searchPlaceholder="Search exams..."
            />
        </div>
    );
}
