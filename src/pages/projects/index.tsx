import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import PageHeader from "@/components/layout/page-header";
import ProjectIndex from "@/components/projects/project-index";
import Seo from "@/components/seo";

const groups = [
    {
        title: "Nebula Solutions",
        intro: "Client platforms and own products of the studio I co-founded. I lead the engineering.",
        items: projects.filter((project) => project.type !== "personal"),
        paper: true,
    },
    {
        title: "Personal projects",
        intro: "Products I design, build and run for myself.",
        items: projects.filter((project) => project.type === "personal"),
        paper: false,
    },
];

export default function ProjectsPage() {
    return (
        <>
            <Seo
                title="Work: client platforms, products and personal projects"
                description={`${projects.length} projects by Santiago Bugnón: SaaS platforms, AI agents, mobile apps and marketing sites, built with Laravel, React, Next.js and PostgreSQL for clients in Argentina, the US and Europe.`}
            />

            <PageHeader title="Work">
                Projects I built or worked on: platforms, products and marketing sites.
            </PageHeader>

            {groups.map((group) => (
                <section key={group.title} className={cn(group.paper && "paper")}>
                    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-8">
                        <h2 className="text-3xl leading-[1.1] font-bold tracking-tight md:text-4xl">{group.title}</h2>
                        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{group.intro}</p>
                        <div className="mt-8">
                            <ProjectIndex projects={group.items} />
                        </div>
                    </div>
                </section>
            ))}
        </>
    );
}
