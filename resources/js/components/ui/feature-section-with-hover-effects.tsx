'use client';

import { cn } from "@/lib/utils";
import { 
    Terminal, 
    Zap, 
    DollarSign, 
    Cloud, 
    Route, 
    HelpCircle, 
    Settings, 
    Heart,
    Clipboard,
    Lock,
    FileText,
    Briefcase,
    Shield,
    MessageSquare,
    Database,
    FileCheck,
    Globe,
    CheckCircle2,
    type LucideIcon
} from "lucide-react";

interface Feature {
    title: string;
    description: string;
    icon?: string | React.ReactNode;
    index?: number;
}

interface FeaturesSectionWithHoverEffectsProps {
    features: Feature[];
}

// Icon mapping for string-based icon selection
const iconMap: Record<string, LucideIcon> = {
    'terminal': Terminal,
    'zap': Zap,
    'dollar': DollarSign,
    'cloud': Cloud,
    'route': Route,
    'help': HelpCircle,
    'settings': Settings,
    'heart': Heart,
    'clipboard': Clipboard,
    'lock': Lock,
    'file': FileText,
    'briefcase': Briefcase,
    'shield': Shield,
    'message': MessageSquare,
    'database': Database,
    'check': FileCheck,
    'globe': Globe,
    // Additional mappings for compatibility
    '📋': Clipboard,
    '🔒': Lock,
    '📄': FileText,
    '💼': Briefcase,
    '🛡️': Shield,
    '🌟': MessageSquare,
    '⚡': Zap,
    '📊': Database,
    '✅': FileCheck,
    '🌍': Globe,
    '⚙️': Settings,
    '❓': HelpCircle,
};

const FeatureItem = ({
    title,
    description,
    icon,
    index = 0,
}: {
    title: string;
    description: string;
    icon?: string | React.ReactNode;
    index: number;
}) => {
    // Render icon based on type
    let iconElement: React.ReactNode = null;
    
    if (typeof icon === 'string') {
        // Try exact match first, then lowercase
        const IconComponent = iconMap[icon] || iconMap[icon.toLowerCase()];
        if (IconComponent) {
            iconElement = <IconComponent className="h-6 w-6" />;
        } else if (icon.length === 1 || icon.match(/[\u{1F300}-\u{1F9FF}]/u)) {
            // If it's an emoji, show it as text
            iconElement = <span className="text-2xl">{icon}</span>;
        }
    } else if (icon) {
        iconElement = icon;
    }

    return (
        <div
            className={cn(
                "flex flex-col lg:border-r py-10 relative group/feature border-border/40",
                (index === 0 || index === 4) && "lg:border-l border-border/40",
                index < 4 && "lg:border-b border-border/40"
            )}
        >
            {/* Gradient overlay for top row */}
            {index < 4 && (
                <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
            )}
            {/* Gradient overlay for bottom row */}
            {index >= 4 && (
                <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
            )}

            {/* Icon */}
            <div className="mb-4 relative z-10 px-10 text-primary">
                {iconElement}
            </div>

            {/* Title with animated bar */}
            <div className="text-lg font-bold mb-2 relative z-10 px-10">
                <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-muted group-hover/feature:bg-primary transition-all duration-200 origin-center" />
                <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-foreground">
                    {title}
                </span>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground max-w-xs relative z-10 px-10">
                {description}
            </p>
        </div>
    );
};

export function FeaturesSectionWithHoverEffects({ features }: FeaturesSectionWithHoverEffectsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
            {features.map((feature, index) => (
                <FeatureItem 
                    key={feature.title || index} 
                    {...feature} 
                    index={index} 
                />
            ))}
        </div>
    );
}

