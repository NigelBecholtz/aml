import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface BlogPost {
    id?: number;
    title: string;
    slug: string;
    summary: string;
    content?: string | null;
    label?: string | null;
    category?: string | null;
    author?: string | null;
    image?: string | null;
    url?: string | null;
    published_at?: string | null;
    is_published: boolean;
    order: number;
}

const CATEGORIES = [
    'Algemeen',
    'Product-update',
    'Law-Update',
    'Conferentie',
    'Compliance',
    'Digitalisering',
    'Nieuws',
];

interface BlogEditProps {
    post?: BlogPost;
}

export default function BlogEdit({ post }: BlogEditProps) {
    const { data, setData, post: submitPost, put, processing, errors } = useForm({
        title: post?.title || '',
        slug: post?.slug || '',
        summary: post?.summary || '',
        content: post?.content || '',
        label: post?.label || '',
        category: post?.category || '',
        author: post?.author || '',
        image: post?.image || '',
        url: post?.url || '',
        published_at: post?.published_at ? post.published_at.split(' ')[0] : '',
        is_published: post?.is_published ?? false,
        order: post?.order || 0,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (post?.id) {
            put(`/admin/blog/${post.id}`);
        } else {
            submitPost('/admin/blog');
        }
    };

    return (
        <AdminLayout>
            <Head title={post ? 'Edit Blog Post' : 'Create Blog Post'} />
            <div className="max-w-4xl">
                <h1 className="text-3xl font-bold text-foreground mb-6">
                    {post ? 'Edit Blog Post' : 'Create Blog Post'}
                </h1>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                className="mt-1"
                                required
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-destructive">{errors.title}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="slug">Slug *</Label>
                            <Input
                                id="slug"
                                value={data.slug}
                                onChange={(e) => setData('slug', e.target.value)}
                                className="mt-1"
                                required
                            />
                            {errors.slug && (
                                <p className="mt-1 text-sm text-destructive">{errors.slug}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="summary">Summary *</Label>
                        <Textarea
                            id="summary"
                            value={data.summary}
                            onChange={(e) => setData('summary', e.target.value)}
                            className="mt-1"
                            rows={3}
                            required
                        />
                        {errors.summary && (
                            <p className="mt-1 text-sm text-destructive">{errors.summary}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="content">Content</Label>
                        <Textarea
                            id="content"
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className="mt-1"
                            rows={10}
                        />
                        {errors.content && (
                            <p className="mt-1 text-sm text-destructive">{errors.content}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <Label htmlFor="category">Category</Label>
                            <Select
                                value={data.category || undefined}
                                onValueChange={(value) => setData('category', value || '')}
                            >
                                <SelectTrigger className="mt-1">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {CATEGORIES.map((cat) => (
                                        <SelectItem key={cat} value={cat}>
                                            {cat}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.category && (
                                <p className="mt-1 text-sm text-destructive">{errors.category}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="author">Author</Label>
                            <Input
                                id="author"
                                value={data.author}
                                onChange={(e) => setData('author', e.target.value)}
                                className="mt-1"
                            />
                            {errors.author && (
                                <p className="mt-1 text-sm text-destructive">{errors.author}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="image">Image URL</Label>
                        <Input
                            id="image"
                            value={data.image}
                            onChange={(e) => setData('image', e.target.value)}
                            className="mt-1"
                            placeholder="/images/blog-post.jpg"
                        />
                        {errors.image && (
                            <p className="mt-1 text-sm text-destructive">{errors.image}</p>
                        )}
                        {data.image && (
                            <div className="mt-2">
                                <img
                                    src={data.image}
                                    alt="Preview"
                                    className="max-w-xs rounded-lg border border-border"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="url">External URL (optional)</Label>
                        <Input
                            id="url"
                            type="url"
                            value={data.url}
                            onChange={(e) => setData('url', e.target.value)}
                            className="mt-1"
                            placeholder="https://example.com"
                        />
                        {errors.url && (
                            <p className="mt-1 text-sm text-destructive">{errors.url}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <Label htmlFor="published_at">Published Date</Label>
                            <Input
                                id="published_at"
                                type="date"
                                value={data.published_at}
                                onChange={(e) => setData('published_at', e.target.value)}
                                className="mt-1"
                            />
                            {errors.published_at && (
                                <p className="mt-1 text-sm text-destructive">{errors.published_at}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="order">Order</Label>
                            <Input
                                id="order"
                                type="number"
                                value={data.order}
                                onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                                className="mt-1"
                            />
                            {errors.order && (
                                <p className="mt-1 text-sm text-destructive">{errors.order}</p>
                            )}
                        </div>

                        <div className="flex items-center space-x-2 pt-8">
                            <Checkbox
                                id="is_published"
                                checked={data.is_published}
                                onCheckedChange={(checked) => setData('is_published', checked as boolean)}
                            />
                            <Label htmlFor="is_published">Published</Label>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing} className="rounded-3xl">
                            {post ? 'Update' : 'Create'} Post
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => window.history.back()}
                            className="rounded-3xl"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}

