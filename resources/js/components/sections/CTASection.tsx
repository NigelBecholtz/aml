import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
    content: Record<string, any>;
}

export default function CTASection({ content }: CTASectionProps) {
    const title = content.title || '';
    const text = content.text || content.description || '';
    const ctaText = content.ctaText || '';
    const ctaLink = content.ctaLink || '#';

    return (
        <section className="py-20 bg-primary/10">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    {title && (
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            {title}
                        </h2>
                    )}
                    {text && (
                        <p className="text-lg md:text-xl text-muted-foreground mb-8">
                            {text}
                        </p>
                    )}
                    {ctaText && (
                        <Link href={ctaLink}>
                            <Button size="lg" className="rounded-3xl group">
                                {ctaText}
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
}
