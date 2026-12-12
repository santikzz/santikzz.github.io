import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectMeta from "@/components/projects/project-meta";

/** one compact line per project. the home page and /projects both list with it. */
export default function ProjectRow({ project }: { project: Project }) {
    return (
        <li>
            <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-1 border-b border-border py-4 sm:grid-cols-[6rem_1fr_auto_auto] sm:gap-x-6"
            >
                <div className="relative row-span-2 aspect-16/10 overflow-hidden rounded-md bg-muted ring-1 ring-border sm:row-span-1">
                    <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="96px"
                        style={{ objectPosition: project.imagePosition ?? "top" }}
                        className="object-cover"
                    />
                </div>
                <div className="min-w-0">
                    <h3 className="leading-snug font-semibold decoration-1 underline-offset-4 group-hover:underline">
                        {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-snug text-muted-foreground sm:truncate">
                        {project.summary}
                    </p>
                </div>
                <ProjectMeta project={project} className="col-start-2 sm:col-start-3" />
                <ArrowUpRight className="hidden size-4 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground sm:block" />
            </Link>
        </li>
    );
}
