'use client';

import { motion } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AboutSectionProps {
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

export default function AboutSection({ content }: AboutSectionProps) {
    const title = content.title || 'About IMMOSURANCE';
    const subtitle = content.subtitle || content.description || '';
    const text = content.text || content.content || '';
    const imageUrl = content.imageUrl || '';
    const ctaText = content.ctaText || '';
    const ctaLink = content.ctaLink || '#';
    const badge = content.badge || '';
    const hasSpecialStyling = badge || content.slug?.includes('platform-about');

    // Special styling for platform about section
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
                    <div className="flex flex-col items-center justify-center space-y-6 text-center py-12 md:py-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="space-y-6 max-w-4xl"
                        >
                            {badge && (
                                <div className="inline-block rounded-3xl bg-muted px-4 py-2 text-sm font-medium">
                                    {badge}
                                </div>
                            )}
                            {title && (
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
                                    {title}
                                </h2>
                            )}
                            {subtitle && (
                                <p className="text-lg md:text-xl text-primary font-medium">
                                    {subtitle}
                                </p>
                            )}
                            {text && (
                                <div
                                    className="text-base md:text-lg text-muted-foreground prose prose-lg max-w-none"
                                    dangerouslySetInnerHTML={{ __html: text }}
                                />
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

    // Default about section styling (with image)
    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="container mx-auto px-4 md:px-6 lg:px-8"
            >
                <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-md:px-4">
                    {imageUrl && (
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative shadow-2xl shadow-primary/40 rounded-2xl overflow-hidden shrink-0"
                        >
                            <img
                                className="max-w-md w-full object-cover rounded-2xl"
                                src={imageUrl}
                                alt={title}
                            />
                            {content.showCommunity && (
                                <div className="flex items-center gap-1 max-w-72 absolute bottom-8 left-8 bg-background p-4 rounded-xl border border-border">
                                    <div className="flex -space-x-4 shrink-0">
                                        {content.communityAvatars?.slice(0, 3).map((avatar: string, index: number) => (
                                            <img
                                                key={index}
                                                src={avatar}
                                                alt="Community member"
                                                className="size-9 rounded-full border-[3px] border-background hover:-translate-y-1 transition z-1"
                                            />
                                        ))}
                                        {content.communityCount && (
                                            <div className="flex items-center justify-center text-xs text-primary-foreground size-9 rounded-full border-[3px] border-background bg-primary hover:-translate-y-1 transition z-[4]">
                                                {content.communityCount}+
                                            </div>
                                        )}
                                    </div>
                                    {content.communityText && (
                                        <p className="text-sm font-medium text-foreground">{content.communityText}</p>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-sm text-muted-foreground max-w-lg"
                    >
                        {title && (
                            <h2 className="text-xl uppercase font-semibold text-foreground mb-2">{title}</h2>
                        )}
                        <div className="w-24 h-[3px] rounded-full bg-gradient-to-r from-primary to-primary/60 mb-8"></div>
                        {subtitle && (
                            <p className="text-base md:text-lg text-foreground mb-4 font-medium">{subtitle}</p>
                        )}
                        {text && (
                            <div
                                className="prose prose-sm max-w-none text-muted-foreground"
                                dangerouslySetInnerHTML={{ __html: text }}
                            />
                        )}
                        {ctaText && (
                            <Link href={ctaLink}>
                                <Button className="flex items-center gap-2 mt-8 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 py-3 px-8 rounded-full text-primary-foreground">
                                    <span>{ctaText}</span>
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        )}
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}