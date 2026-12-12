import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectIndex from "@/components/projects/project-index";

const SHOWN = 6;

export default function SectionWork() {
    return (
        <section id="work" className="paper">
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <h2 className="text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl">Selected work</h2>
                        <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                            Client platforms and products from Nebula Solutions, the studio I co&#8209;founded, and
                            a few of my own.
                        </p>
                    </div>
                    <Link href="/projects" className="pill pill-line">
                        All {projects.length} projects
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                <div className="mt-12">
                    <ProjectIndex projects={projects.slice(0, SHOWN)} />
                </div>
            </div>
        </section>
    );
}
