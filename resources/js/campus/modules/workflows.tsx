import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { ApprovalCard } from '@/components/shared/approval-card';
import { PageHeader } from '@/components/shared/page-header';
import { approvals } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

const workflowFilters: Record<string, string> = {
    'workflows-leave': 'Leave',
    'workflows-registration': 'Registration',
    'workflows-documents': 'Document',
    'workflows-enrollment': 'Enrollment',
    'workflows-scholarship': 'Scholarship',
};

export function WorkflowsModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['workflows-leave'];
    const filterType = workflowFilters[route];
    const filtered = filterType ? approvals.filter((a) => a.type.includes(filterType)) : approvals;
    const displayApprovals = filtered.length > 0 ? filtered : approvals.slice(0, 3);

    return (
        <div>
            <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Workflows', meta.title]} actions={<Button variant="secondary" size="sm"><Filter className="h-4 w-4" />Filters</Button>} />
            <div className="mb-6 grid gap-4 sm:grid-cols-4">
                {[
                    { label: 'Pending', value: approvals.filter((a) => a.status === 'pending').length, color: 'border-amber-200 bg-amber-50' },
                    { label: 'Approved', value: approvals.filter((a) => a.status === 'approved').length, color: 'border-emerald-200 bg-emerald-50' },
                    { label: 'Rejected', value: 0, color: 'border-red-200 bg-red-50' },
                    { label: 'Total This Week', value: approvals.length, color: 'border-slate-200 bg-slate-50' },
                ].map((s) => (
                    <Card key={s.label} className={s.color}><p className="text-sm text-slate-600">{s.label}</p><p className="mt-1 text-2xl font-bold text-slate-900">{s.value}</p></Card>
                ))}
            </div>
            <Tabs tabs={[{ id: 'all', label: 'All Requests' }, { id: 'pending', label: 'Pending', count: 3 }, { id: 'approved', label: 'Approved' }]} active="pending" onChange={() => {}} className="mb-6" />
            <div className="space-y-4">
                {displayApprovals.map((approval) => (
                    <ApprovalCard key={approval.id} id={approval.id} type={approval.type} requester={approval.requester} date={approval.date} status={approval.status} priority={approval.priority} description={approval.description} />
                ))}
            </div>
        </div>
    );
}
