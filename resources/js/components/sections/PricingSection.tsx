interface PricingSectionProps {
    content: Record<string, any>;
}

export default function PricingSection({ content }: PricingSectionProps) {
    const title = content.title || '';
    const description = content.description || '';
    const pricingPlans = content.pricingPlans || [];

    return (
        <section className="py-20 bg-card">
            <div className="container mx-auto px-4">
                {title && (
                    <h2 className="text-4xl font-bold text-center text-foreground mb-4">
                        {title}
                    </h2>
                )}
                {description && (
                    <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
                        {description}
                    </p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {pricingPlans.map((plan: any, index: number) => (
                        <div
                            key={index}
                            className={`bg-background p-8 rounded-lg border-2 ${
                                plan.featured
                                    ? 'border-primary shadow-lg scale-105'
                                    : 'border-border'
                            } hover:shadow-lg transition-shadow`}
                        >
                            {plan.featured && (
                                <div className="bg-primary text-primary-foreground text-center py-2 rounded-t-lg -mx-8 -mt-8 mb-4">
                                    <span className="font-semibold">Featured</span>
                                </div>
                            )}
                            {plan.name && (
                                <h3 className="text-2xl font-bold text-foreground mb-2">
                                    {plan.name}
                                </h3>
                            )}
                            {plan.price && (
                                <div className="mb-4">
                                    <span className="text-4xl font-bold text-primary">
                                        {plan.price}
                                    </span>
                                    {plan.priceUnit && (
                                        <span className="text-muted-foreground">
                                            {' '}{plan.priceUnit}
                                        </span>
                                    )}
                                </div>
                            )}
                            {plan.description && (
                                <p className="text-muted-foreground mb-6">
                                    {plan.description}
                                </p>
                            )}
                            {plan.features && (
                                <ul className="space-y-3 mb-6">
                                    {plan.features.map((feature: string, idx: number) => (
                                        <li key={idx} className="flex items-start">
                                            <span className="text-primary mr-2">✓</span>
                                            <span className="text-foreground">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {plan.ctaText && (
                                <a
                                    href={plan.ctaLink || '#'}
                                    className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                                        plan.featured
                                            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                    }`}
                                >
                                    {plan.ctaText}
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

