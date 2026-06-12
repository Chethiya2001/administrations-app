import { MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './button';
import { Pagination } from './pagination';

export interface Column<T> {
    key: string;
    header: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    keyField?: keyof T;
    showPagination?: boolean;
    currentPage?: number;
    totalPages?: number;
    totalItems?: number;
    perPage?: number;
    onRowClick?: (row: T) => void;
    actions?: boolean;
    className?: string;
}

export function DataTable<T extends object>({
    columns,
    data,
    keyField = 'id' as keyof T,
    showPagination = true,
    currentPage = 1,
    totalPages = 1,
    totalItems,
    perPage = 10,
    onRowClick,
    actions = true,
    className,
}: DataTableProps<T>) {
    return (
        <div className={cn('overflow-hidden rounded-xl border border-surface-200 bg-white', className)}>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                        <tr className="border-b border-surface-200 bg-surface-50/80">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={cn(
                                        'px-4 py-3 text-xs font-semibold tracking-wide text-surface-500 uppercase',
                                        col.className,
                                    )}
                                >
                                    {col.header}
                                </th>
                            ))}
                            {actions && <th className="w-12 px-4 py-3" />}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-100">
                        {data.map((row) => (
                            <tr
                                key={String(row[keyField])}
                                onClick={() => onRowClick?.(row)}
                                className={cn(
                                    'transition-colors hover:bg-surface-50/50',
                                    onRowClick && 'cursor-pointer',
                                )}
                            >
                                {columns.map((col) => (
                                    <td
                                        key={col.key}
                                        className={cn('px-4 py-3.5 text-surface-700', col.className)}
                                    >
                                        {col.render
                                            ? col.render(row)
                                            : String((row as Record<string, unknown>)[col.key] ?? '')}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="px-4 py-3.5">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showPagination && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={totalItems ?? data.length}
                    perPage={perPage}
                />
            )}
        </div>
    );
}
