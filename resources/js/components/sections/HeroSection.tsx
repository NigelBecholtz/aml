import HeroSectionComponent from '@/components/ui/hero-section';

interface HeroSectionProps {
    content: Record<string, any>;
}

export default function HeroSection({ content }: HeroSectionProps) {
    return <HeroSectionComponent content={content} />;
}

