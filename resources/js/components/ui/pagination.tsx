import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    perPage: number;
    onPageChange?: (page: number) => void;
}

export function Pagination({
    currentPage,
    totalPages,
    totalItems,
    perPage,
}: PaginationProps) {
    const start = (currentPage - 1) * perPage + 1;
    const end = Math.min(currentPage * perPage, totalItems);

    return (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-surface-200 px-4 py-3 sm:flex-row">
            <p className="text-sm text-surface-500">
                Showing <span className="font-medium text-surface-700">{start}</span> to{' '}
                <span className="font-medium text-surface-700">{end}</span> of{' '}
                <span className="font-medium text-surface-700">{totalItems}</span> results
            </p>
            <div className="flex items-center gap-1">
                <Button variant="secondary" size="icon" disabled={currentPage <= 1}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(
                    (page) => (
                        <Button
                            key={page}
                            variant={page === currentPage ? 'primary' : 'ghost'}
                            size="sm"
                            className="min-w-9"
                        >
                            {page}
                        </Button>
                    ),
                )}
                <Button variant="secondary" size="icon" disabled={currentPage >= totalPages}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
