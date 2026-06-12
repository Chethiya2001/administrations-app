import { CreditCard, Download, Plus, Receipt } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { StatCard } from '@/components/ui/stat-card';
import { RevenueChart } from '@/components/charts/charts';
import { DataTable } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { invoices, payments, revenueData, stats } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

export function FinanceModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['finance-payments'];

    if (route === 'finance-invoices') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Finance', meta.title]} actions={<Button size="sm"><Plus className="h-4 w-4" />Create Invoice</Button>} />
                <DataTable
                    columns={[
                        { key: 'id', header: 'Invoice ID' },
                        { key: 'student', header: 'Student' },
                        { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold">${r.amount.toLocaleString()}</span> },
                        { key: 'due', header: 'Due Date' },
                        { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                    ]}
                    data={invoices}
                    searchPlaceholder="Search invoices..."
                />
            </div>
        );
    }

    if (route === 'finance-reports') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Finance', meta.title]} actions={<Button variant="secondary" size="sm"><Download className="h-4 w-4" />Download Report</Button>} />
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <StatCard title="Total Revenue (YTD)" value="$14.2M" change={12.5} icon={CreditCard} />
                    <StatCard title="Outstanding Balance" value="$1.8M" icon={Receipt} iconColor="text-amber-600" iconBg="bg-amber-50" />
                    <StatCard title="Collection Rate" value="94.2%" change={2.3} icon={CreditCard} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
                </div>
                <RevenueChart data={revenueData} />
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Finance', meta.title]} actions={<Button size="sm"><Plus className="h-4 w-4" />Record Payment</Button>} />
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <StatCard title="This Month" value={`$${(stats.revenueThisMonth / 1000000).toFixed(2)}M`} change={8.4} icon={CreditCard} />
                <StatCard title="Pending Payments" value="23" icon={Receipt} iconColor="text-amber-600" iconBg="bg-amber-50" />
                <StatCard title="Overdue" value="7" icon={CreditCard} iconColor="text-red-600" iconBg="bg-red-50" />
            </div>
            <DataTable
                columns={[
                    { key: 'id', header: 'Payment ID' },
                    { key: 'student', header: 'Student' },
                    { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold">${r.amount.toLocaleString()}</span> },
                    { key: 'method', header: 'Method' },
                    { key: 'date', header: 'Date' },
                    { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                ]}
                data={payments}
                searchPlaceholder="Search payments..."
            />
        </div>
    );
}
