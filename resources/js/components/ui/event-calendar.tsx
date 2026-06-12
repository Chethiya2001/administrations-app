import { Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './badge';
import { Card, CardHeader } from './card';

export interface CampusEvent {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    type: 'academic' | 'social' | 'exam' | 'meeting';
}

const typeVariant = {
    academic: 'brand' as const,
    social: 'purple' as const,
    exam: 'danger' as const,
    meeting: 'info' as const,
};

interface EventCalendarProps {
    events: CampusEvent[];
    className?: string;
}

export function EventCalendar({ events, className }: EventCalendarProps) {
    return (
        <Card className={cn(className)}>
            <CardHeader title="Upcoming Events" description="Campus calendar" />
            <div className="space-y-3">
                {events.map((event) => (
                    <div
                        key={event.id}
                        className="flex gap-3 rounded-lg border border-surface-100 p-3 transition-colors hover:bg-surface-50"
                    >
                        <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                            <span className="text-xs font-medium uppercase">
                                {event.date.split(' ')[0]}
                            </span>
                            <span className="text-lg font-bold leading-none">
                                {event.date.split(' ')[1]}
                            </span>
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                                <h4 className="text-sm font-medium text-surface-900">{event.title}</h4>
                                <Badge variant={typeVariant[event.type]}>{event.type}</Badge>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-surface-500">
                                <span className="flex items-center gap-1">
                                    <Calendar className="h-3.5 w-3.5" />
                                    {event.time}
                                </span>
                                <span className="flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {event.location}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}
