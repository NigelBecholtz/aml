import { Head } from '@inertiajs/react';
import SectionRenderer from '@/components/sections/SectionRenderer';
import PublicLayout from '@/layouts/public-layout';

interface PlatformProps {
    page: any;
    sections: any[];
}

export default function Platform({ page, sections }: PlatformProps) {
    return (
        <>
            <Head title="Platform - Immosurance" />
            <PublicLayout>
                {sections && sections.length > 0 ? (
                    sections.map((section) => (
                        <SectionRenderer key={section.id} section={section} />
                    ))
                ) : (
                    <section className="py-16">
                        <div className="container mx-auto px-4">
                            <div className="max-w-3xl mx-auto text-center">
                                <h2 className="text-3xl font-bold text-foreground mb-4">
                                    No content available
                                </h2>
                                <p className="text-muted-foreground">
                                    Please configure sections in the admin panel.
                                </p>
                            </div>
                        </div>
                    </section>
                )}
            </PublicLayout>
        </>
    );
}