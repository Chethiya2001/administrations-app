import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { Card, CardHeader } from './card';

const chartColors = ['#3366ff', '#10b981', '#8b5cf6', '#f59e0b', '#06b6d4', '#f43f5e'];

interface ChartCardProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    action?: React.ReactNode;
    height?: number;
}

export function ChartCard({ title, description, children, action, height = 280 }: ChartCardProps) {
    return (
        <Card>
            <CardHeader title={title} description={description} action={action} />
            <div style={{ height }}>{children}</div>
        </Card>
    );
}

interface EnrollmentChartProps {
    data: { month: string; students: number; graduates: number }[];
}

export function EnrollmentTrendChart({ data }: EnrollmentChartProps) {
    return (
        <ChartCard title="Enrollment Trends" description="New enrollments vs graduations">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3366ff" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#3366ff" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorGrads" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip
                        contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="students" stroke="#3366ff" fill="url(#colorStudents)" strokeWidth={2} name="Enrollments" />
                    <Area type="monotone" dataKey="graduates" stroke="#10b981" fill="url(#colorGrads)" strokeWidth={2} name="Graduates" />
                </AreaChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}

interface AttendanceChartProps {
    data: { day: string; rate: number }[];
}

export function AttendanceChart({ data }: AttendanceChartProps) {
    return (
        <ChartCard title="Weekly Attendance" description="Average attendance rate by day">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[80, 100]} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                    <Bar dataKey="rate" fill="#3366ff" radius={[6, 6, 0, 0]} name="Attendance %" />
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}

interface PerformanceChartProps {
    data: { subject: string; score: number }[];
}

export function PerformanceChart({ data }: PerformanceChartProps) {
    return (
        <ChartCard title="Academic Performance" description="Average GPA by department">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[2.5, 4]} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                    <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: '#8b5cf6', r: 4 }} name="GPA" />
                </LineChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}

interface DepartmentPieProps {
    data: { name: string; value: number }[];
}

export function DepartmentDistributionChart({ data }: DepartmentPieProps) {
    return (
        <ChartCard title="Student Distribution" description="By department">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                        {data.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}

interface RevenueChartProps {
    data: { month: string; revenue: number; expenses: number }[];
}

export function RevenueChart({ data }: RevenueChartProps) {
    return (
        <ChartCard title="Financial Overview" description="Revenue vs expenses">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} formatter={(v) => [`$${(Number(v) / 1000).toFixed(0)}k`, '']} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Revenue" />
                    <Bar dataKey="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Expenses" />
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}
