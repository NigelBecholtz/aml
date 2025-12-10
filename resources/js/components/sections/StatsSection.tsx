'use client';

import { MoveDownLeft, MoveUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface StatsSectionProps {
    content: Record<string, any>;
}

export default function StatsSection({ content }: StatsSectionProps) {
    const badge = content.badge || '';
    const title = content.title || '';
    const description = content.description || content.text || '';
    const stats = content.stats || [];

    return (
        <div className="w-full py-20 lg:py-40">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="flex gap-4 flex-col items-start">
                        {badge && (
                            <div>
                                <Badge>{badge}</Badge>
                            </div>
                        )}
                        <div className="flex gap-2 flex-col">
                            {title && (
                                <h2 className="text-xl md:text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular text-left">
                                    {title}
                                </h2>
                            )}
                            {description && (
                                <p className="text-lg lg:max-w-sm leading-relaxed tracking-tight text-muted-foreground text-left">
                                    {description}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex justify-center items-center">
                        <div className="grid text-left grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 w-full gap-2">
                            {stats.map((stat: any, index: number) => {
                                const trend = stat.trend || 'up'; // 'up' or 'down'
                                const trendValue = stat.trendValue || '';
                                const TrendIcon = trend === 'down' ? MoveDownLeft : MoveUpRight;
                                const trendColor = trend === 'down' ? 'text-destructive' : 'text-primary';

                                return (
                                    <div
                                        key={index}
                                        className="flex gap-0 flex-col justify-between p-6 border rounded-md"
                                    >
                                        <TrendIcon className={`w-4 h-4 mb-10 ${trendColor}`} />
                                        <h2 className="text-4xl tracking-tighter max-w-xl text-left font-regular flex flex-row gap-4 items-end">
                                            {stat.value || ''}
                                            {trendValue && (
                                                <span className="text-muted-foreground text-sm tracking-normal">
                                                    {trendValue}
                                                </span>
                                            )}
                                        </h2>
                                        {stat.label && (
                                            <p className="text-base leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left">
                                                {stat.label}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
