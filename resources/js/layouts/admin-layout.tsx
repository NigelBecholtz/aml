import { type ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';
import { Shield, FileText, Layout, Home, BookOpen } from 'lucide-react';

interface AdminLayoutProps {
    children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="min-h-screen bg-background">
            <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
                <div className="container mx-auto px-4 md:px-6">
                    <nav className="flex items-center justify-between h-16">
                        <Link href="/admin/dashboard" className="flex items-center gap-2">
                            <div className="h-10 w-10 rounded-3xl bg-primary flex items-center justify-center">
                                <Shield className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <span className="text-xl font-bold text-foreground">IMMOSURANCE</span>
                            <span className="text-sm text-muted-foreground ml-2">Admin</span>
                        </Link>
                        <div className="flex items-center gap-6">
                            <Link
                                href="/admin/dashboard"
                                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/admin/pages"
                                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                Pages
                            </Link>
                            <Link
                                href="/admin/sections"
                                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                Sections
                            </Link>
                            <Link
                                href="/admin/blog"
                                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                Blog
                            </Link>
                            <Link
                                href="/"
                                className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1"
                                target="_blank"
                            >
                                <Home className="h-4 w-4" />
                                View Site
                            </Link>
                            {auth.user && (
                                <span className="text-sm text-muted-foreground">
                                    {auth.user.name}
                                </span>
                            )}
                        </div>
                    </nav>
                </div>
            </header>
            <main className="container mx-auto px-4 md:px-6 py-8">{children}</main>
        </div>
    );
}

