import { Bell, Plus, Shield, UserPlus } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Input, Select } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { DataTable } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { activityLogs, roles, systemUsers } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

export function SystemModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['system-users'];

    if (route === 'system-roles') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['System', meta.title]} actions={<Button size="sm"><Plus className="h-4 w-4" />Create Role</Button>} />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {roles.map((role) => (
                        <Card key={role.id}>
                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-campus-50 p-2.5"><Shield className="h-5 w-5 text-campus-600" /></div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-900">{role.name}</h3>
                                    <p className="mt-0.5 text-xs text-slate-500">{role.description}</p>
                                    <div className="mt-3 flex gap-4 text-xs text-slate-500"><span>{role.users} users</span><span>{role.permissions} permissions</span></div>
                                </div>
                            </div>
                            <Button variant="secondary" size="sm" className="mt-4 w-full">Manage Permissions</Button>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (route === 'system-logs') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['System', meta.title]} />
                <DataTable
                    columns={[
                        { key: 'time', header: 'Timestamp' },
                        { key: 'user', header: 'User' },
                        { key: 'action', header: 'Action' },
                        { key: 'module', header: 'Module', render: (r) => <Badge variant="primary">{r.module}</Badge> },
                        { key: 'ip', header: 'IP Address' },
                    ]}
                    data={activityLogs}
                    searchPlaceholder="Search activity logs..."
                />
            </div>
        );
    }

    if (route === 'system-notifications') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['System', meta.title]} actions={<Button size="sm"><Bell className="h-4 w-4" />Send Notification</Button>} />
                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader title="Compose Notification" />
                        <div className="space-y-4">
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Title</label><Input placeholder="Notification title" /></div>
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Recipients</label><Select options={[{ value: 'all', label: 'All Students' }, { value: 'staff', label: 'All Staff' }]} /></div>
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Message</label><textarea className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" rows={4} placeholder="Write your message..." /></div>
                            <Button className="w-full">Send Notification</Button>
                        </div>
                    </Card>
                    <Card>
                        <CardHeader title="Recent Notifications" />
                        <div className="space-y-3">
                            {['Enrollment deadline reminder', 'Tuition payment due', 'Exam schedule published'].map((title) => (
                                <div key={title} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                                    <span className="text-sm font-medium text-slate-900">{title}</span>
                                    <Badge variant="success">Sent</Badge>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    if (route === 'system-settings') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['System', meta.title]} />
                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader title="General Settings" />
                        <div className="space-y-4">
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Institution Name</label><Input defaultValue="State University" /></div>
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Academic Year</label><Select options={[{ value: '2025-2026', label: '2025-2026' }, { value: '2026-2027', label: '2026-2027' }]} /></div>
                            <Button>Save Settings</Button>
                        </div>
                    </Card>
                    <Card>
                        <CardHeader title="Email Configuration" />
                        <div className="space-y-4">
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">SMTP Server</label><Input defaultValue="smtp.university.edu" /></div>
                            <div><label className="mb-1.5 block text-sm font-medium text-slate-700">From Email</label><Input defaultValue="noreply@university.edu" /></div>
                            <Button>Save Settings</Button>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={meta.title} description={meta.description} breadcrumbs={['System', meta.title]} actions={<Button size="sm"><UserPlus className="h-4 w-4" />Add User</Button>} />
            <DataTable
                columns={[
                    {
                        key: 'name',
                        header: 'User',
                        render: (r) => (
                            <div className="flex items-center gap-3">
                                <Avatar name={r.name} size="sm" />
                                <div><p className="font-medium text-slate-900">{r.name}</p><p className="text-xs text-slate-500">{r.email}</p></div>
                            </div>
                        ),
                    },
                    { key: 'role', header: 'Role' },
                    { key: 'department', header: 'Department' },
                    { key: 'lastActive', header: 'Last Active' },
                    { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                ]}
                data={systemUsers}
                searchPlaceholder="Search users..."
            />
        </div>
    );
}
