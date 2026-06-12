import { useState } from 'react';
import { pageMeta } from '@/config/navigation';
import { Header } from './header';
import { Sidebar } from './sidebar';

interface AppLayoutProps {
    activeRoute: string;
    onNavigate: (route: string) => void;
    children: React.ReactNode;
}

export function AppLayout({ activeRoute, onNavigate, children }: AppLayoutProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const meta = pageMeta[activeRoute] ?? { title: 'Campus Admin', description: '' };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar
                activeRoute={activeRoute}
                onNavigate={onNavigate}
                mobileOpen={mobileOpen}
                onMobileClose={() => setMobileOpen(false)}
            />
            <div className="flex min-w-0 flex-1 flex-col">
                <Header
                    title={meta.title}
                    description={meta.description}
                    onMenuClick={() => setMobileOpen(true)}
                />
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
