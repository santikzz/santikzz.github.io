import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectRow from "@/components/projects/project-row";

/** the project list with one large plate beside it. the plate shows the row under the pointer or the focus. */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
    const [active, setActive] = useState(0);

    return (
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-16">
            <ul className="border-t border-border lg:col-span-7">
                {projects.map((project, i) => (
                    <ProjectRow
                        key={project.slug}
                        project={project}
                        active={i === active}
                        onActivate={() => setActive(i)}
                    />
                ))}
            </ul>

            {/* the rows already link to the project, so the plate stays out of the tab order */}
            <Link
                href={`/projects/${projects[active].slug}`}
                aria-hidden
                tabIndex={-1}
                className="relative hidden aspect-16/10 overflow-hidden rounded-lg bg-muted ring-1 ring-border lg:sticky lg:top-28 lg:col-span-5 lg:block lg:self-start"
            >
                {projects.map((project, i) => (
                    <Image
                        key={project.slug}
                        src={project.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 480px, 1px"
                        style={{ objectPosition: project.imagePosition ?? "top" }}
                        // the new picture fades in on top, the old one leaves after it, so the ground never shows
                        className={cn(
                            "object-cover transition-opacity duration-200 ease-out",
                            i === active ? "z-10" : "opacity-0 delay-200",
                        )}
                    />
                ))}
            </Link>
        </div>
    );
}
