import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { bundledLanguages, createHighlighter, type BundledLanguage } from "shiki";

export type PostMeta = {
    slug: string;
    title: string;
    date: string;
    summary: string;
    tags: string[];
    /** a placeholder post for layout preview. production builds leave it out. */
    mock: boolean;
};

const dir = path.join(process.cwd(), "content/posts");

// files that start with "_" are drafts and templates
function postFiles() {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir).filter((file) => file.endsWith(".md") && !file.startsWith("_"));
}

function readPost(file: string) {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    let parsed;
    try {
        // the empty options turn off the gray-matter cache, which hides a parse error on the second read
        parsed = matter(raw, {});
    } catch (error) {
        const reason = error instanceof Error ? error.message.split("\n")[0] : String(error);
        throw new Error(
            `content/posts/${file}: the frontmatter is not valid YAML (${reason}). Put a value in double quotes when it contains a colon.`,
        );
    }
    const { data, content } = parsed;
    const date = new Date(data.date);

    if (!data.title || Number.isNaN(date.getTime())) {
        throw new Error(`content/posts/${file}: the frontmatter needs a title and a valid date`);
    }

    const meta: PostMeta = {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        date: date.toISOString().slice(0, 10),
        summary: String(data.summary ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        mock: data.mock === true,
    };

    return { meta, content };
}

/** all published posts, newest first */
export function getAllPosts(): PostMeta[] {
    return postFiles()
        .map((file) => readPost(file).meta)
        .filter((post) => !post.mock || process.env.NODE_ENV !== "production")
        .sort((a, b) => b.date.localeCompare(a.date));
}

const theme = "github-dark";
// swap the theme's own background and text color for the post-body code block colors
const colorReplacements = { "#24292e": "#1c1a15", "#e1e4e8": "#ece4d4" };
const highlighterPromise = createHighlighter({ themes: [theme], langs: [] });

// a fence with no language, or one shiki does not know, renders as plain text
function codeLang(lang?: string): BundledLanguage | "text" {
    const id = lang?.trim().split(/\s+/)[0] ?? "";
    return id in bundledLanguages ? (id as BundledLanguage) : "text";
}

export async function getPost(slug: string) {
    const { meta, content } = readPost(`${slug}.md`);
    const highlighter = await highlighterPromise;

    const markdown = new Marked({
        async: true,
        walkTokens: async (token) => {
            if (token.type !== "code") return;
            const lang = codeLang(token.lang);
            if (lang !== "text") await highlighter.loadLanguage(lang);
        },
        renderer: {
            code: ({ text, lang }) => highlighter.codeToHtml(text, { lang: codeLang(lang), theme, colorReplacements }),
        },
    });

    return { meta, html: await markdown.parse(content) };
}
