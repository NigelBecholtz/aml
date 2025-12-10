import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Blog7 } from '@/components/ui/blog7';

interface BlogPost {
    id: number;
    title: string;
    summary: string;
    content?: string | null;
    label?: string | null;
    author?: string | null;
    published_at?: string | null;
    image?: string | null;
    slug?: string;
}

interface BlogShowProps {
    post: BlogPost;
    relatedPosts: BlogPost[];
}

export default function BlogShow({ post, relatedPosts }: BlogShowProps) {
    const formatDate = (date: string | null | undefined) => {
        if (!date) return '';
        try {
            const d = new Date(date);
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        } catch {
            return date;
        }
    };

    return (
        <>
            <Head title={`${post.title} - Blog - Immosurance`} />
            <PublicLayout>
                <article className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container mx-auto px-4 md:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto">
                            {/* Back button */}
                            <Link href="/blog">
                                <Button variant="ghost" className="mb-8 rounded-3xl">
                                    <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                                    Back to Blog
                                </Button>
                            </Link>

                            {/* Header */}
                            <header className="mb-8">
                                {post.label && (
                                    <div className="mb-4">
                                        <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
                                            {post.label}
                                        </span>
                                    </div>
                                )}
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tighter">
                                    {post.title}
                                </h1>
                                <div className="flex items-center gap-4 text-muted-foreground">
                                    {post.author && (
                                        <div className="flex items-center gap-2">
                                            <User className="h-4 w-4" />
                                            <span>{post.author}</span>
                                        </div>
                                    )}
                                    {post.published_at && (
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>{formatDate(post.published_at)}</span>
                                        </div>
                                    )}
                                </div>
                            </header>

                            {/* Featured Image */}
                            {post.image && (
                                <div className="mb-8 rounded-2xl overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                            )}

                            {/* Summary */}
                            {post.summary && (
                                <div className="mb-8 p-6 bg-muted/50 rounded-2xl border border-border/40">
                                    <p className="text-lg text-muted-foreground leading-relaxed">
                                        {post.summary}
                                    </p>
                                </div>
                            )}

                            {/* Content */}
                            {post.content && (
                                <div
                                    className="prose prose-lg max-w-none dark:prose-invert mb-12"
                                    dangerouslySetInnerHTML={{ __html: post.content }}
                                />
                            )}

                            {/* Related Posts */}
                            {relatedPosts.length > 0 && (
                                <div className="mt-16 pt-12 border-t border-border">
                                    <h2 className="text-2xl font-bold text-foreground mb-8">
                                        Related Posts
                                    </h2>
                                    <Blog7
                                        tagline=""
                                        heading=""
                                        description=""
                                        buttonText=""
                                        buttonUrl=""
                                        posts={relatedPosts.map(relatedPost => ({
                                            id: relatedPost.id,
                                            title: relatedPost.title,
                                            summary: relatedPost.summary,
                                            label: relatedPost.label,
                                            author: relatedPost.author,
                                            published: relatedPost.published_at,
                                            image: relatedPost.image,
                                            slug: relatedPost.slug,
                                        }))}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </article>
            </PublicLayout>
        </>
    );
}

