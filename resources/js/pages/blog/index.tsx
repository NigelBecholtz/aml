import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { Blog7 } from '@/components/ui/blog7';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface BlogPost {
    id: number;
    title: string;
    summary: string;
    category?: string | null;
    label?: string | null;
    author?: string | null;
    published_at?: string | null;
    image?: string | null;
    url?: string | null;
    slug?: string;
}

interface BlogIndexProps {
    posts: BlogPost[];
    categories: string[];
    filters: {
        search: string;
        category: string;
        sort: string;
    };
}

export default function BlogIndex({ posts, categories, filters: initialFilters }: BlogIndexProps) {
    const [search, setSearch] = useState(initialFilters.search || '');
    const [category, setCategory] = useState<string>(initialFilters.category || 'all');
    const [sort, setSort] = useState(initialFilters.sort || 'date_desc');

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (category && category !== 'all') params.set('category', category);
        if (sort && sort !== 'date_desc') params.set('sort', sort);

        router.get('/blog', Object.fromEntries(params), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setSearch('');
        setCategory('all');
        setSort('date_desc');
        router.get('/blog', {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (search !== initialFilters.search) {
                applyFilters();
            }
        }, 500); // Debounce search

        return () => clearTimeout(timeoutId);
    }, [search]);

    useEffect(() => {
        const currentCategory = category === 'all' ? '' : category;
        if (currentCategory !== (initialFilters.category || '') || sort !== initialFilters.sort) {
            applyFilters();
        }
    }, [category, sort]);

    const hasActiveFilters = search || (category && category !== 'all') || sort !== 'date_desc';

    return (
        <>
            <Head title="Blog - Immosurance" />
            <PublicLayout>
                <div className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container mx-auto px-4 md:px-6 lg:px-8">
                        {/* Header */}
                        <div className="text-center mb-12">
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tighter">
                                Blog
                            </h1>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Discover the latest trends, tips, and best practices in compliance and real estate. Stay updated with our expert insights and industry news.
                            </p>
                        </div>

                        {/* Filters */}
                        <div className="mb-12 space-y-4">
                            <div className="flex flex-col md:flex-row gap-4">
                                {/* Search */}
                                <div className="flex-1 relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        type="text"
                                        placeholder="Search blog posts..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-10 rounded-3xl"
                                    />
                                </div>

                                {/* Category Filter */}
                                <Select 
                                    value={category || 'all'} 
                                    onValueChange={(value) => setCategory(value)}
                                >
                                    <SelectTrigger className="w-full md:w-[200px] rounded-3xl">
                                        <SelectValue placeholder="All Categories" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Categories</SelectItem>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                {/* Sort */}
                                <Select value={sort} onValueChange={setSort}>
                                    <SelectTrigger className="w-full md:w-[200px] rounded-3xl">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="date_desc">Newest First</SelectItem>
                                        <SelectItem value="date_asc">Oldest First</SelectItem>
                                        <SelectItem value="title_asc">Title A-Z</SelectItem>
                                        <SelectItem value="title_desc">Title Z-A</SelectItem>
                                    </SelectContent>
                                </Select>

                                {/* Clear Filters */}
                                {hasActiveFilters && (
                                    <Button
                                        variant="outline"
                                        onClick={clearFilters}
                                        className="rounded-3xl"
                                    >
                                        <X className="h-4 w-4 mr-2" />
                                        Clear
                                    </Button>
                                )}
                            </div>

                            {/* Active Filters Display */}
                            {hasActiveFilters && (
                                <div className="flex flex-wrap gap-2 text-sm">
                                    {search && (
                                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                            Search: "{search}"
                                        </span>
                                    )}
                                    {category && category !== 'all' && (
                                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                            Category: {category}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Results */}
                        {posts.length === 0 ? (
                            <div className="text-center py-16">
                                <p className="text-muted-foreground text-lg mb-4">
                                    No blog posts found.
                                </p>
                                {hasActiveFilters && (
                                    <Button
                                        variant="outline"
                                        onClick={clearFilters}
                                        className="rounded-3xl"
                                    >
                                        Clear filters
                                    </Button>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className="mb-6 text-sm text-muted-foreground">
                                    Showing {posts.length} {posts.length === 1 ? 'post' : 'posts'}
                                </div>
                                <Blog7
                                    tagline=""
                                    heading=""
                                    description=""
                                    buttonText=""
                                    buttonUrl=""
                                    posts={posts.map(post => ({
                                        id: post.id,
                                        title: post.title,
                                        summary: post.summary,
                                        label: post.category || post.label,
                                        author: post.author,
                                        published: post.published_at,
                                        image: post.image,
                                        url: post.url,
                                        slug: post.slug,
                                    }))}
                                />
                            </>
                        )}
                    </div>
                </div>
            </PublicLayout>
        </>
    );
}
