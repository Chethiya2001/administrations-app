import { cn } from '@/lib/utils';

const variants = {
    default: 'bg-slate-100 text-slate-700 ring-slate-200',
    primary: 'bg-campus-50 text-campus-700 ring-campus-200',
    brand: 'bg-campus-50 text-campus-700 ring-campus-200',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    warning: 'bg-amber-50 text-amber-700 ring-amber-200',
    danger: 'bg-red-50 text-red-700 ring-red-200',
    info: 'bg-sky-50 text-sky-700 ring-sky-200',
    purple: 'bg-violet-50 text-violet-700 ring-violet-200',
};

export type BadgeVariant = keyof typeof variants;

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    className?: string;
    dot?: boolean;
}

export function Badge({ children, variant = 'default', className, dot }: BadgeProps) {
    const resolved = variant === 'brand' ? 'primary' : variant;

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                variants[variant],
                className,
            )}
        >
            {dot && (
                <span
                    className={cn('h-1.5 w-1.5 rounded-full', {
                        'bg-slate-400': resolved === 'default',
                        'bg-campus-500': resolved === 'primary',
                        'bg-emerald-500': resolved === 'success',
                        'bg-amber-500': resolved === 'warning',
                        'bg-red-500': resolved === 'danger',
                        'bg-sky-500': resolved === 'info',
                        'bg-violet-500': resolved === 'purple',
                    })}
                />
            )}
            {children}
        </span>
    );
}

export function statusBadge(status: string): BadgeVariant {
    const normalized = status.toLowerCase();
    const map: Record<string, BadgeVariant> = {
        active: 'success',
        approved: 'success',
        completed: 'success',
        paid: 'success',
        published: 'success',
        present: 'success',
        sent: 'success',
        available: 'success',
        borrowed: 'info',
        pending: 'warning',
        scheduled: 'info',
        upcoming: 'info',
        draft: 'warning',
        'on leave': 'warning',
        inactive: 'default',
        suspended: 'danger',
        rejected: 'danger',
        overdue: 'danger',
        absent: 'danger',
    };
    return map[normalized] ?? 'default';
}

export function StatusBadge({ status }: { status: string }) {
    return (
        <Badge variant={statusBadge(status)} dot>
            {status}
        </Badge>
    );
}
