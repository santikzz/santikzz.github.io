import Link from "next/link";
import { ArrowUpRight, AudioLines, Package, Palette, TextCursorInput, Wrench, type LucideIcon } from "lucide-react";
import { GithubIcon, NpmIcon } from "@/components/icons";
import { packages } from "@/data/packages";
import { tools } from "@/data/tools";

const toolIcons: Record<string, LucideIcon> = {
    "schema-form/builder": TextCursorInput,
    sonus: AudioLines,
    "color-unifier": Palette,
};

const sources = {
    npm: { label: "npm", Icon: NpmIcon },
    github: { label: "GitHub", Icon: GithubIcon },
    pypi: { label: "PyPI", Icon: Package },
};

const rowClass = "group flex items-center gap-4 border-b border-border py-4";
const iconClass = "size-5 shrink-0 text-muted-foreground";
const arrowClass =
    "size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground";

function RowText({ name, description }: { name: string; description: string }) {
    return (
        <div className="min-w-0 flex-1">
            <p className="leading-snug font-semibold break-words decoration-1 underline-offset-4 group-hover:underline">
                {name}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{description}</p>
        </div>
    );
}

/** the two ledgers: live tools and published packages. the home page and /tools both show it. */
export default function ToolsLedger() {
    return (
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            <div>
                <h3 className="text-sm font-semibold">Live tools</h3>
                <ul className="mt-4 border-t border-border">
                    {tools.map((tool) => {
                        const Icon = toolIcons[tool.slug] ?? Wrench;
                        return (
                            <li key={tool.slug}>
                                <Link href={`/tools/${tool.slug}`} className={rowClass}>
                                    <Icon className={iconClass} />
                                    <RowText name={tool.name} description={tool.description} />
                                    <ArrowUpRight className={arrowClass} />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div>
                <h3 className="text-sm font-semibold">Packages</h3>
                <ul className="mt-4 border-t border-border">
                    {packages.map((pkg) => {
                        const { label, Icon } = sources[pkg.source];
                        return (
                            <li key={pkg.name}>
                                <a
                                    href={pkg.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${pkg.name} on ${label}`}
                                    className={rowClass}
                                >
                                    <Icon className={iconClass} />
                                    <RowText name={pkg.name} description={pkg.description} />
                                    <ArrowUpRight className={arrowClass} />
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export function SectionTools() {
    return (
        <section className="paper">
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
                <h2 className="max-w-2xl text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-5xl">
                    Small tools and open source packages
                </h2>
                <div className="mt-12">
                    <ToolsLedger />
                </div>
            </div>
        </section>
    );
}
