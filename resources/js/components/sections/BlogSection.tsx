'use client';

import { Blog7 } from '@/components/ui/blog7';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

interface BlogSectionProps {
    content: Record<string, any>;
}

interface BlogPost {
    id: number;
    title: string;
    summary: string;
    label?: string | null;
    category?: string | null;
    author?: string | null;
    published_at?: string | null;
    image?: string | null;
    url?: string | null;
    slug?: string;
    is_published: boolean;
}

export default function BlogSection({ content }: BlogSectionProps) {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const { props } = usePage();
    
    useEffect(() => {
        // Try to get from props first (if passed from controller)
        if (props.blogPosts && Array.isArray(props.blogPosts)) {
            const publishedPosts = props.blogPosts.filter((post: BlogPost) => post.is_published);
            setPosts(publishedPosts);
            return;
        }

        // Otherwise fetch from API
        fetch('/api/blog-posts')
            .then(res => res.json())
            .then(data => {
                const publishedPosts = (data.posts || data || []).filter((post: BlogPost) => post.is_published);
                setPosts(publishedPosts);
            })
            .catch(() => {
                // Silently fail if API is not available
                setPosts([]);
            });
    }, [props]);

    const tagline = content.tagline || content.badge || 'Latest Updates';
    const heading = content.heading || content.title || 'Blog Posts';
    const description = content.description || content.text || 'Discover the latest updates and insights from our team.';
    const buttonText = content.buttonText || content.ctaText || 'View all articles';
    const buttonUrl = content.buttonUrl || content.ctaLink || '/blog';
    const limit = content.limit ? parseInt(content.limit) : undefined;

    const displayPosts = limit ? posts.slice(0, limit) : posts;

    return (
        <Blog7
            tagline={tagline}
            heading={heading}
            description={description}
            buttonText={buttonText}
            buttonUrl={buttonUrl}
            posts={displayPosts.map(post => ({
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
    );
}

