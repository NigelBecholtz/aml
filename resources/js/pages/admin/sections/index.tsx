import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import AdminLayout from '@/layouts/admin-layout';

interface Page {
    id: number;
    name: string;
    slug: string;
}

interface Section {
    id: number;
    slug: string;
    title: string | null;
    type: string;
    order: number;
    is_active: boolean;
}

interface SectionsIndexProps {
    page: Page;
    sections: Section[];
}

export default function SectionsIndex({ page, sections }: SectionsIndexProps) {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [sectionToDelete, setSectionToDelete] = useState<Section | null>(null);

    const handleDeleteClick = (section: Section) => {
        setSectionToDelete(section);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (sectionToDelete) {
            router.delete(`/admin/sections/${sectionToDelete.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                    setSectionToDelete(null);
                },
            });
        }
    };

    return (
        <AdminLayout>
            <Head title={`Sections - ${page.name}`} />
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <Link
                            href="/admin/pages"
                            className="text-sm text-muted-foreground hover:text-foreground mb-2 inline-block"
                        >
                            ← Back to Pages
                        </Link>
                        <h1 className="text-3xl font-bold text-foreground">
                            Sections - {page.name}
                        </h1>
                    </div>
                    <Link
                        href={`/admin/sections/create?page_id=${page.id}`}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Create Section
                    </Link>
                </div>

                <div className="bg-card border border-border rounded-lg overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase">
                                    Title
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase">
                                    Type
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase">
                                    Order
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-foreground uppercase">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {sections.map((section) => (
                                <tr key={section.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                                        {section.title || section.slug}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                                        {section.type}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span
                                            className={`px-2 py-1 text-xs rounded-full ${
                                                section.is_active
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-gray-100 text-gray-800'
                                            }`}
                                        >
                                            {section.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                                        {section.order}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex items-center justify-end gap-3">
                                            <Link
                                                href={`/admin/sections/${section.id}/edit`}
                                                className="text-primary hover:text-primary/80"
                                            >
                                                Edit
                                            </Link>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8 p-0"
                                                onClick={() => handleDeleteClick(section)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                <span className="sr-only">Delete</span>
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Delete Section</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete the section "{sectionToDelete?.title || sectionToDelete?.slug}"? 
                                This action cannot be undone and will remove the section from the site.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setDeleteDialogOpen(false);
                                    setSectionToDelete(null);
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={handleDeleteConfirm}
                            >
                                Delete
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
}

