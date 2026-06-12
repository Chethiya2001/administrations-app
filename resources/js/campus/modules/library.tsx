import { AlertTriangle, BookMarked, Plus } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { StatCard } from '@/components/ui/stat-card';
import { DataTable } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { books, borrowings, stats } from '@/data/mock';
import { pageMeta } from '@/config/navigation';

export function LibraryModule({ route }: { route: string }) {
    const meta = pageMeta[route] ?? pageMeta['library-inventory'];

    if (route === 'library-borrowing') {
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Library', meta.title]} />
                <DataTable
                    columns={[
                        { key: 'id', header: 'Record ID' },
                        { key: 'book', header: 'Book' },
                        { key: 'student', header: 'Student' },
                        { key: 'borrowed', header: 'Borrowed' },
                        { key: 'due', header: 'Due Date' },
                        { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                    ]}
                    data={borrowings}
                    searchPlaceholder="Search borrowing records..."
                />
            </div>
        );
    }

    if (route === 'library-due') {
        const overdue = borrowings.filter((b) => b.status === 'overdue');
        return (
            <div>
                <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Library', meta.title]} actions={<Button size="sm">Send Reminders</Button>} />
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <Card className="border-red-200 bg-red-50">
                        <div className="flex items-center gap-3">
                            <AlertTriangle className="h-8 w-8 text-red-500" />
                            <div><p className="text-sm text-red-700">Overdue Books</p><p className="text-2xl font-bold text-red-900">{overdue.length}</p></div>
                        </div>
                    </Card>
                    <Card><p className="text-sm text-slate-500">Due This Week</p><p className="text-2xl font-bold text-amber-600">5</p></Card>
                    <Card><p className="text-sm text-slate-500">Total Fines</p><p className="text-2xl font-bold text-slate-900">$127.50</p></Card>
                </div>
                <div className="space-y-3">
                    {overdue.map((item) => (
                        <Card key={item.id} className="border-l-4 border-l-red-500">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div><p className="font-semibold text-slate-900">{item.book}</p><p className="text-sm text-slate-500">{item.student} · Due: {item.due}</p></div>
                                <Badge variant="danger">Overdue</Badge>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={meta.title} description={meta.description} breadcrumbs={['Library', meta.title]} actions={<Button size="sm"><Plus className="h-4 w-4" />Add Book</Button>} />
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Books" value={stats.libraryBooks} icon={BookMarked} />
                <StatCard title="Currently Borrowed" value="1,842" icon={BookMarked} iconColor="text-sky-600" iconBg="bg-sky-50" />
                <StatCard title="Overdue Items" value="47" icon={AlertTriangle} iconColor="text-red-600" iconBg="bg-red-50" />
                <StatCard title="Available Today" value="22,691" icon={BookMarked} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
            </div>
            <DataTable
                columns={[
                    { key: 'id', header: 'ID' },
                    { key: 'title', header: 'Title' },
                    { key: 'author', header: 'Author' },
                    { key: 'isbn', header: 'ISBN' },
                    { key: 'category', header: 'Category', render: (r) => <Badge variant="primary">{r.category}</Badge> },
                    { key: 'available', header: 'Available', render: (r) => <span>{r.available}/{r.copies}</span> },
                    { key: 'status', header: 'Status', render: (r) => <Badge variant={statusBadge(r.status)} dot>{r.status}</Badge> },
                ]}
                data={books}
                searchPlaceholder="Search books..."
            />
        </div>
    );
}
