import { cn } from '@/lib/utils';

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: React.ReactNode;
    breadcrumbs?: { label: string; href?: string }[];
    className?: string;
}

export function PageHeader({
    title,
    description,
    actions,
    breadcrumbs,
    className,
}: PageHeaderProps) {
    return (
        <div className={cn('mb-6', className)}>
            {breadcrumbs && breadcrumbs.length > 0 && (
                <nav className="mb-2 flex items-center gap-1.5 text-sm text-surface-500">
                    {breadcrumbs.map((crumb, i) => (
                        <span key={crumb.label} className="flex items-center gap-1.5">
                            {i > 0 && <span className="text-surface-300">/</span>}
                            {crumb.href ? (
                                <a href={crumb.href} className="hover:text-brand-600">
                                    {crumb.label}
                                </a>
                            ) : (
                                <span className="text-surface-700">{crumb.label}</span>
                            )}
                        </span>
                    ))}
                </nav>
            )}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-surface-900">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-1 text-sm text-surface-500">{description}</p>
                    )}
                </div>
                {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
            </div>
        </div>
    );
}
