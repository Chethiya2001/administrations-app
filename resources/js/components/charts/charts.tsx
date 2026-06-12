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
import { Card, CardHeader } from '@/components/ui/card';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const tooltipStyle = {
    backgroundColor: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    fontSize: '12px',
};

interface ChartCardProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    action?: React.ReactNode;
    height?: number;
}

function ChartCard({ title, description, children, action, height = 280 }: ChartCardProps) {
    return (
        <Card>
            <CardHeader title={title} description={description} action={action} />
            <ResponsiveContainer width="100%" height={height}>
                {children as React.ReactElement}
            </ResponsiveContainer>
        </Card>
    );
}

export function EnrollmentChart({
    data,
}: {
    data: { month: string; undergraduate: number; postgraduate: number; diploma: number }[];
}) {
    return (
        <ChartCard title="Enrollment Trends" description="Monthly enrollment by program type">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="ug" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="undergraduate" stackId="1" stroke="#4f46e5" fill="url(#ug)" name="Undergraduate" />
                <Area type="monotone" dataKey="postgraduate" stackId="1" stroke="#10b981" fill="#10b98120" name="Postgraduate" />
                <Area type="monotone" dataKey="diploma" stackId="1" stroke="#f59e0b" fill="#f59e0b20" name="Diploma" />
            </AreaChart>
        </ChartCard>
    );
}

export function AttendanceBarChart({
    data,
}: {
    data: { department: string; rate: number }[];
}) {
    return (
        <ChartCard title="Attendance by Department" description="Current semester attendance rates">
            <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" domain={[80, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="department" tick={{ fontSize: 11, fill: '#64748b' }} width={110} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Attendance']} />
                <Bar dataKey="rate" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
        </ChartCard>
    );
}

export function PerformancePieChart({
    data,
}: {
    data: { grade: string; count: number }[];
}) {
    return (
        <ChartCard title="Grade Distribution" description="Current semester academic performance">
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="count"
                    nameKey="grade"
                >
                    {data.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
        </ChartCard>
    );
}

export function RevenueChart({
    data,
}: {
    data: { month: string; revenue: number; expenses: number }[];
}) {
    return (
        <ChartCard title="Revenue vs Expenses" description="Monthly financial overview">
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, '']} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2} dot={{ r: 3 }} name="Revenue" />
                <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} name="Expenses" />
            </LineChart>
        </ChartCard>
    );
}

export function DepartmentBarChart({
    data,
}: {
    data: { name: string; students: number; lecturers: number }[];
}) {
    return (
        <ChartCard title="Department Overview" description="Students and faculty by department">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="students" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Students" />
                <Bar dataKey="lecturers" fill="#10b981" radius={[4, 4, 0, 0]} name="Lecturers" />
            </BarChart>
        </ChartCard>
    );
}
