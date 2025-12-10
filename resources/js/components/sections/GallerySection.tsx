import { Gallery4 } from '@/components/ui/gallery4';

interface GallerySectionProps {
    content: Record<string, any>;
}

export default function GallerySection({ content }: GallerySectionProps) {
    const title = content.title || 'Platform Screenshots';
    const description = content.description || '';
    const items = content.items || [];

    // Ensure items have the correct structure for Gallery4
    const galleryItems = items.map((item: any) => ({
        id: item.id || `item-${Math.random()}`,
        title: item.title || '',
        description: item.description || '',
        image: item.image || '',
    }));

    if (galleryItems.length === 0) {
        return (
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-foreground mb-4">{title}</h2>
                        <p className="text-muted-foreground">
                            No gallery items configured. Please add items in the admin panel.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return <Gallery4 title={title} description={description} items={galleryItems} />;
}

