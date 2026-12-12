import Head from "next/head";
import { projects, type ProjectType } from "@/data/projects";
import { cn } from "@/lib/utils";
import PageHeader from "@/components/layout/page-header";
import ProjectRow from "@/components/projects/project-row";

const groups: { type: ProjectType; title: string; intro: string; paper: boolean }[] = [
    {
        type: "client",
        title: "Client work",
        intro: "Platforms, products and marketing sites I built or worked on for clients.",
        paper: true,
    },
    {
        type: "personal",
        title: "Personal projects",
        intro: "Products I design, build and run for myself.",
        paper: false,
    },
];

export default function ProjectsPage() {
    return (
        <>
            <Head>
                <title>Work - Santiago Bugnón</title>
                <meta
                    name="description"
                    content="Projects I built or worked on: platforms, products and marketing sites."
                />
            </Head>

            <PageHeader title="Work">
                Projects I built or worked on: platforms, products and marketing sites.
            </PageHeader>

            {groups.map((group) => {
                const items = projects.filter((project) => project.type === group.type);
                return (
                    <section key={group.type} className={cn(group.paper && "paper")}>
                        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-8">
                            <h2 className="text-3xl leading-[1.1] font-bold tracking-tight md:text-4xl">
                                {group.title}
                            </h2>
                            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{group.intro}</p>
                            <ul className="mt-8 border-t border-border">
                                {items.map((project) => (
                                    <ProjectRow key={project.slug} project={project} />
                                ))}
                            </ul>
                        </div>
                    </section>
                );
            })}
        </>
    );
}
