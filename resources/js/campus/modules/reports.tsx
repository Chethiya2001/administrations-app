import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { AttendanceBarChart, DepartmentBarChart, PerformancePieChart, RevenueChart } from '@/components/charts/charts';
import { PageHeader } from '@/components/shared/page-header';
import { attendanceOverview, departments, performanceData, revenueData, stats } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

const deptChartData = departments.map((d, i) => ({
    name: d.split(' ')[0] ?? d,
    students: Math.floor(stats.totalStudents / 6) + i * 200,
    lecturers: Math.floor(stats.totalLecturers / 6) + i * 10,
}));

export function ReportsModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['reports-performance'];
    const exportBtn = <Button variant="secondary" size="sm"><Download className="h-4 w-4" />Export Report</Button>;

    if (route === 'reports-attendance') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Reports', meta.title]} actions={exportBtn} />
                <AttendanceBarChart data={attendanceOverview} />
            </div>
        );
    }

    if (route === 'reports-departments') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Reports', meta.title]} actions={exportBtn} />
                <DepartmentBarChart data={deptChartData} />
            </div>
        );
    }

    if (route === 'reports-financial') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Reports', meta.title]} actions={exportBtn} />
                <RevenueChart data={revenueData} />
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Reports', meta.title]} actions={exportBtn} />
            <PerformancePieChart data={performanceData} />
            <Card className="mt-6">
                <CardHeader title="Key Metrics" />
                <div className="grid gap-4 sm:grid-cols-3">
                    {[{ label: 'Average GPA', value: '3.52' }, { label: 'Pass Rate', value: '92.4%' }, { label: 'Honors Students', value: '1,842' }].map((m) => (
                        <div key={m.label} className="rounded-lg border border-slate-100 p-4"><p className="text-sm text-slate-500">{m.label}</p><p className="mt-1 text-xl font-bold text-slate-900">{m.value}</p></div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
