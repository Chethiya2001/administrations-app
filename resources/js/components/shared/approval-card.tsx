import { Check, Clock, X } from 'lucide-react';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';

interface ApprovalCardProps {
    id: string;
    type: string;
    requester: string;
    date: string;
    status: string;
    priority: string;
    description?: string;
}

const priorityColors: Record<string, string> = {
    high: 'border-l-red-500',
    medium: 'border-l-amber-500',
    low: 'border-l-slate-300',
};

export function ApprovalCard({
    id,
    type,
    requester,
    date,
    status,
    priority,
    description,
}: ApprovalCardProps) {
    return (
        <Card className={`border-l-4 ${priorityColors[priority] ?? 'border-l-slate-300'}`}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                    <Avatar name={requester} size="sm" />
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900">{type}</span>
                            <Badge variant={statusBadge(status)} dot>
                                {status}
                            </Badge>
                        </div>
                        <p className="mt-0.5 text-sm text-slate-600">{requester}</p>
                        {description && (
                            <p className="mt-1 text-xs text-slate-500">{description}</p>
                        )}
                        <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
                            <span className="font-mono">{id}</span>
                            <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {date}
                            </span>
                        </div>
                    </div>
                </div>
                {status === 'pending' && (
                    <div className="flex shrink-0 gap-2">
                        <Button variant="success" size="sm">
                            <Check className="h-3.5 w-3.5" />
                            Approve
                        </Button>
                        <Button variant="secondary" size="sm">
                            <X className="h-3.5 w-3.5" />
                            Reject
                        </Button>
                    </div>
                )}
            </div>
        </Card>
    );
}
