export type OpenSourceKind = "package" | "repo" | "skill";

export type OpenSourceItem = {
    name: string;
    /** npm for a published package, github for the rest */
    link: string;
    description: string;
    kind: OpenSourceKind;
    /** the main language of the repository */
    language: string;
};

// array order is display order inside each kind
export const openSource: OpenSourceItem[] = [
    {
        name: "sonus-js",
        link: "https://www.npmjs.com/package/sonus-js",
        description: "Synthesized UI sounds for React. One hook, no audio files, no dependencies.",
        kind: "package",
        language: "TypeScript",
    },
    {
        name: "@santikzz/dokploy-cli",
        link: "https://www.npmjs.com/package/@santikzz/dokploy-cli",
        description: "Unofficial CLI for Dokploy: deployment status, poll, logs, apps.",
        kind: "package",
        language: "TypeScript",
    },
    {
        name: "nexo",
        link: "https://github.com/santikzz/nexo",
        description: "Self-hosted desk for client work: tasks, time tracking, invoices and a client portal.",
        kind: "repo",
        language: "Laravel, React",
    },
    {
        name: "georef-api",
        link: "https://github.com/santikzz/georef-api",
        description: "Self-hosted mirror of the georef address API of Argentina, on PostgreSQL and PostGIS.",
        kind: "repo",
        language: "Rust",
    },
    {
        name: "eufylib",
        link: "https://github.com/santikzz/eufylib",
        description: "People, PINs and schedules of a eufy smart lock, as a library, a REST API or a CLI.",
        kind: "repo",
        language: "TypeScript",
    },
    {
        name: "pxtract",
        link: "https://github.com/santikzz/pxtract",
        description: "Extract commit author emails from the public repos of a GitHub user.",
        kind: "repo",
        language: "Python",
    },
    {
        name: "web-video",
        link: "https://github.com/santikzz/web-video",
        description: "Record scripted demo videos of a web app with Playwright, then compose them with Remotion.",
        kind: "skill",
        language: "JavaScript",
    },
    {
        name: "web-seo",
        link: "https://github.com/santikzz/web-seo-skill",
        description: "Claude Code skill that audits and fixes SEO for classic search and AI search.",
        kind: "skill",
        language: "Python",
    },
];
