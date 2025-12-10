import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Edit, FileText, Plus, Trash2, Eye, EyeOff } from 'lucide-react';

interface BlogPost {
    id: number;
    title: string;
    slug: string;
    summary: string;
    label?: string | null;
    author?: string | null;
    is_published: boolean;
    published_at?: string | null;
    order: number;
}

interface BlogIndexProps {
    posts: BlogPost[];
}

export default function BlogIndex({ posts }: BlogIndexProps) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this blog post?')) {
            router.delete(`/admin/blog/${id}`);
        }
    };

    const formatDate = (date: string | null | undefined) => {
        if (!date) return 'Not published';
        try {
            const d = new Date(date);
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        } catch {
            return date;
        }
    };

    return (
        <AdminLayout>
            <Head title="Blog Posts - Admin" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Blog Posts</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage your blog posts and articles
                        </p>
                    </div>
                    <Link href="/admin/blog/create">
                        <Button className="rounded-3xl gap-2">
                            <Plus className="h-4 w-4" />
                            Create Post
                        </Button>
                    </Link>
                </div>

                {posts.length === 0 ? (
                    <div className="bg-card border border-border rounded-3xl p-12 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-foreground mb-2">No blog posts yet</h3>
                        <p className="text-muted-foreground mb-6">
                            Get started by creating your first blog post
                        </p>
                        <Link href="/admin/blog/create">
                            <Button className="rounded-3xl">
                                Create Your First Post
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
                                            Title
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Author
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-foreground uppercase tracking-wider">
                                            Published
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
                                    {posts.map((post) => (
                                        <tr key={post.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                                    <div>
                                                        <span className="text-sm font-medium text-foreground">
                                                            {post.title}
                                                        </span>
                                                        {post.label && (
                                                            <span className="ml-2 text-xs text-muted-foreground">
                                                                ({post.label})
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm text-muted-foreground">
                                                    {post.author || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm text-muted-foreground">
                                                    {formatDate(post.published_at)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                                                        post.is_published
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                                                    }`}
                                                >
                                                    {post.is_published ? (
                                                        <span className="flex items-center gap-1">
                                                            <Eye className="h-3 w-3" />
                                                            Published
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center gap-1">
                                                            <EyeOff className="h-3 w-3" />
                                                            Draft
                                                        </span>
                                                    )}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm text-muted-foreground">{post.order}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex items-center justify-end gap-3">
                                                    <Link
                                                        href={`/admin/blog/${post.id}/edit`}
                                                        className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(post.id)}
                                                        className="inline-flex items-center gap-1 text-destructive hover:text-destructive/80 transition-colors"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                        Delete
                                                    </button>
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

