import { cn } from '@/lib/utils';

interface Tab {
    id: string;
    label: string;
    count?: number;
}

interface TabsProps {
    tabs: Tab[];
    active?: string;
    activeTab?: string;
    onChange: (id: string) => void;
    className?: string;
}

export function Tabs({ tabs, active, activeTab, onChange, className }: TabsProps) {
    const current = active ?? activeTab ?? tabs[0]?.id ?? '';

    return (
        <div className={cn('border-b border-slate-200', className)}>
            <nav className="-mb-px flex gap-1 overflow-x-auto scrollbar-thin">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onChange(tab.id)}
                        className={cn(
                            'flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors',
                            current === tab.id
                                ? 'border-campus-600 text-campus-600'
                                : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
                        )}
                    >
                        {tab.label}
                        {tab.count !== undefined && (
                            <span
                                className={cn(
                                    'rounded-full px-2 py-0.5 text-xs',
                                    current === tab.id
                                        ? 'bg-campus-50 text-campus-600'
                                        : 'bg-slate-100 text-slate-500',
                                )}
                            >
                                {tab.count}
                            </span>
                        )}
                    </button>
                ))}
            </nav>
        </div>
    );
}
