import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from './card';

interface StatCardProps {
    title: string;
    value: string | number;
    change?: number;
    changeLabel?: string;
    icon: LucideIcon;
    iconColor?: string;
    iconBg?: string;
}

export function StatCard({
    title,
    value,
    change,
    changeLabel,
    icon: Icon,
    iconColor = 'text-campus-600',
    iconBg = 'bg-campus-50',
}: StatCardProps) {
    const isPositive = change !== undefined && change >= 0;

    return (
        <Card className="relative overflow-hidden">
            <div className="flex items-start justify-between">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <p className="text-2xl font-bold tracking-tight text-slate-900">
                        {typeof value === 'number' ? value.toLocaleString() : value}
                    </p>
                    {change !== undefined && (
                        <div className="flex items-center gap-1.5 text-xs">
                            {isPositive ? (
                                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                                <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                            )}
                            <span
                                className={cn(
                                    'font-medium',
                                    isPositive ? 'text-emerald-600' : 'text-red-600',
                                )}
                            >
                                {isPositive ? '+' : ''}
                                {change}%
                            </span>
                            {changeLabel && (
                                <span className="text-slate-400">{changeLabel}</span>
                            )}
                        </div>
                    )}
                </div>
                <div className={cn('rounded-xl p-3', iconBg)}>
                    <Icon className={cn('h-5 w-5', iconColor)} />
                </div>
            </div>
        </Card>
    );
}
