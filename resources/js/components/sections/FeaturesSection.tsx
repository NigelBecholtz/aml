'use client';

import { FeaturesSectionWithHoverEffects } from '@/components/ui/feature-section-with-hover-effects';

interface FeaturesSectionProps {
    content: Record<string, any>;
}

export default function FeaturesSection({ content }: FeaturesSectionProps) {
    const title = content.title || '';
    const features = content.features || [];

    // Transform features to match the new component format
    const transformedFeatures = features.map((feature: any) => ({
        title: feature.title || '',
        description: feature.description || '',
        icon: feature.icon || feature.iconName || '',
    }));

    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
                {title && (
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            {title}
                        </h2>
                    </div>
                )}
                <FeaturesSectionWithHoverEffects features={transformedFeatures} />
            </div>
        </section>
    );
}
