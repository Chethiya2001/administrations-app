import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options: { value: string; label: string }[];
    className?: string;
}

export function Select({ options, className, ...props }: SelectProps) {
    return (
        <div className="relative">
            <select
                className={cn(
                    'h-9 w-full appearance-none rounded-lg border border-surface-200 bg-white pr-8 pl-3 text-sm text-surface-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none',
                    className,
                )}
                {...props}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-surface-400" />
        </div>
    );
}
