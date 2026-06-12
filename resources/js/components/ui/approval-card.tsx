import { Check, Clock, X } from 'lucide-react';
import { Avatar } from './avatar';
import { Badge } from './badge';
import { Button } from './button';
import { Card } from './card';

export interface ApprovalRequest {
    id: string;
    title: string;
    requester: string;
    department: string;
    type: string;
    submittedAt: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'approved' | 'rejected';
}

const priorityVariant = {
    low: 'default' as const,
    medium: 'warning' as const,
    high: 'danger' as const,
};

interface ApprovalCardProps {
    request: ApprovalRequest;
}

export function ApprovalCard({ request }: ApprovalCardProps) {
    return (
        <Card className="transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                    <Avatar name={request.requester} />
                    <div>
                        <h4 className="text-sm font-semibold text-surface-900">{request.title}</h4>
                        <p className="mt-0.5 text-sm text-surface-500">
                            {request.requester} · {request.department}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <Badge variant="brand">{request.type}</Badge>
                            <Badge variant={priorityVariant[request.priority]}>
                                {request.priority} priority
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-surface-400">
                    <Clock className="h-3.5 w-3.5" />
                    {request.submittedAt}
                </div>
            </div>
            {request.status === 'pending' && (
                <div className="mt-4 flex gap-2 border-t border-surface-100 pt-4">
                    <Button variant="success" size="sm" className="flex-1">
                        <Check className="h-4 w-4" />
                        Approve
                    </Button>
                    <Button variant="danger" size="sm" className="flex-1">
                        <X className="h-4 w-4" />
                        Reject
                    </Button>
                </div>
            )}
        </Card>
    );
}
