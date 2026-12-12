import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectRow from "@/components/projects/project-row";

const SHOWN = 6;

export default function SectionWork() {
    return (
        <section id="work" className="paper">
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <h2 className="text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl">Selected work</h2>
                        <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
                            Client platforms and my own products.
                        </p>
                    </div>
                    <Link href="/projects" className="pill pill-line">
                        All {projects.length} projects
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                <ul className="mt-12 border-t border-border">
                    {projects.slice(0, SHOWN).map((project) => (
                        <ProjectRow key={project.slug} project={project} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
