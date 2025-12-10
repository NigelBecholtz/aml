import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Edit, FileText, Plus, Layout } from 'lucide-react';

interface Page {
    id: number;
    slug: string;
    name: string;
    is_active: boolean;
    order: number;
}

interface PagesIndexProps {
    pages: Page[];
}

export default function PagesIndex({ pages }: PagesIndexProps) {
    return (
        <AdminLayout>
            <Head title="Pages - Admin" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Pages</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage your website pages and their settings
                        </p>
                    </div>
                    <Link href="/admin/pages/create">
                        <Button className="rounded-3xl gap-2">
                            <Plus className="h-4 w-4" />
                            Create Page
                        </Button>
                    </Link>
                </div>

                {pages.length === 0 ? (
                    <div className="bg-card border border-border rounded-3xl p-12 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-foreground mb-2">No pages yet</h3>
                        <p className="text-muted-foreground mb-6">
                            Get started by creating your first page
                        </p>
                        <Link href="/admin/pages/create">
                            <Button className="rounded-3xl">
                                Create Your First Page
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="bg-card border border-border rounded-3xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-muted">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Name
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Slug
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Order
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {pages.map((page) => (
                                        <tr key={page.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                                    <span className="text-sm font-medium text-foreground">
                                                        {page.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm text-muted-foreground">/{page.slug}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                                                        page.is_active
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                                                    }`}
                                                >
                                                    {page.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm text-muted-foreground">{page.order}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex items-center justify-end gap-3">
                                                    <Link
                                                        href={`/admin/sections?page_id=${page.id}`}
                                                        className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                                                    >
                                                        <Layout className="h-4 w-4" />
                                                        Sections
                                                    </Link>
                                                    <Link
                                                        href={`/admin/pages/${page.id}/edit`}
                                                        className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                        Edit
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

