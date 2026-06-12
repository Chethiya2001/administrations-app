import { cn } from '@/lib/utils';
import { Avatar } from './avatar';

export interface ActivityItem {
    id: string;
    user: string;
    action: string;
    target: string;
    time: string;
    type: 'enrollment' | 'approval' | 'payment' | 'exam' | 'attendance' | 'system';
}

const typeColors: Record<ActivityItem['type'], string> = {
    enrollment: 'bg-brand-500',
    approval: 'bg-amber-500',
    payment: 'bg-emerald-500',
    exam: 'bg-violet-500',
    attendance: 'bg-sky-500',
    system: 'bg-surface-400',
};

interface ActivityFeedProps {
    items: ActivityItem[];
    className?: string;
}

export function ActivityFeed({ items, className }: ActivityFeedProps) {
    return (
        <div className={cn('space-y-4', className)}>
            {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                    <div className="relative">
                        <Avatar name={item.user} size="sm" />
                        <span
                            className={cn(
                                'absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white',
                                typeColors[item.type],
                            )}
                        />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-sm text-surface-700">
                            <span className="font-medium text-surface-900">{item.user}</span>{' '}
                            {item.action}{' '}
                            <span className="font-medium text-brand-600">{item.target}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-surface-400">{item.time}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
