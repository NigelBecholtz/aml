'use client';

import { motion } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface TextSectionProps {
    content: Record<string, any>;
}

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function TextSection({ content }: TextSectionProps) {
    const title = content.title || '';
    const text = content.text || content.content || '';
    const ctaText = content.ctaText || '';
    const ctaLink = content.ctaLink || '#';
    const badge = content.badge || '';
    const logos = content.logos || [];
    
    // Check if this is a CEPI section or has special styling
    const isCepiSection = title?.toLowerCase().includes('cepi') || content.slug?.includes('cepi');
    const hasSpecialStyling = isCepiSection || badge || ctaText || logos.length > 0;

    if (hasSpecialStyling) {
        return (
            <section className="w-full py-12 md:py-24 lg:py-32">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    className="container mx-auto px-4 md:px-6 lg:px-8 border border-muted rounded-3xl bg-gradient-to-br from-primary/10 via-accent to-background"
                >
                    <div className="flex flex-col items-center justify-center space-y-4 text-center py-12 md:py-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="space-y-6 max-w-3xl"
                        >
                            {(badge || isCepiSection) && (
                                <div className="inline-block rounded-3xl bg-muted px-4 py-2 text-sm font-medium">
                                    {badge || title}
                                </div>
                            )}
                            {title && !badge && (
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
                                    {title}
                                </h2>
                            )}
                            {text && (
                                <div
                                    className="text-base md:text-lg text-muted-foreground prose prose-lg max-w-none"
                                    dangerouslySetInnerHTML={{ __html: text }}
                                />
                            )}
                            {logos.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, delay: 0.3 }}
                                    className="flex flex-wrap items-center justify-center gap-8 md:gap-12 pt-6"
                                >
                                    {logos.map((logo: any, index: number) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-center h-16 md:h-20 opacity-70 hover:opacity-100 transition-opacity"
                                        >
                                            <img
                                                src={logo.url || logo}
                                                alt={logo.alt || logo.name || 'Logo'}
                                                className="h-full w-auto object-contain"
                                            />
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                            {ctaText && (
                                <div className="flex flex-col gap-3 sm:flex-row justify-center pt-4">
                                    <Link href={ctaLink}>
                                        <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white rounded-full group shadow-lg shadow-primary/25">
                                            {ctaText}
                                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            </section>
        );
    }

    // Default text section styling
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    {title && (
                        <h2 className="text-3xl font-bold text-foreground mb-6">
                            {title}
                        </h2>
                    )}
                    {text && (
                        <div
                            className="prose prose-lg text-foreground"
                            dangerouslySetInnerHTML={{ __html: text }}
                        />
                    )}
                </div>
            </div>
        </section>
    );
}

