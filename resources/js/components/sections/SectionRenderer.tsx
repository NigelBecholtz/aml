import HeroSection from './HeroSection';
import TextSection from './TextSection';
import FeaturesSection from './FeaturesSection';
import StatsSection from './StatsSection';
import CTASection from './CTASection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import PartnersSection from './PartnersSection';
import PricingSection from './PricingSection';
import GallerySection from './GallerySection';
import BlogSection from './BlogSection';

interface Section {
    id: number;
    slug: string;
    title?: string;
    type: string;
    content: Record<string, any>;
}

interface SectionRendererProps {
    section: Section;
}

export default function SectionRenderer({ section }: SectionRendererProps) {
    const { type, content } = section;

    switch (type) {
        case 'hero':
            return <HeroSection content={content} />;
        case 'text':
            return <TextSection content={content} />;
        case 'features':
            return <FeaturesSection content={content} />;
        case 'stats':
            return <StatsSection content={content} />;
        case 'cta':
            return <CTASection content={content} />;
        case 'about':
            return <AboutSection content={content} />;
        case 'contact':
            return <ContactSection content={content} />;
        case 'partners':
            return <PartnersSection content={content} />;
        case 'pricing':
            return <PricingSection content={content} />;
        case 'gallery':
            return <GallerySection content={content} />;
        case 'blog':
            return <BlogSection content={content} />;
        default:
            return (
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto">
                            {section.title && (
                                <h2 className="text-3xl font-bold text-foreground mb-6">
                                    {section.title}
                                </h2>
                            )}
                            <div className="text-muted-foreground">
                                Section type "{type}" is not yet implemented.
                            </div>
                        </div>
                    </div>
                </section>
            );
    }
}

