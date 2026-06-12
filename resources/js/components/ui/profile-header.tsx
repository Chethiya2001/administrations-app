import { Mail, MapPin, Phone } from 'lucide-react';
import { Avatar } from './avatar';
import { Badge } from './badge';
import { Button } from './button';
import { Card } from './card';

interface ProfileHeaderProps {
    name: string;
    role: string;
    id: string;
    department: string;
    email: string;
    phone: string;
    location: string;
    status: string;
    actions?: React.ReactNode;
}

export function ProfileHeader({
    name,
    role,
    id,
    department,
    email,
    phone,
    location,
    status,
    actions,
}: ProfileHeaderProps) {
    return (
        <Card className="relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-brand-600 to-brand-800" />
            <div className="relative pt-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <Avatar name={name} size="xl" className="ring-4 ring-white" />
                        <div className="pb-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-xl font-bold text-surface-900">{name}</h2>
                                <Badge variant="success" dot>
                                    {status}
                                </Badge>
                            </div>
                            <p className="text-sm text-surface-500">
                                {role} · {department}
                            </p>
                            <p className="text-xs text-surface-400">ID: {id}</p>
                        </div>
                    </div>
                    {actions ?? (
                        <div className="flex gap-2">
                            <Button variant="secondary">Edit Profile</Button>
                            <Button>Message</Button>
                        </div>
                    )}
                </div>
                <div className="mt-6 grid gap-4 border-t border-surface-100 pt-4 sm:grid-cols-3">
                    <div className="flex items-center gap-2 text-sm text-surface-600">
                        <Mail className="h-4 w-4 text-surface-400" />
                        {email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-surface-600">
                        <Phone className="h-4 w-4 text-surface-400" />
                        {phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-surface-600">
                        <MapPin className="h-4 w-4 text-surface-400" />
                        {location}
                    </div>
                </div>
            </div>
        </Card>
    );
}
