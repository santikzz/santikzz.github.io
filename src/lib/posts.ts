import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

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

export function getPost(slug: string) {
    const { meta, content } = readPost(`${slug}.md`);
    return { meta, html: marked.parse(content, { async: false }) };
}
