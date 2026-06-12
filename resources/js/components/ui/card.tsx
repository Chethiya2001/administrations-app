import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    padding?: boolean;
}

export function Card({ children, className, padding = true }: CardProps) {
    return (
        <div
            className={cn(
                'rounded-xl border border-slate-200/80 bg-white shadow-sm',
                padding && 'p-5',
                className,
            )}
        >
            {children}
        </div>
    );
}

export function CardHeader({
    title,
    description,
    action,
    className,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('mb-4 flex items-start justify-between gap-4', className)}>
            <div>
                <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                {description && (
                    <p className="mt-0.5 text-xs text-slate-500">{description}</p>
                )}
            </div>
            {action}
        </div>
    );
}
