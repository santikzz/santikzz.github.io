import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import ProjectCarousel, { type CarouselItem } from "@/components/projects/project-carousel";
import ProjectMeta from "@/components/projects/project-meta";
import Seo, { absoluteUrl, personRef } from "@/components/seo";

function youtubeEmbedUrl(url: string) {
    const match = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/)([\w-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: projects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps<{ project: Project }> = async ({ params }) => {
    const project = projects.find((p) => p.slug === params?.slug);
    if (!project) return { notFound: true };
    return { props: { project } };
};

export default function ProjectDetailPage({ project }: { project: Project }) {
    const items: CarouselItem[] = [
        { type: "image", src: project.image },
        ...(project.images ?? []).map((src): CarouselItem => ({ type: "image", src })),
        ...(project.video ? [{ type: "video", src: project.video } as CarouselItem] : []),
    ];

    const url = absoluteUrl(`/projects/${project.slug}`);
    const image = absoluteUrl(project.image);

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${url}#project`,
                url,
                name: project.title,
                description: project.description,
                image,
                keywords: project.stack.join(", "),
                dateCreated: project.year,
                // a personal project is my own work. on the studio projects I am one of the people who built it.
                [project.type === "personal" ? "creator" : "contributor"]: personRef,
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Work", item: absoluteUrl("/projects") },
                    { "@type": "ListItem", position: 2, name: project.title },
                ],
            },
        ],
    };

    return (
        <>
            <Seo
                title={`${project.title}: ${project.summary.replace(/\.$/, "")}`}
                description={[
                    project.summary,
                    project.result && `${project.result}.`,
                    `Built with ${project.stack.join(", ")}.`,
                ]
                    .filter(Boolean)
                    .join(" ")}
                image={{ src: image, alt: `Screenshot of ${project.title}` }}
                jsonLd={jsonLd}
            />

            <section className="mx-auto max-w-4xl px-6 pt-36 pb-24 md:pt-44 md:pb-32 lg:px-8">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="size-4" />
                    All projects
                </Link>

                <ProjectMeta project={project} className="mt-8" />
                <h1 className="mt-3 text-4xl leading-[1.1] font-bold tracking-tight md:text-6xl">
                    {project.title}
                </h1>
                <p className="mt-4 text-sm text-muted-foreground">{project.stack.join(", ")}</p>

                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{project.summary}</p>
                {project.result && <p className="mt-2 font-medium tabular-nums">{project.result}</p>}

                <div className="mt-6">
                    <ProjectCarousel items={items} title={project.title} />
                </div>

                <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
                    <p>{project.description}</p>
                </div>

                {project.links && project.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                        {project.links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                {link.label}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                        ))}
                    </div>
                )}

                {project.youtube && (
                    <div className="mt-8 aspect-video bg-muted">
                        <iframe
                            src={youtubeEmbedUrl(project.youtube)}
                            title={`${project.title} video`}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                )}
            </section>
        </>
    );
}
