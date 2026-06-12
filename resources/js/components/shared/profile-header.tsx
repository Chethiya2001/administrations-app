import { Mail, MapPin, Phone } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge, statusBadge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

interface ProfileHeaderProps {
    name: string;
    subtitle: string;
    id: string;
    status: string;
    email?: string;
    phone?: string;
    location?: string;
    stats?: { label: string; value: string }[];
    actions?: React.ReactNode;
}

export function ProfileHeader({
    name,
    subtitle,
    id,
    status,
    email,
    phone,
    location,
    stats,
    actions,
}: ProfileHeaderProps) {
    return (
        <Card className="mb-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                    <Avatar name={name} size="lg" />
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-xl font-bold text-slate-900">{name}</h2>
                            <Badge variant={statusBadge(status)} dot>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </Badge>
                        </div>
                        <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>
                        <p className="mt-1 font-mono text-xs text-slate-400">{id}</p>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                            {email && (
                                <span className="flex items-center gap-1.5">
                                    <Mail className="h-3.5 w-3.5" />
                                    {email}
                                </span>
                            )}
                            {phone && (
                                <span className="flex items-center gap-1.5">
                                    <Phone className="h-3.5 w-3.5" />
                                    {phone}
                                </span>
                            )}
                            {location && (
                                <span className="flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {location}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                {actions}
            </div>
            {stats && stats.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label}>
                            <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                            <p className="mt-1 text-lg font-semibold text-slate-900">{stat.value}</p>
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
}
