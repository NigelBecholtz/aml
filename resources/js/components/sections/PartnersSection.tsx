interface PartnersSectionProps {
    content: Record<string, any>;
}

export default function PartnersSection({ content }: PartnersSectionProps) {
    const title = content.title || '';
    const description = content.description || '';
    const partners = content.partners || [];

    return (
        <section className="py-20 bg-background">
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
                    {partners.map((partner: any, index: number) => (
                        <div
                            key={index}
                            className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
                        >
                            {partner.logo && (
                                <div className="mb-4">
                                    <img
                                        src={partner.logo}
                                        alt={partner.name || 'Partner'}
                                        className="h-12 object-contain"
                                    />
                                </div>
                            )}
                            {partner.name && (
                                <h3 className="text-xl font-semibold text-foreground mb-2">
                                    {partner.name}
                                </h3>
                            )}
                            {partner.description && (
                                <p className="text-muted-foreground">
                                    {partner.description}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

