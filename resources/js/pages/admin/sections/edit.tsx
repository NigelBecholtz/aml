import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Page {
    id: number;
    name: string;
}

interface Section {
    id?: number;
    page_id: number;
    slug: string;
    title: string | null;
    type: string;
    order: number;
    is_active: boolean;
}

interface SectionEditProps {
    section?: Section;
    page: Page;
    content?: Record<string, any>;
}

export default function SectionEdit({ section, page, content = {} }: SectionEditProps) {
    const [sectionType, setSectionType] = useState(section?.type || 'text');

    const { data, setData, post, put, processing, errors } = useForm({
        page_id: section?.page_id || page.id,
        title: section?.title || '',
        slug: section?.slug || '',
        type: section?.type || 'text',
        is_active: section?.is_active ?? true,
        order: section?.order || 0,
        content: content || {},
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (section?.id) {
            put(`/admin/sections/${section.id}`);
        } else {
            post('/admin/sections');
        }
    };

    const updateContent = (key: string, value: any) => {
        setData('content', {
            ...data.content,
            [key]: value,
        });
    };

    const renderContentEditor = () => {
        switch (sectionType) {
            case 'hero':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Background Image URL (optional)</Label>
                            <Input
                                value={data.content.backgroundImage || data.content.background || ''}
                                onChange={(e) => updateContent('backgroundImage', e.target.value)}
                                placeholder="https://images.unsplash.com/..."
                            />
                            <p className="mt-1 text-xs text-muted-foreground">
                                Optional custom background image. Default grid background will be used if empty.
                            </p>
                        </div>
                        <div>
                            <Label>Announcement Text (optional)</Label>
                            <Input
                                value={data.content.announcementText || ''}
                                onChange={(e) => updateContent('announcementText', e.target.value)}
                                placeholder="New announcement on your inbox"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label>Announcement Link</Label>
                                <Input
                                    value={data.content.announcementLink || ''}
                                    onChange={(e) => updateContent('announcementLink', e.target.value)}
                                    placeholder="#"
                                />
                            </div>
                            <div>
                                <Label>Announcement Link Text</Label>
                                <Input
                                    value={data.content.announcementLinkText || ''}
                                    onChange={(e) => updateContent('announcementLinkText', e.target.value)}
                                    placeholder="Read more"
                                />
                            </div>
                        </div>
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Build apps faster with ui components"
                            />
                        </div>
                        <div>
                            <Label>Description / Subtitle</Label>
                            <textarea
                                value={data.content.description || data.content.subtitle || ''}
                                onChange={(e) => {
                                    updateContent('description', e.target.value);
                                    updateContent('subtitle', e.target.value);
                                }}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="Build sleek, consistent UIs without wrestling with design systems..."
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label>Primary CTA Text</Label>
                                <Input
                                    value={data.content.primaryCtaText || data.content.ctaText || ''}
                                    onChange={(e) => {
                                        updateContent('primaryCtaText', e.target.value);
                                        updateContent('ctaText', e.target.value);
                                    }}
                                    placeholder="Get Started"
                                />
                            </div>
                            <div>
                                <Label>Primary CTA Link</Label>
                                <Input
                                    value={data.content.primaryCtaLink || data.content.ctaLink || ''}
                                    onChange={(e) => {
                                        updateContent('primaryCtaLink', e.target.value);
                                        updateContent('ctaLink', e.target.value);
                                    }}
                                    placeholder="/contact"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label>Secondary CTA Text (optional)</Label>
                                <Input
                                    value={data.content.secondaryCtaText || ''}
                                    onChange={(e) => updateContent('secondaryCtaText', e.target.value)}
                                    placeholder="Learn More"
                                />
                            </div>
                            <div>
                                <Label>Secondary CTA Link</Label>
                                <Input
                                    value={data.content.secondaryCtaLink || ''}
                                    onChange={(e) => updateContent('secondaryCtaLink', e.target.value)}
                                    placeholder="/platform"
                                />
                            </div>
                        </div>
                    </div>
                );
            case 'text':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Badge (optional - for special styling)</Label>
                            <Input
                                value={data.content.badge || ''}
                                onChange={(e) => updateContent('badge', e.target.value)}
                                placeholder="CEPI Member Advantage"
                            />
                            <p className="mt-1 text-xs text-muted-foreground">
                                Adding a badge will enable special gradient styling (like CEPI section)
                            </p>
                        </div>
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Section title"
                            />
                        </div>
                        <div>
                            <Label>Content</Label>
                            <textarea
                                value={data.content.text || data.content.content || ''}
                                onChange={(e) => {
                                    updateContent('text', e.target.value);
                                    updateContent('content', e.target.value);
                                }}
                                className="w-full min-h-[200px] px-3 py-2 border border-border rounded-md"
                                placeholder="HTML content"
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label>Logos (optional)</Label>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const logos = data.content.logos || [];
                                        const newLogos = [...logos, {
                                            url: '',
                                            alt: '',
                                            name: ''
                                        }];
                                        updateContent('logos', newLogos);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Logo
                                </Button>
                            </div>
                            <div className="space-y-3">
                                {(data.content.logos || []).map((logo: any, index: number) => (
                                    <Card key={index} className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <Label className="text-sm font-medium">Logo {index + 1}</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    const logos = data.content.logos || [];
                                                    const newLogos = logos.filter((_: any, i: number) => i !== index);
                                                    updateContent('logos', newLogos);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            <div>
                                                <Label className="text-xs">Logo URL</Label>
                                                <Input
                                                    value={logo.url || ''}
                                                    onChange={(e) => {
                                                        const logos = data.content.logos || [];
                                                        const newLogos = [...logos];
                                                        newLogos[index] = { ...logo, url: e.target.value };
                                                        updateContent('logos', newLogos);
                                                    }}
                                                    placeholder="/images/logo.png"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Alt Text</Label>
                                                    <Input
                                                        value={logo.alt || ''}
                                                        onChange={(e) => {
                                                            const logos = data.content.logos || [];
                                                            const newLogos = [...logos];
                                                            newLogos[index] = { ...logo, alt: e.target.value };
                                                            updateContent('logos', newLogos);
                                                        }}
                                                        placeholder="Company Name"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Name</Label>
                                                    <Input
                                                        value={logo.name || ''}
                                                        onChange={(e) => {
                                                            const logos = data.content.logos || [];
                                                            const newLogos = [...logos];
                                                            newLogos[index] = { ...logo, name: e.target.value };
                                                            updateContent('logos', newLogos);
                                                        }}
                                                        placeholder="Company Name"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                                {(!data.content.logos || data.content.logos.length === 0) && (
                                    <div className="text-center py-4 text-muted-foreground border border-dashed rounded-md">
                                        <p className="text-sm">No logos yet. Click "Add Logo" to get started.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label>CTA Text (optional)</Label>
                                <Input
                                    value={data.content.ctaText || ''}
                                    onChange={(e) => updateContent('ctaText', e.target.value)}
                                    placeholder="Contact Us"
                                />
                            </div>
                            <div>
                                <Label>CTA Link</Label>
                                <Input
                                    value={data.content.ctaLink || ''}
                                    onChange={(e) => updateContent('ctaLink', e.target.value)}
                                    placeholder="#contact"
                                />
                            </div>
                        </div>
                    </div>
                );
            case 'features':
                const features = data.content.features || [];
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Features section title"
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label>Features</Label>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const newFeatures = [...features, {
                                            title: '',
                                            description: '',
                                            icon: '',
                                            className: '',
                                            href: '',
                                            cta: '',
                                            backgroundImage: '',
                                            detailsTitle: '',
                                            detailsDescription: '',
                                            detailsItems: [],
                                            detailsImage: '',
                        detailsCtaText: '',
                        detailsCtaLink: ''
                                        }];
                                        updateContent('features', newFeatures);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Feature
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {features.map((feature: any, index: number) => (
                                    <Card key={index} className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <Label className="text-sm font-medium">Feature {index + 1}</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    const newFeatures = features.filter((_: any, i: number) => i !== index);
                                                    updateContent('features', newFeatures);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            <div>
                                                <Label className="text-xs">Title</Label>
                                                <Input
                                                    value={feature.title || ''}
                                                    onChange={(e) => {
                                                        const newFeatures = [...features];
                                                        newFeatures[index] = { ...feature, title: e.target.value };
                                                        updateContent('features', newFeatures);
                                                    }}
                                                    placeholder="Guidance"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Description</Label>
                                                <textarea
                                                    value={feature.description || ''}
                                                    onChange={(e) => {
                                                        const newFeatures = [...features];
                                                        newFeatures[index] = { ...feature, description: e.target.value };
                                                        updateContent('features', newFeatures);
                                                    }}
                                                    placeholder="Proven processes guide you through the client registration..."
                                                    className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md mt-1"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Icon (emoji or: clipboard, lock, file, briefcase, shield, message, zap, terminal, dollar, cloud, route, help, settings, heart, database, check, globe)</Label>
                                                    <Input
                                                        value={feature.icon || feature.iconName || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, icon: e.target.value, iconName: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="📋 or clipboard"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Grid Class (e.g., lg:col-span-2 lg:row-span-2)</Label>
                                                    <Input
                                                        value={feature.className || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, className: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="lg:col-span-2"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Link/URL</Label>
                                                    <Input
                                                        value={feature.href || feature.link || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, href: e.target.value, link: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="/platform"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">CTA Text</Label>
                                                    <Input
                                                        value={feature.cta || feature.ctaText || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, cta: e.target.value, ctaText: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="Learn more"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <Label className="text-xs">Background Image URL (optional)</Label>
                                                <Input
                                                    value={feature.backgroundImage || feature.imageUrl || ''}
                                                    onChange={(e) => {
                                                        const newFeatures = [...features];
                                                        newFeatures[index] = { ...feature, backgroundImage: e.target.value, imageUrl: e.target.value };
                                                        updateContent('features', newFeatures);
                                                    }}
                                                    placeholder="https://images.unsplash.com/..."
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Popup Title</Label>
                                                    <Input
                                                        value={feature.detailsTitle || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, detailsTitle: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="Deep dive"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Popup CTA Text</Label>
                                                    <Input
                                                        value={feature.detailsCtaText || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, detailsCtaText: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="Explore feature"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <Label className="text-xs">Popup Description</Label>
                                                <textarea
                                                    value={feature.detailsDescription || ''}
                                                    onChange={(e) => {
                                                        const newFeatures = [...features];
                                                        newFeatures[index] = { ...feature, detailsDescription: e.target.value };
                                                        updateContent('features', newFeatures);
                                                    }}
                                                    placeholder="Extended context shown inside the popup..."
                                                    className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Popup Highlights (one per line)</Label>
                                                <textarea
                                                    value={(feature.detailsItems || feature.details || []).join('\n')}
                                                    onChange={(e) => {
                                                        const details = e.target.value
                                                            .split('\n')
                                                            .map((item) => item.trim())
                                                            .filter((item) => item.length > 0);
                                                        const newFeatures = [...features];
                                                        newFeatures[index] = { ...feature, detailsItems: details, details: details };
                                                        updateContent('features', newFeatures);
                                                    }}
                                                    placeholder={'Automated document workflows\nLocalized guidance\nAudit-ready exports'}
                                                    className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md mt-1"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Popup Image URL (optional)</Label>
                                                    <Input
                                                        value={feature.detailsImage || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, detailsImage: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="https://images.unsplash.com/..."
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Popup CTA Link</Label>
                                                    <Input
                                                        value={feature.detailsCtaLink || ''}
                                                        onChange={(e) => {
                                                            const newFeatures = [...features];
                                                            newFeatures[index] = { ...feature, detailsCtaLink: e.target.value };
                                                            updateContent('features', newFeatures);
                                                        }}
                                                        placeholder="/platform"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                                {features.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground border border-dashed rounded-md">
                                        <p className="text-sm">No features yet. Click "Add Feature" to get started.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'stats':
                const stats = data.content.stats || [];
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Badge Text</Label>
                            <Input
                                value={data.content.badge || ''}
                                onChange={(e) => updateContent('badge', e.target.value)}
                                placeholder="Platform"
                            />
                        </div>
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="This is the start of something new"
                            />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <textarea
                                value={data.content.description || data.content.text || ''}
                                onChange={(e) => updateContent('description', e.target.value)}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="Managing a small business today is already tough..."
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label>Stats</Label>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const newStats = [...stats, {
                                            value: '',
                                            label: '',
                                            trend: 'up',
                                            trendValue: ''
                                        }];
                                        updateContent('stats', newStats);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Stat
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {stats.map((stat: any, index: number) => (
                                    <Card key={index} className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <Label className="text-sm font-medium">Stat {index + 1}</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    const newStats = stats.filter((_: any, i: number) => i !== index);
                                                    updateContent('stats', newStats);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Value</Label>
                                                    <Input
                                                        value={stat.value || ''}
                                                        onChange={(e) => {
                                                            const newStats = [...stats];
                                                            newStats[index] = { ...stat, value: e.target.value };
                                                            updateContent('stats', newStats);
                                                        }}
                                                        placeholder="500.000"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Label</Label>
                                                    <Input
                                                        value={stat.label || ''}
                                                        onChange={(e) => {
                                                            const newStats = [...stats];
                                                            newStats[index] = { ...stat, label: e.target.value };
                                                            updateContent('stats', newStats);
                                                        }}
                                                        placeholder="Monthly active users"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Trend (up/down)</Label>
                                                    <Input
                                                        value={stat.trend || 'up'}
                                                        onChange={(e) => {
                                                            const newStats = [...stats];
                                                            newStats[index] = { ...stat, trend: e.target.value };
                                                            updateContent('stats', newStats);
                                                        }}
                                                        placeholder="up"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Trend Value</Label>
                                                    <Input
                                                        value={stat.trendValue || ''}
                                                        onChange={(e) => {
                                                            const newStats = [...stats];
                                                            newStats[index] = { ...stat, trendValue: e.target.value };
                                                            updateContent('stats', newStats);
                                                        }}
                                                        placeholder="+20.1%"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                                {stats.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground border border-dashed rounded-md">
                                        <p className="text-sm">No stats yet. Click "Add Stat" to get started.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'cta':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="CTA title"
                            />
                        </div>
                        <div>
                            <Label>Text/Description</Label>
                            <textarea
                                value={data.content.text || data.content.description || ''}
                                onChange={(e) => updateContent('text', e.target.value)}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="CTA description"
                            />
                        </div>
                        <div>
                            <Label>CTA Button Text</Label>
                            <Input
                                value={data.content.ctaText || ''}
                                onChange={(e) => updateContent('ctaText', e.target.value)}
                                placeholder="Button text"
                            />
                        </div>
                        <div>
                            <Label>CTA Link</Label>
                            <Input
                                value={data.content.ctaLink || ''}
                                onChange={(e) => updateContent('ctaLink', e.target.value)}
                                placeholder="/contact"
                            />
                        </div>
                    </div>
                );
            case 'about':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Badge (optional - enables special gradient styling)</Label>
                            <Input
                                value={data.content.badge || ''}
                                onChange={(e) => updateContent('badge', e.target.value)}
                                placeholder="About the Platform"
                            />
                            <p className="mt-1 text-xs text-muted-foreground">
                                Adding a badge will enable special gradient styling (centered layout with gradient background)
                            </p>
                        </div>
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="What we do?"
                            />
                        </div>
                        <div>
                            <Label>Subtitle/Description</Label>
                            <Input
                                value={data.content.subtitle || data.content.description || ''}
                                onChange={(e) => {
                                    updateContent('subtitle', e.target.value);
                                    updateContent('description', e.target.value);
                                }}
                                placeholder="COMPLIANCE MADE EASY FOR REAL ESTATE TRANSACTIONS"
                            />
                        </div>
                        <div>
                            <Label>Text Content (HTML)</Label>
                            <textarea
                                value={data.content.text || data.content.content || ''}
                                onChange={(e) => {
                                    updateContent('text', e.target.value);
                                    updateContent('content', e.target.value);
                                }}
                                className="w-full min-h-[200px] px-3 py-2 border border-border rounded-md"
                                placeholder="<p>Immosurance helps you build faster by transforming your design vision into fully functional, production-ready compliance solutions.</p>"
                            />
                        </div>
                        <div>
                            <Label>Image URL (optional - only used if no badge)</Label>
                            <Input
                                value={data.content.imageUrl || ''}
                                onChange={(e) => updateContent('imageUrl', e.target.value)}
                                placeholder="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?q=80&w=451&h=451&auto=format&fit=crop"
                            />
                        </div>
                        <div>
                            <Label>CTA Button Text</Label>
                            <Input
                                value={data.content.ctaText || ''}
                                onChange={(e) => updateContent('ctaText', e.target.value)}
                                placeholder="Read more"
                            />
                        </div>
                        <div>
                            <Label>CTA Link</Label>
                            <Input
                                value={data.content.ctaLink || ''}
                                onChange={(e) => updateContent('ctaLink', e.target.value)}
                                placeholder="/platform"
                            />
                        </div>
                    </div>
                );
            case 'contact':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Get In Touch"
                            />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <textarea
                                value={data.content.description || ''}
                                onChange={(e) => updateContent('description', e.target.value)}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="Our customer service and support are available:"
                            />
                        </div>
                        <div>
                            <Label>Office Hours</Label>
                            <textarea
                                value={data.content.hours || ''}
                                onChange={(e) => updateContent('hours', e.target.value)}
                                className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md"
                                placeholder="Mon-Friday: 9:00 – 17:30 CET&#10;Saturday-Sunday: closed"
                            />
                        </div>
                        <div>
                            <Label>Corporate Email</Label>
                            <Input
                                type="email"
                                value={data.content.corporateEmail || ''}
                                onChange={(e) => updateContent('corporateEmail', e.target.value)}
                                placeholder="info@teknosurance.com"
                            />
                        </div>
                        <div>
                            <Label>AML Solution Email</Label>
                            <Input
                                type="email"
                                value={data.content.email || ''}
                                onChange={(e) => updateContent('email', e.target.value)}
                                placeholder="info@immosurance.net"
                            />
                        </div>
                        <div>
                            <Label>Phone/WhatsApp Number</Label>
                            <Input
                                value={data.content.phone || ''}
                                onChange={(e) => updateContent('phone', e.target.value)}
                                placeholder="+34 952 770 306"
                            />
                        </div>
                        <div>
                            <Label>WhatsApp Emergency Message</Label>
                            <Input
                                value={data.content.whatsappMessage || ''}
                                onChange={(e) => updateContent('whatsappMessage', e.target.value)}
                                placeholder="For emergency assistance 7/7 days: message via WhatsApp"
                            />
                        </div>
                        <div>
                            <Label>Address</Label>
                            <Input
                                value={data.content.address || ''}
                                onChange={(e) => updateContent('address', e.target.value)}
                                placeholder="Marbella, Spain"
                            />
                        </div>
                    </div>
                );
            case 'partners':
                const partners = data.content.partners || [];
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Partners section title"
                            />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <textarea
                                value={data.content.description || ''}
                                onChange={(e) => updateContent('description', e.target.value)}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="Partners description"
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label>Partners</Label>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const newPartners = [...partners, {
                                            name: '',
                                            logo: '',
                                            description: ''
                                        }];
                                        updateContent('partners', newPartners);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Partner
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {partners.map((partner: any, index: number) => (
                                    <Card key={index} className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <Label className="text-sm font-medium">Partner {index + 1}</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    const newPartners = partners.filter((_: any, i: number) => i !== index);
                                                    updateContent('partners', newPartners);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            <div>
                                                <Label className="text-xs">Name</Label>
                                                <Input
                                                    value={partner.name || ''}
                                                    onChange={(e) => {
                                                        const newPartners = [...partners];
                                                        newPartners[index] = { ...partner, name: e.target.value };
                                                        updateContent('partners', newPartners);
                                                    }}
                                                    placeholder="Partner Name"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Logo URL</Label>
                                                <Input
                                                    value={partner.logo || ''}
                                                    onChange={(e) => {
                                                        const newPartners = [...partners];
                                                        newPartners[index] = { ...partner, logo: e.target.value };
                                                        updateContent('partners', newPartners);
                                                    }}
                                                    placeholder="https://example.com/logo.png"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Description</Label>
                                                <textarea
                                                    value={partner.description || ''}
                                                    onChange={(e) => {
                                                        const newPartners = [...partners];
                                                        newPartners[index] = { ...partner, description: e.target.value };
                                                        updateContent('partners', newPartners);
                                                    }}
                                                    placeholder="Partner description"
                                                    className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md mt-1"
                                                />
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                                {partners.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground border border-dashed rounded-md">
                                        <p className="text-sm">No partners yet. Click "Add Partner" to get started.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'pricing':
                const pricingPlans = data.content.pricingPlans || [];
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Pricing section title"
                            />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <textarea
                                value={data.content.description || ''}
                                onChange={(e) => updateContent('description', e.target.value)}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="Pricing description"
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label>Pricing Plans</Label>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const newPlans = [...pricingPlans, {
                                            name: '',
                                            price: '',
                                            priceUnit: '/month',
                                            description: '',
                                            features: [],
                                            ctaText: 'Get Started',
                                            ctaLink: '#',
                                            featured: false
                                        }];
                                        updateContent('pricingPlans', newPlans);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Plan
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {pricingPlans.map((plan: any, index: number) => (
                                    <Card key={index} className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <Label className="text-sm font-medium">Plan {index + 1}</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    const newPlans = pricingPlans.filter((_: any, i: number) => i !== index);
                                                    updateContent('pricingPlans', newPlans);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Plan Name</Label>
                                                    <Input
                                                        value={plan.name || ''}
                                                        onChange={(e) => {
                                                            const newPlans = [...pricingPlans];
                                                            newPlans[index] = { ...plan, name: e.target.value };
                                                            updateContent('pricingPlans', newPlans);
                                                        }}
                                                        placeholder="Basic Plan"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div className="flex items-center space-x-2 pt-7">
                                                    <Checkbox
                                                        checked={plan.featured || false}
                                                        onCheckedChange={(checked) => {
                                                            const newPlans = [...pricingPlans];
                                                            newPlans[index] = { ...plan, featured: checked as boolean };
                                                            updateContent('pricingPlans', newPlans);
                                                        }}
                                                    />
                                                    <Label className="text-xs">Featured</Label>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">Price</Label>
                                                    <Input
                                                        value={plan.price || ''}
                                                        onChange={(e) => {
                                                            const newPlans = [...pricingPlans];
                                                            newPlans[index] = { ...plan, price: e.target.value };
                                                            updateContent('pricingPlans', newPlans);
                                                        }}
                                                        placeholder="€99"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Price Unit</Label>
                                                    <Input
                                                        value={plan.priceUnit || ''}
                                                        onChange={(e) => {
                                                            const newPlans = [...pricingPlans];
                                                            newPlans[index] = { ...plan, priceUnit: e.target.value };
                                                            updateContent('pricingPlans', newPlans);
                                                        }}
                                                        placeholder="/month"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <Label className="text-xs">Description</Label>
                                                <textarea
                                                    value={plan.description || ''}
                                                    onChange={(e) => {
                                                        const newPlans = [...pricingPlans];
                                                        newPlans[index] = { ...plan, description: e.target.value };
                                                        updateContent('pricingPlans', newPlans);
                                                    }}
                                                    placeholder="Plan description"
                                                    className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Features (comma-separated)</Label>
                                                <Input
                                                    value={Array.isArray(plan.features) ? plan.features.join(', ') : plan.features || ''}
                                                    onChange={(e) => {
                                                        const newPlans = [...pricingPlans];
                                                        const features = e.target.value.split(',').map(f => f.trim()).filter(f => f);
                                                        newPlans[index] = { ...plan, features };
                                                        updateContent('pricingPlans', newPlans);
                                                    }}
                                                    placeholder="Feature 1, Feature 2, Feature 3"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label className="text-xs">CTA Text</Label>
                                                    <Input
                                                        value={plan.ctaText || ''}
                                                        onChange={(e) => {
                                                            const newPlans = [...pricingPlans];
                                                            newPlans[index] = { ...plan, ctaText: e.target.value };
                                                            updateContent('pricingPlans', newPlans);
                                                        }}
                                                        placeholder="Get Started"
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">CTA Link</Label>
                                                    <Input
                                                        value={plan.ctaLink || ''}
                                                        onChange={(e) => {
                                                            const newPlans = [...pricingPlans];
                                                            newPlans[index] = { ...plan, ctaLink: e.target.value };
                                                            updateContent('pricingPlans', newPlans);
                                                        }}
                                                        placeholder="/contact"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                                {pricingPlans.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground border border-dashed rounded-md">
                                        <p className="text-sm">No pricing plans yet. Click "Add Plan" to get started.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'gallery':
                const galleryItems = data.content.items || [];
                return (
                    <div className="space-y-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                value={data.content.title || ''}
                                onChange={(e) => updateContent('title', e.target.value)}
                                placeholder="Platform Screenshots"
                            />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <textarea
                                value={data.content.description || ''}
                                onChange={(e) => updateContent('description', e.target.value)}
                                className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md"
                                placeholder="Explore the AML platform interface and see how it streamlines compliance management..."
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label>Gallery Items</Label>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const newItems = [...galleryItems, {
                                            id: `aml-${Date.now()}`,
                                            title: '',
                                            description: '',
                                            image: ''
                                        }];
                                        updateContent('items', newItems);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Item
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {galleryItems.map((item: any, index: number) => (
                                    <Card key={index} className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <Label className="text-sm font-medium">Item {index + 1}</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    const newItems = galleryItems.filter((_: any, i: number) => i !== index);
                                                    updateContent('items', newItems);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            <div>
                                                <Label className="text-xs">ID</Label>
                                                <Input
                                                    value={item.id || ''}
                                                    onChange={(e) => {
                                                        const newItems = [...galleryItems];
                                                        newItems[index] = { ...item, id: e.target.value };
                                                        updateContent('items', newItems);
                                                    }}
                                                    placeholder="aml-01"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Title</Label>
                                                <Input
                                                    value={item.title || ''}
                                                    onChange={(e) => {
                                                        const newItems = [...galleryItems];
                                                        newItems[index] = { ...item, title: e.target.value };
                                                        updateContent('items', newItems);
                                                    }}
                                                    placeholder="Dashboard Overview"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Description</Label>
                                                <textarea
                                                    value={item.description || ''}
                                                    onChange={(e) => {
                                                        const newItems = [...galleryItems];
                                                        newItems[index] = { ...item, description: e.target.value };
                                                        updateContent('items', newItems);
                                                    }}
                                                    placeholder="Get a comprehensive view of your compliance dashboard..."
                                                    className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">Image Path</Label>
                                                <Input
                                                    value={item.image || ''}
                                                    onChange={(e) => {
                                                        const newItems = [...galleryItems];
                                                        newItems[index] = { ...item, image: e.target.value };
                                                        updateContent('items', newItems);
                                                    }}
                                                    placeholder="/images/AML_01-scaled.webp"
                                                    className="mt-1"
                                                />
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    Path from /images/ directory
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                                {galleryItems.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground border border-dashed rounded-md">
                                        <p className="text-sm">No gallery items yet. Click "Add Item" to get started.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div>
                        <Label>Content (JSON)</Label>
                        <textarea
                            value={JSON.stringify(data.content, null, 2)}
                            onChange={(e) => {
                                try {
                                    setData('content', JSON.parse(e.target.value));
                                } catch {
                                    // Invalid JSON
                                }
                            }}
                            className="w-full min-h-[300px] px-3 py-2 border border-border rounded-md font-mono text-sm"
                        />
                    </div>
                );
        }
    };

    return (
        <AdminLayout>
            <Head title={section ? 'Edit Section' : 'Create Section'} />
            <div className="max-w-4xl">
                <div className="mb-6">
                    <a
                        href={`/admin/sections?page_id=${page.id}`}
                        className="text-sm text-muted-foreground hover:text-foreground mb-2 inline-block"
                    >
                        ← Back to Sections
                    </a>
                    <h1 className="text-3xl font-bold text-foreground">
                        {section ? 'Edit Section' : 'Create Section'}
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Section Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className="mt-1"
                                />
                                {errors.title && (
                                    <p className="mt-1 text-sm text-destructive">{errors.title}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    id="slug"
                                    value={data.slug}
                                    onChange={(e) => setData('slug', e.target.value)}
                                    className="mt-1"
                                    required
                                />
                                {errors.slug && (
                                    <p className="mt-1 text-sm text-destructive">{errors.slug}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="type">Type</Label>
                                <Select
                                    value={sectionType}
                                    onValueChange={(value) => {
                                        setSectionType(value);
                                        setData('type', value);
                                    }}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="hero">Hero</SelectItem>
                                        <SelectItem value="text">Text</SelectItem>
                                        <SelectItem value="about">About</SelectItem>
                                        <SelectItem value="features">Features</SelectItem>
                                        <SelectItem value="stats">Stats</SelectItem>
                                        <SelectItem value="cta">Call to Action</SelectItem>
                                        <SelectItem value="contact">Contact</SelectItem>
                                        <SelectItem value="partners">Partners</SelectItem>
                                        <SelectItem value="pricing">Pricing</SelectItem>
                                        <SelectItem value="image">Image</SelectItem>
                                        <SelectItem value="gallery">Gallery</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.type && (
                                    <p className="mt-1 text-sm text-destructive">{errors.type}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="order">Order</Label>
                                <Input
                                    id="order"
                                    type="number"
                                    value={data.order}
                                    onChange={(e) => setData('order', parseInt(e.target.value))}
                                    className="mt-1"
                                />
                                {errors.order && (
                                    <p className="mt-1 text-sm text-destructive">{errors.order}</p>
                                )}
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) =>
                                        setData('is_active', checked as boolean)
                                    }
                                />
                                <Label htmlFor="is_active">Active</Label>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Content</CardTitle>
                        </CardHeader>
                        <CardContent>{renderContentEditor()}</CardContent>
                    </Card>

                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing}>
                            {section ? 'Update' : 'Create'}
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => window.history.back()}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}

