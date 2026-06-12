import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/input';

export interface Column<T> {
    key: string;
    header: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    searchPlaceholder?: string;
    filters?: { label: string; options: { value: string; label: string }[] }[];
    actions?: React.ReactNode;
    onRowClick?: (row: T) => void;
    className?: string;
}

export function DataTable<T extends Record<string, unknown>>({
    columns,
    data,
    searchPlaceholder = 'Search...',
    filters,
    actions,
    onRowClick,
    className,
}: DataTableProps<T>) {
    return (
        <Card padding={false} className={cn('overflow-hidden', className)}>
            <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        placeholder={searchPlaceholder}
                        className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm shadow-sm placeholder:text-slate-400 focus:border-campus-500 focus:outline-none focus:ring-2 focus:ring-campus-500/20"
                    />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {filters?.map((filter) => (
                        <Select
                            key={filter.label}
                            options={[{ value: '', label: `All ${filter.label}` }, ...filter.options]}
                            className="w-40"
                        />
                    ))}
                    {actions}
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/80">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={cn(
                                        'px-4 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase',
                                        col.className,
                                    )}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.map((row, i) => (
                            <tr
                                key={i}
                                onClick={() => onRowClick?.(row)}
                                className={cn(
                                    'transition-colors hover:bg-slate-50/50',
                                    onRowClick && 'cursor-pointer',
                                )}
                            >
                                {columns.map((col) => (
                                    <td
                                        key={col.key}
                                        className={cn('px-4 py-3.5 text-slate-700', col.className)}
                                    >
                                        {col.render
                                            ? col.render(row)
                                            : String(row[col.key] ?? '')}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
                <p className="text-xs text-slate-500">
                    Showing <span className="font-medium">1</span> to{' '}
                    <span className="font-medium">{data.length}</span> of{' '}
                    <span className="font-medium">{data.length}</span> results
                </p>
                <div className="flex items-center gap-1">
                    <Button variant="secondary" size="icon" disabled>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="sm" className="min-w-8">
                        1
                    </Button>
                    <Button variant="secondary" size="icon" disabled>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </Card>
    );
}
