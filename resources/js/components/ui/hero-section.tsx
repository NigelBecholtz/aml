'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, X, Menu } from 'lucide-react';

interface HeroSectionProps {
    content: Record<string, any>;
}

export default function HeroSection({ content }: HeroSectionProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    // Get content with defaults
    const backgroundImage = content.backgroundImage || content.background || '';
    const announcementText = content.announcementText || '';
    const announcementLink = content.announcementLink || '#';
    const announcementLinkText = content.announcementLinkText || 'Read more';
    const title = content.title || '';
    const description = content.description || content.subtitle || '';
    const primaryCtaText = content.primaryCtaText || content.ctaText || '';
    const primaryCtaLink = content.primaryCtaLink || content.ctaLink || '#';
    const secondaryCtaText = content.secondaryCtaText || '';
    const secondaryCtaLink = content.secondaryCtaLink || '#';

    // Close on ESC & click outside (mobile overlay)
    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === 'Escape') setMenuOpen(false);
        }

        function onClickOutside(e: MouseEvent) {
            if (!menuRef.current) return;
            if (menuRef.current.contains(e.target as Node)) return;
            setMenuOpen(false);
        }

        if (menuOpen) {
            document.addEventListener('keydown', onKey);
            document.addEventListener('click', onClickOutside);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('click', onClickOutside);
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const backgroundImageUrl = backgroundImage || '/images/kimmosurance-background.jpg';
    const backgroundStyle = {
        backgroundImage: `url('${backgroundImageUrl}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    };

    return (
        <section
            className="relative w-full text-sm pb-44 overflow-hidden"
        >
            {/* Background Image */}
            <div 
                className="absolute inset-0 opacity-60"
                style={backgroundStyle}
            />
            
            {/* Dark Overlay for readability */}
            <div className="absolute inset-0 bg-black/50" />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3" />
            
            {/* Content Container */}
            <div className="relative z-10">
            {/* Announcement Banner */}
            {announcementText && (
                <div className="flex items-center gap-2 border border-white/30 bg-white/10 hover:border-white/40 hover:bg-white/20 rounded-full w-max mx-auto px-4 py-2 mt-40 md:mt-32 backdrop-blur-sm transition-all">
                    <span className="text-white">{announcementText}</span>
                    {announcementLink && announcementLink !== '#' && (
                        <Link href={announcementLink} className="flex items-center gap-1 font-medium text-white hover:text-white/80 transition-colors">
                            <span>{announcementLinkText}</span>
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M3.959 9.5h11.083m0 0L9.501 3.958M15.042 9.5l-5.541 5.54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    )}
                </div>
            )}

            {/* Main Hero Content */}
            <div className={`${announcementText ? 'mt-8' : 'mt-40 md:mt-32'}`}>
                {title && (
                    <h1 className="text-4xl md:text-7xl font-medium max-w-[850px] text-center mx-auto text-white drop-shadow-lg">
                        {title}
                    </h1>
                )}
                {description && (
                    <p className="text-sm md:text-base mx-auto max-w-2xl text-center mt-6 max-md:px-2 text-white/90 drop-shadow-md">
                        {description}
                    </p>
                )}

                {/* CTA Buttons */}
                {(primaryCtaText || secondaryCtaText) && (
                    <div className="mx-auto w-full flex items-center justify-center gap-3 mt-8">
                        {primaryCtaText && (
                            <Link href={primaryCtaLink}>
                                <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white px-6 py-3 rounded-full font-medium transition shadow-lg shadow-primary/25">
                                    {primaryCtaText}
                                </Button>
                            </Link>
                        )}
                        {secondaryCtaText && (
                            <Link href={secondaryCtaLink}>
                                <Button variant="outline" size="lg" className="flex items-center gap-2 border border-slate-300 hover:bg-slate-200/30 rounded-full px-6 py-3">
                                    <span>{secondaryCtaText}</span>
                                    <svg width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                        <path d="M1.25.5 4.75 4l-3.5 3.5" stroke="currentColor" strokeOpacity=".4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Button>
                            </Link>
                        )}
                    </div>
                )}
            </div>
            </div>
        </section>
    );
}

