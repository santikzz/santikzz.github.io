import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPost, type PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

type Props = { meta: PostMeta; html: string };

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: getAllPosts().map((post) => ({ params: { slug: post.slug } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => ({
    props: getPost(String(params?.slug)),
});

export default function PostPage({ meta, html }: Props) {
    return (
        <>
            <Head>
                <title>{`${meta.title} - Santiago Bugnón`}</title>
                {meta.summary && <meta name="description" content={meta.summary} />}
            </Head>

            <article className="paper min-h-svh">
                <div className="mx-auto max-w-3xl px-6 pt-40 pb-24 md:pt-48 md:pb-32">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        All posts
                    </Link>

                    <h1 className="mt-8 text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-6xl">
                        {meta.title}
                    </h1>
                    <p className="mt-6 text-sm text-muted-foreground">
                        <time dateTime={meta.date} className="text-amber">
                            {formatDate(meta.date)}
                        </time>
                        {meta.tags.length > 0 && <span> · {meta.tags.join(", ")}</span>}
                    </p>

                    {/* the markdown comes from this repository, so it is trusted */}
                    <div className="post-body mt-12" dangerouslySetInnerHTML={{ __html: html }} />
                </div>
            </article>
        </>
    );
}
