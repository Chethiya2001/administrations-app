import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
}

export function SearchInput({ className, ...props }: SearchInputProps) {
    return (
        <div className={cn('relative', className)}>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input
                type="search"
                className="h-9 w-full rounded-lg border border-surface-200 bg-white pr-3 pl-9 text-sm text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
                {...props}
            />
        </div>
    );
}
