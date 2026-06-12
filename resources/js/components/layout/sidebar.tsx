import { ChevronDown, GraduationCap, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { navigation } from '@/config/navigation';

interface SidebarProps {
    activeRoute: string;
    onNavigate: (route: string) => void;
    mobileOpen: boolean;
    onMobileClose: () => void;
}

export function Sidebar({ activeRoute, onNavigate, mobileOpen, onMobileClose }: SidebarProps) {
    const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
        const initial: Record<string, boolean> = {};
        navigation.forEach((item) => {
            if (item.children?.some((c) => c.id === activeRoute)) {
                initial[item.id] = true;
            }
        });
        return initial;
    });

    const handleNavigate = (route: string) => {
        onNavigate(route);
        onMobileClose();
    };

    return (
        <>
            {mobileOpen && (
                <div className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden" onClick={onMobileClose} aria-hidden />
            )}
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-sidebar transition-transform duration-200 lg:static lg:translate-x-0',
                    mobileOpen ? 'translate-x-0' : '-translate-x-full',
                )}
            >
                <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
                    <button type="button" onClick={() => handleNavigate('dashboard')} className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-campus-600">
                            <GraduationCap className="h-5 w-5 text-white" />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-bold text-white">CampusAdmin</p>
                            <p className="text-[10px] text-slate-400">University Portal</p>
                        </div>
                    </button>
                    <button type="button" onClick={onMobileClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-sidebar-hover hover:text-white lg:hidden">
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-thin">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const hasChildren = item.children && item.children.length > 0;
                        const isParentActive = activeRoute === item.id || item.children?.some((c) => c.id === activeRoute);
                        const isOpen = expanded[item.id] ?? isParentActive;

                        if (!hasChildren) {
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleNavigate(item.id)}
                                    className={cn(
                                        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                                        activeRoute === item.id ? 'bg-campus-600 text-white' : 'text-slate-300 hover:bg-sidebar-hover hover:text-white',
                                    )}
                                >
                                    <Icon className="h-4.5 w-4.5 shrink-0" />
                                    <span className="truncate">{item.label}</span>
                                </button>
                            );
                        }

                        return (
                            <div key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => setExpanded((prev) => ({ ...prev, [item.id]: !isOpen }))}
                                    className={cn(
                                        'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                                        isParentActive ? 'bg-sidebar-active text-white' : 'text-slate-300 hover:bg-sidebar-hover hover:text-white',
                                    )}
                                >
                                    <span className="flex items-center gap-3">
                                        <Icon className="h-4.5 w-4.5 shrink-0" />
                                        <span className="truncate">{item.label}</span>
                                    </span>
                                    <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', isOpen && 'rotate-180')} />
                                </button>
                                {isOpen && (
                                    <div className="mt-1 ml-4 space-y-0.5 border-l border-slate-700 pl-3">
                                        {item.children?.map((child) => (
                                            <button
                                                key={child.id}
                                                type="button"
                                                onClick={() => handleNavigate(child.id)}
                                                className={cn(
                                                    'flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition-colors',
                                                    activeRoute === child.id ? 'bg-campus-600/90 font-medium text-white' : 'text-slate-400 hover:bg-sidebar-hover hover:text-white',
                                                )}
                                            >
                                                {child.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>
                <div className="border-t border-sidebar-border p-4">
                    <div className="rounded-lg bg-sidebar-hover p-3">
                        <p className="text-xs font-medium text-slate-300">Academic Year 2025/26</p>
                        <p className="mt-0.5 text-[10px] text-slate-500">Fall Semester · Active</p>
                    </div>
                </div>
            </aside>
        </>
    );
}
