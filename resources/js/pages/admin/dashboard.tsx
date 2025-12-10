import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { FileText, Layout, BookOpen } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <AdminLayout>
            <Head title="Admin Dashboard - Immosurance" />
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
                    <p className="text-muted-foreground">
                        Manage your website content, pages, and sections
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Link
                        href="/admin/pages"
                        className="group bg-card border border-border rounded-3xl p-6 hover:shadow-lg hover:border-primary/50 transition-all"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <FileText className="h-6 w-6 text-primary" />
                            </div>
                            <h2 className="text-xl font-semibold text-foreground">Pages</h2>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Manage website pages and their sections
                        </p>
                        <Button variant="outline" className="w-full rounded-3xl group-hover:border-primary">
                            Manage Pages
                        </Button>
                    </Link>
                    <Link
                        href="/admin/sections"
                        className="group bg-card border border-border rounded-3xl p-6 hover:shadow-lg hover:border-primary/50 transition-all"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <Layout className="h-6 w-6 text-primary" />
                            </div>
                            <h2 className="text-xl font-semibold text-foreground">Sections</h2>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Edit and manage page sections and content
                        </p>
                        <Button variant="outline" className="w-full rounded-3xl group-hover:border-primary">
                            Manage Sections
                        </Button>
                    </Link>
                    <Link
                        href="/admin/blog"
                        className="group bg-card border border-border rounded-3xl p-6 hover:shadow-lg hover:border-primary/50 transition-all"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <BookOpen className="h-6 w-6 text-primary" />
                            </div>
                            <h2 className="text-xl font-semibold text-foreground">Blog</h2>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Create and manage blog articles and posts
                        </p>
                        <Button variant="outline" className="w-full rounded-3xl group-hover:border-primary">
                            Manage Blog
                        </Button>
                    </Link>
                </div>
                <div className="bg-muted/30 border border-border rounded-3xl p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Link href="/admin/pages/create">
                            <Button className="rounded-3xl">
                                Create New Page
                            </Button>
                        </Link>
                        <Link href="/admin/blog/create">
                            <Button className="rounded-3xl">
                                Create New Blog Post
                            </Button>
                        </Link>
                        <Link href="/">
                            <Button variant="outline" className="rounded-3xl">
                                View Website
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

