import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, AudioLines, Palette, TextCursorInput, Wrench, type LucideIcon } from "lucide-react";
import { GithubIcon, NpmIcon } from "@/components/icons";
import { openSource, type OpenSourceKind } from "@/data/open-source";
import { tools } from "@/data/tools";

const toolIcons: Record<string, LucideIcon> = {
    "schema-form/builder": TextCursorInput,
    sonus: AudioLines,
    "color-unifier": Palette,
};

const kinds: { kind: OpenSourceKind; title: string; note: string }[] = [
    { kind: "package", title: "Packages", note: "Published on npm" },
    { kind: "repo", title: "Repositories", note: "Apps and libraries on GitHub" },
    { kind: "skill", title: "Agent skills", note: "For Claude Code and other agents" },
];

const rowClass = "group flex items-center gap-4 py-4";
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

/** one kind of work: its name at the left, its rows at the right */
function Group({ title, note, children }: { title: string; note: string; children: ReactNode }) {
    return (
        <div className="grid gap-x-16 border-t border-border md:grid-cols-12">
            <div className="pt-5 md:col-span-3 md:pb-5">
                <h3 className="leading-snug font-semibold">{title}</h3>
                <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{note}</p>
            </div>
            <ul className="divide-y divide-border md:col-span-9">{children}</ul>
        </div>
    );
}

/** the open source ledger: live tools, packages, repositories and agent skills. the home page and /tools both show it. */
export default function ToolsLedger() {
    return (
        <div className="border-b border-border">
            <Group title="Tools" note="Live on this site">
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
            </Group>

            {kinds.map(({ kind, title, note }) => (
                <Group key={kind} title={title} note={note}>
                    {openSource
                        .filter((item) => item.kind === kind)
                        .map((item) => {
                            const onNpm = item.link.includes("npmjs.com");
                            const Icon = onNpm ? NpmIcon : GithubIcon;
                            return (
                                <li key={item.name}>
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`${item.name} on ${onNpm ? "npm" : "GitHub"}`}
                                        className={rowClass}
                                    >
                                        <Icon className={iconClass} />
                                        <RowText name={item.name} description={item.description} />
                                        <span className="hidden shrink-0 text-sm text-muted-foreground sm:block">
                                            {item.language}
                                        </span>
                                        <ArrowUpRight className={arrowClass} />
                                    </a>
                                </li>
                            );
                        })}
                </Group>
            ))}
        </div>
    );
}

export function SectionTools() {
    return (
        <section className="paper">
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
                <h2 className="text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl">Tools and open source</h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                    Live web tools, npm packages, repositories and agent skills I publish and maintain.
                </p>
                <div className="mt-12">
                    <ToolsLedger />
                </div>
            </div>
        </section>
    );
}
