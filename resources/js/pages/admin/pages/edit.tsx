import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface Page {
    id?: number;
    slug: string;
    name: string;
    is_active: boolean;
    order: number;
}

interface PageEditProps {
    page?: Page;
}

export default function PageEdit({ page }: PageEditProps) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: page?.name || '',
        slug: page?.slug || '',
        is_active: page?.is_active ?? true,
        order: page?.order || 0,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (page?.id) {
            put(`/admin/pages/${page.id}`);
        } else {
            post('/admin/pages');
        }
    };

    return (
        <AdminLayout>
            <Head title={page ? 'Edit Page' : 'Create Page'} />
            <div className="max-w-2xl">
                <h1 className="text-3xl font-bold text-foreground mb-6">
                    {page ? 'Edit Page' : 'Create Page'}
                </h1>

                <form onSubmit={submit} className="space-y-6">
                    <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="mt-1"
                            required
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm text-destructive">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="slug">Slug</Label>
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

                    <div>
                        <Label htmlFor="order">Order</Label>
                        <Input
                            id="order"
                            type="number"
                            value={data.order}
                            onChange={(e) => setData('order', parseInt(e.target.value))}
                            className="mt-1"
                        />
                        {errors.order && (
                            <p className="mt-1 text-sm text-destructive">{errors.order}</p>
                        )}
                    </div>

                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="is_active"
                            checked={data.is_active}
                            onCheckedChange={(checked) => setData('is_active', checked as boolean)}
                        />
                        <Label htmlFor="is_active">Active</Label>
                    </div>

                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing}>
                            {page ? 'Update' : 'Create'}
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => window.history.back()}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}

