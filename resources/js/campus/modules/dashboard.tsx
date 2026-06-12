import { Award, BookOpen, ClipboardCheck, GraduationCap, TrendingUp, Users, Wallet } from 'lucide-react';
import { AttendanceBarChart, EnrollmentChart, PerformancePieChart } from '@/components/charts/charts';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader } from '@/components/ui/card';
import { StatCard } from '@/components/ui/stat-card';
import { PageHeader } from '@/components/shared/page-header';
import { attendanceOverview, enrollmentTrend, performanceData, recentActivities, stats, upcomingEvents } from '@/data/mock';

const activityIcons: Record<string, string> = {
    approval: 'bg-emerald-50 text-emerald-600',
    document: 'bg-sky-50 text-sky-600',
    request: 'bg-amber-50 text-amber-600',
    payment: 'bg-campus-50 text-campus-600',
    alert: 'bg-red-50 text-red-600',
};

export function Dashboard() {
    return (
        <div>
            <PageHeader title="Dashboard" description="Overview of campus operations, enrollment, and academic performance." breadcrumbs={['Home', 'Dashboard']} />
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard title="Total Students" value={stats.totalStudents} change={5.2} changeLabel="vs last year" icon={GraduationCap} />
                <StatCard title="Faculty Members" value={stats.totalLecturers} change={2.1} icon={Users} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
                <StatCard title="Attendance Rate" value={`${stats.attendanceRate}%`} change={1.8} icon={TrendingUp} iconColor="text-sky-600" iconBg="bg-sky-50" />
                <StatCard title="Pending Approvals" value={stats.pendingApprovals} icon={ClipboardCheck} iconColor="text-amber-600" iconBg="bg-amber-50" />
            </div>
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard title="Active Courses" value={stats.activeCourses} icon={BookOpen} iconColor="text-violet-600" iconBg="bg-violet-50" />
                <StatCard title="Monthly Revenue" value={`$${(stats.revenueThisMonth / 1000000).toFixed(2)}M`} change={8.4} icon={Wallet} />
                <StatCard title="Library Books" value={stats.libraryBooks} icon={BookOpen} iconColor="text-rose-600" iconBg="bg-rose-50" />
                <StatCard title="Graduation Rate" value={`${stats.graduationRate}%`} change={3.1} icon={Award} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
            </div>
            <div className="mb-6 grid gap-6 lg:grid-cols-2">
                <EnrollmentChart data={enrollmentTrend} />
                <AttendanceBarChart data={attendanceOverview} />
            </div>
            <div className="mb-6 grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2"><PerformancePieChart data={performanceData} /></div>
                <Card>
                    <CardHeader title="Upcoming Events" description="Campus calendar highlights" />
                    <div className="space-y-3">
                        {upcomingEvents.map((event) => (
                            <div key={event.id} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3 hover:bg-slate-50">
                                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-campus-50 text-campus-600">
                                    <span className="text-[10px] font-medium uppercase">{new Date(event.date).toLocaleString('en', { month: 'short' })}</span>
                                    <span className="text-sm font-bold leading-none">{new Date(event.date).getDate()}</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-slate-900">{event.title}</p>
                                    <p className="text-xs text-slate-500">{event.location}</p>
                                    <Badge variant="info" className="mt-1.5">{event.type}</Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
            <Card>
                <CardHeader title="Recent Activities" description="Latest actions across the campus system" />
                <div className="divide-y divide-slate-100">
                    {recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                            <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activityIcons[activity.type] ?? 'bg-slate-50 text-slate-600'}`}>
                                <span className="text-xs font-bold">{activity.user.charAt(0)}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm text-slate-700"><span className="font-medium text-slate-900">{activity.user}</span> {activity.action} <span className="font-medium text-campus-600">{activity.target}</span></p>
                                <p className="mt-0.5 text-xs text-slate-400">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
