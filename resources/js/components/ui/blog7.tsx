import { ArrowRight } from "lucide-react";
import { Link } from "@inertiajs/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

interface Post {
  id: string | number;
  title: string;
  summary: string;
  label?: string | null;
  author?: string | null;
  published?: string | null;
  url?: string | null;
  image?: string | null;
  slug?: string;
}

interface Blog7Props {
  tagline?: string;
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  posts: Post[];
}

const Blog7 = ({
  tagline = "Latest Updates",
  heading = "Blog Posts",
  description = "Discover the latest trends, tips, and best practices in modern web development. From UI components to design systems, stay updated with our expert insights.",
  buttonText = "View all articles",
  buttonUrl = "/blog",
  posts = [],
}: Blog7Props) => {
  const formatDate = (date: string | null | undefined) => {
    if (!date) return '';
    try {
      const d = new Date(date);
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return date;
    }
  };

  const getPostUrl = (post: Post) => {
    if (post.url) return post.url;
    if (post.slug) return `/blog/${post.slug}`;
    return `/blog/${post.id}`;
  };

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:gap-16">
          <div className="text-center max-w-3xl">
            {tagline && (
              <Badge variant="secondary" className="mb-6 rounded-3xl">
                {tagline}
              </Badge>
            )}
            {heading && (
              <h2 className="mb-3 text-pretty text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 lg:text-5xl text-foreground tracking-tighter">
                {heading}
              </h2>
            )}
            {description && (
              <p className="mb-8 text-muted-foreground md:text-base lg:text-lg">
                {description}
              </p>
            )}
            {buttonText && buttonUrl && (
              <Button variant="link" className="w-full sm:w-auto rounded-full" asChild>
                <Link href={buttonUrl}>
                  {buttonText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No blog posts available yet.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 w-full">
              {posts.map((post) => {
                const postUrl = getPostUrl(post);
                const imageUrl = post.image || '/images/AML_01-scaled.webp';
                
                return (
                  <Card 
                    key={post.id} 
                    className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden border-border/40 bg-background/95 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <Link
                        href={postUrl}
                        className="transition-opacity duration-200 hover:opacity-70 block"
                      >
                        <img
                          src={imageUrl}
                          alt={post.title}
                          className="h-full w-full object-cover object-center"
                        />
                      </Link>
                    </div>
                    <CardHeader>
                      {post.label && (
                        <Badge variant="outline" className="mb-2 w-fit rounded-full">
                          {post.label}
                        </Badge>
                      )}
                      <h3 className="text-lg font-semibold hover:underline md:text-xl text-foreground">
                        <Link href={postUrl}>
                          {post.title}
                        </Link>
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground line-clamp-3">{post.summary}</p>
                      {(post.author || post.published) && (
                        <div className="mt-4 text-sm text-muted-foreground">
                          {post.author && <span>{post.author}</span>}
                          {post.author && post.published && <span className="mx-2">•</span>}
                          {post.published && <span>{formatDate(post.published)}</span>}
                        </div>
                      )}
                    </CardContent>
                    <CardFooter>
                      <Link
                        href={postUrl}
                        className="flex items-center text-foreground hover:text-primary transition-colors group"
                      >
                        Read more
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export { Blog7 };

