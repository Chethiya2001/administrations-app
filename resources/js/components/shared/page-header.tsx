import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
    title: string;
    description?: string;
    breadcrumbs?: string[];
    actions?: React.ReactNode;
}

export function PageHeader({ title, description, breadcrumbs, actions }: PageHeaderProps) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
                {breadcrumbs && breadcrumbs.length > 0 && (
                    <nav className="mb-2 flex items-center gap-1 text-xs text-slate-500">
                        {breadcrumbs.map((crumb, i) => (
                            <span key={i} className="flex items-center gap-1">
                                {i > 0 && <ChevronRight className="h-3 w-3" />}
                                <span className={i === breadcrumbs.length - 1 ? 'text-slate-700' : ''}>
                                    {crumb}
                                </span>
                            </span>
                        ))}
                    </nav>
                )}
                <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-1 max-w-2xl text-sm text-slate-500">{description}</p>
                )}
            </div>
            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
    );
}
