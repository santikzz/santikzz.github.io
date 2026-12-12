import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectMeta from "@/components/projects/project-meta";

type Props = {
    project: Project;
    /** this row is the one on the plate of the project index */
    active: boolean;
    onActivate: () => void;
};

/** one compact line per project: what it is at the left, the outcome and the provenance at the right */
export default function ProjectRow({ project, active, onActivate }: Props) {
    return (
        <li>
            <Link
                href={`/projects/${project.slug}`}
                onPointerEnter={onActivate}
                onFocus={onActivate}
                className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-1 border-b border-border py-4 sm:grid-cols-[6rem_1fr_auto_auto] sm:gap-x-6 lg:grid-cols-[1fr_auto_auto]"
            >
                {/* from lg the plate of the index shows the picture */}
                <div className="relative row-span-2 aspect-16/10 overflow-hidden rounded-md bg-muted ring-1 ring-border sm:row-span-1 lg:hidden">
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
                    <p className="mt-0.5 text-sm leading-snug text-pretty text-muted-foreground">
                        {project.summary}
                    </p>
                </div>
                <div className="col-start-2 sm:col-start-3 sm:text-right lg:col-start-2">
                    {project.result && (
                        <p className="text-sm leading-snug font-medium tabular-nums">{project.result}</p>
                    )}
                    <ProjectMeta project={project} className="mt-0.5 sm:justify-end" />
                </div>
                <ArrowUpRight
                    className={cn(
                        "hidden size-4 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground sm:block",
                        active && "lg:translate-x-0.5 lg:-translate-y-0.5 lg:text-foreground",
                    )}
                />
            </Link>
        </li>
    );
}
