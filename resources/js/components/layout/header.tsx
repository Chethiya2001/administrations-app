import { Link } from '@inertiajs/react';
import { Bell, LogOut, Menu, Search } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface HeaderProps {
    title: string;
    description?: string;
    onMenuClick: () => void;
}

export function Header({ title, description, onMenuClick }: HeaderProps) {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                >
                    <Menu className="h-5 w-5" />
                </button>
                <div className="hidden sm:block">
                    <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
                    {description && (
                        <p className="text-xs text-slate-500">{description}</p>
                    )}
                </div>
            </div>

            <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
                <div className="relative hidden max-w-md flex-1 md:block">
                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        placeholder="Search students, courses, lecturers..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-4 pl-9 text-sm placeholder:text-slate-400 focus:border-campus-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-campus-500/20"
                    />
                </div>

                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </Button>

                <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                    <Avatar name="Admin User" size="sm" />
                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-slate-900">Admin User</p>
                        <p className="text-xs text-slate-500">Super Administrator</p>
                    </div>
                    <Link
                        href="/login"
                        className="ml-1 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                        title="Sign out"
                    >
                        <LogOut className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </header>
    );
}
