import { Head, router } from '@inertiajs/react';
import {
    BarChart3,
    BookOpen,
    Eye,
    EyeOff,
    GraduationCap,
    Lock,
    Mail,
    Shield,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const features = [
    { icon: Users, label: 'Student & faculty management' },
    { icon: BookOpen, label: 'Courses, exams & academics' },
    { icon: BarChart3, label: 'Reports & analytics' },
    { icon: Shield, label: 'Role-based access control' },
];

const demoAccounts = [
    { role: 'Super Admin', email: 'admin@campus.edu' },
    { role: 'Registrar', email: 'registrar@campus.edu' },
    { role: 'Finance Officer', email: 'finance@campus.edu' },
];

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('admin@campus.edu');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        router.visit('/campus', {
            onFinish: () => setLoading(false),
        });
    };

    const fillDemo = (demoEmail: string) => {
        setEmail(demoEmail);
        setPassword('password');
    };

    return (
        <>
            <Head title="Sign In" />

            <div className="flex min-h-screen">
                {/* Brand panel */}
                <div className="relative hidden w-[480px] shrink-0 overflow-hidden bg-sidebar lg:flex lg:flex-col">
                    <div className="absolute inset-0 bg-gradient-to-br from-campus-700 via-campus-800 to-sidebar" />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggIGQ9Ik0zNiAzNGg0djRoLTR6bTAtMTZoNHY0aC00em0tMTYgMTZoNHY0aC00em0wLTE2aDR2NGgtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-60" />

                    <div className="relative flex flex-1 flex-col justify-between p-10">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm ring-1 ring-white/20">
                                <GraduationCap className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <p className="text-lg font-bold text-white">CampusAdmin</p>
                                <p className="text-xs text-campus-200">University Portal</p>
                            </div>
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold leading-tight text-white">
                                Campus Administration
                                <br />
                                <span className="text-campus-200">Made Simple</span>
                            </h1>
                            <p className="mt-4 max-w-sm text-sm leading-relaxed text-campus-100/80">
                                Manage students, lecturers, courses, examinations, finances, and
                                campus operations from one centralized dashboard.
                            </p>

                            <ul className="mt-8 space-y-3">
                                {features.map(({ icon: Icon, label }) => (
                                    <li key={label} className="flex items-center gap-3 text-sm text-campus-100">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10">
                                            <Icon className="h-4 w-4 text-white" />
                                        </span>
                                        {label}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="text-xs text-campus-300/60">
                            © 2026 Metropolitan University. All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Form panel */}
                <div className="flex flex-1 flex-col items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
                    <div className="mb-8 flex items-center gap-2.5 lg:hidden">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-campus-600">
                            <GraduationCap className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <p className="text-base font-bold text-slate-900">CampusAdmin</p>
                            <p className="text-xs text-slate-500">University Portal</p>
                        </div>
                    </div>

                    <div className="w-full max-w-md">
                        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                    Welcome back
                                </h2>
                                <p className="mt-1.5 text-sm text-slate-500">
                                    Sign in to access the administration dashboard
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                                        Email address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        <input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@campus.edu"
                                            required
                                            className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-9 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-campus-500 focus:outline-none focus:ring-2 focus:ring-campus-500/20"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                                            Password
                                        </label>
                                        <button
                                            type="button"
                                            className="text-xs font-medium text-campus-600 hover:text-campus-700"
                                        >
                                            Forgot password?
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            required
                                            className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-10 pl-9 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-campus-500 focus:outline-none focus:ring-2 focus:ring-campus-500/20"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <label className="flex items-center gap-2.5">
                                    <input
                                        type="checkbox"
                                        checked={remember}
                                        onChange={(e) => setRemember(e.target.checked)}
                                        className="h-4 w-4 rounded border-slate-300 text-campus-600 focus:ring-campus-500/20"
                                    />
                                    <span className="text-sm text-slate-600">Remember me for 30 days</span>
                                </label>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full"
                                    disabled={loading}
                                >
                                    {loading ? 'Signing in...' : 'Sign in to Dashboard'}
                                </Button>
                            </form>
                        </div>

                        {/* Demo accounts */}
                        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-white p-4">
                            <p className="mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                Quick demo access
                            </p>
                            <div className="space-y-2">
                                {demoAccounts.map((account) => (
                                    <button
                                        key={account.email}
                                        type="button"
                                        onClick={() => fillDemo(account.email)}
                                        className="flex w-full items-center justify-between rounded-lg border border-slate-100 px-3 py-2.5 text-left transition-colors hover:border-campus-200 hover:bg-campus-50/50"
                                    >
                                        <div>
                                            <p className="text-sm font-medium text-slate-800">{account.role}</p>
                                            <p className="text-xs text-slate-400">{account.email}</p>
                                        </div>
                                        <span className="text-xs font-medium text-campus-600">Use →</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <p className="mt-6 text-center text-xs text-slate-400">
                            Protected by institutional security policies.
                            <br />
                            Unauthorized access is prohibited.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
