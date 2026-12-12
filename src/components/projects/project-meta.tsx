import type { Project, ProjectType } from "@/data/projects";
import { cn } from "@/lib/utils";
import CountryFlag from "@/components/projects/country-flag";

const projectTypeLabels: Record<ProjectType, string> = {
    client: "Client",
    product: "Nebula product",
    personal: "Personal",
};

/** the provenance of a project: who it was for, where and when */
export default function ProjectMeta({ project, className }: { project: Project; className?: string }) {
    return (
        <p className={cn("flex items-center gap-2 text-sm text-muted-foreground tabular-nums", className)}>
            <span>
                {projectTypeLabels[project.type]}
                {project.nda && ", under NDA"}
            </span>
            <span aria-hidden>·</span>
            <CountryFlag code={project.country} />
            {project.year && (
                <>
                    <span aria-hidden>·</span>
                    <span className="text-amber">{project.year}</span>
                </>
            )}
        </p>
    );
}
