import { useCallback, useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { CoursesModule } from '@/campus/modules/courses';
import { Dashboard } from '@/campus/modules/dashboard';
import { ExaminationsModule } from '@/campus/modules/examinations';
import { FinanceModule } from '@/campus/modules/finance';
import { LecturersModule } from '@/campus/modules/lecturers';
import { LibraryModule } from '@/campus/modules/library';
import { ReportsModule } from '@/campus/modules/reports';
import { StudentsModule } from '@/campus/modules/students';
import { SystemModule } from '@/campus/modules/system';
import { WorkflowsModule } from '@/campus/modules/workflows';

function resolveModule(route: string) {
    if (route === 'dashboard') return <Dashboard />;
    if (route.startsWith('students')) return <StudentsModule route={route} />;
    if (route.startsWith('lecturers')) return <LecturersModule route={route} />;
    if (route.startsWith('courses')) return <CoursesModule route={route} />;
    if (route.startsWith('exams')) return <ExaminationsModule route={route} />;
    if (route.startsWith('workflows')) return <WorkflowsModule route={route} />;
    if (route.startsWith('finance')) return <FinanceModule route={route} />;
    if (route.startsWith('library')) return <LibraryModule route={route} />;
    if (route.startsWith('reports')) return <ReportsModule route={route} />;
    if (route.startsWith('system')) return <SystemModule route={route} />;
    return <Dashboard />;
}

function getInitialRoute(): string {
    const hash = window.location.hash.replace('#', '');
    return hash || 'dashboard';
}

export function CampusApp() {
    const [activeRoute, setActiveRoute] = useState(getInitialRoute);

    const navigate = useCallback((route: string) => {
        setActiveRoute(route);
        window.location.hash = route;
    }, []);

    useEffect(() => {
        const onHashChange = () => setActiveRoute(getInitialRoute());
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    return (
        <AppLayout activeRoute={activeRoute} onNavigate={navigate}>
            {resolveModule(activeRoute)}
        </AppLayout>
    );
}
