import type { GetStaticProps } from "next";
import PageHeader from "@/components/layout/page-header";
import { PostList } from "@/components/index/section-writing";
import Seo from "@/components/seo";
import { getAllPosts, type PostMeta } from "@/lib/posts";

const description =
    "Architecture breakdowns, lessons from production, and the occasional opinion on how we build software.";

export const getStaticProps: GetStaticProps<{ posts: PostMeta[] }> = async () => ({
    props: { posts: getAllPosts() },
});

export default function Blog({ posts }: { posts: PostMeta[] }) {
    return (
        <>
            {/* an empty list is not worth a place in search results */}
            <Seo title="Writing" description={description} noindex={posts.length === 0} />

            <PageHeader title="Writing">{description}</PageHeader>

            <section className="paper">
                <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-8">
                    {posts.length > 0 ? (
                        <PostList posts={posts} />
                    ) : (
                        <div className="max-w-xl">
                            <h2 className="text-3xl font-bold tracking-tight">No posts yet.</h2>
                            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                                The first engineering notes are in progress. Until then, the work shows how I
                                build.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
