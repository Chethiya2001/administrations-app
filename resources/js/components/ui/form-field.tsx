import { cn } from '@/lib/utils';

interface FormFieldProps {
    label: string;
    children: React.ReactNode;
    hint?: string;
    required?: boolean;
    className?: string;
}

export function FormField({ label, children, hint, required, className }: FormFieldProps) {
    return (
        <div className={cn('space-y-1.5', className)}>
            <label className="block text-sm font-medium text-surface-700">
                {label}
                {required && <span className="ml-0.5 text-rose-500">*</span>}
            </label>
            {children}
            {hint && <p className="text-xs text-surface-400">{hint}</p>}
        </div>
    );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className="h-9 w-full rounded-lg border border-surface-200 bg-white px-3 text-sm text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            {...props}
        />
    );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea
            className="w-full rounded-lg border border-surface-200 bg-white px-3 py-2 text-sm text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            rows={4}
            {...props}
        />
    );
}
