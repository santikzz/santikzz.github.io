import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

/** a ruled list of posts. the home page and /blog both show it. */
export function PostList({ posts }: { posts: PostMeta[] }) {
    return (
        <ul className="border-t border-border">
            {posts.map((post) => (
                <li key={post.slug}>
                    <Link
                        href={`/blog/${post.slug}`}
                        className="group grid gap-x-8 gap-y-1 border-b border-border py-5 sm:grid-cols-[8rem_1fr]"
                    >
                        <time dateTime={post.date} className="text-sm text-amber tabular-nums sm:pt-1">
                            {formatDate(post.date)}
                        </time>
                        <div>
                            <h3 className="text-lg leading-snug font-semibold decoration-1 underline-offset-4 group-hover:underline">
                                {post.title}
                            </h3>
                            {post.mock && (
                                <p className="mt-1 text-sm font-semibold text-amber">
                                    Mock post, not in the production build
                                </p>
                            )}
                            {post.summary && (
                                <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                                    {post.summary}
                                </p>
                            )}
                            {post.tags.length > 0 && (
                                <p className="mt-2 text-sm text-muted-foreground">{post.tags.join(", ")}</p>
                            )}
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

export default function SectionWriting({ posts }: { posts: PostMeta[] }) {
    return (
        <section className="bg-background">
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <h2 className="text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl">Engineering notes</h2>
                    <Link href="/blog" className="pill pill-line">
                        All posts
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
                <div className="mt-12">
                    <PostList posts={posts} />
                </div>
            </div>
        </section>
    );
}
