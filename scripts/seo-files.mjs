// writes robots.txt, sitemap.xml and llms.txt into out/ after the build.
// every fact comes from the built pages, so the three files cannot drift from the site.
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");

const entities = { "&amp;": "&", "&quot;": '"', "&#x27;": "'", "&lt;": "<", "&gt;": ">" };
const decode = (text) => text.replace(/&(amp|quot|#x27|lt|gt);/g, (entity) => entities[entity]);
const attribute = (html, pattern) => decode(html.match(pattern)?.[1] ?? "");

function htmlFiles(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) return entry.name === "_next" ? [] : htmlFiles(file);
        return entry.name.endsWith(".html") ? [file] : [];
    });
}

const pages = htmlFiles(out).map((file) => {
    const html = fs.readFileSync(file, "utf8");
    const route = path.relative(out, file).replaceAll(path.sep, "/").replace(/\.html$/, "");
    return {
        html,
        path: route === "index" ? "/" : `/${route}`,
        url: attribute(html, /<link rel="canonical" href="([^"]*)"/),
        title: attribute(html, /<meta property="og:title" content="([^"]*)"/),
        description: attribute(html, /<meta name="description" content="([^"]*)"/),
        noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
        published: attribute(html, /<meta property="article:published_time" content="([^"]*)"/),
    };
});

const home = pages.find((page) => page.path === "/");
if (!home?.url) throw new Error("seo-files: out/index.html has no canonical link");
const origin = new URL(home.url).origin;

// a page is listed only when it is indexable and its canonical is its own address.
// this leaves out the 404 page, redirect pages and pages marked noindex.
const listed = pages
    .filter((page) => !page.noindex && page.url === new URL(page.path, origin).href)
    .sort((a, b) => a.path.localeCompare(b.path));
if (!listed.includes(home)) throw new Error("seo-files: the home page is not indexable");

// lastmod only for posts, from their publish date. the other pages have no reliable change date,
// and a build date on every URL teaches crawlers to ignore it
const lastmod = (page) => (page.published ? `<lastmod>${page.published}</lastmod>` : "");
const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...listed.map((page) => `  <url><loc>${page.url}</loc>${lastmod(page)}</url>`),
    "</urlset>",
];

const robots = [
    "# every crawler can read every page: search engines, AI search, AI assistants and model training",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
];

// the person record is the JSON-LD of the home page
const graph = JSON.parse(home.html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1])["@graph"];
const person = graph.find((node) => node["@type"] === "ProfilePage").mainEntity;

const sections = { projects: "Projects", tools: "Tools", blog: "Writing" };
const sectionOf = (page) => {
    const [first, second] = page.path.split("/").filter(Boolean);
    return second ? sections[first] : "Pages";
};

const llms = [
    `# ${person.name}`,
    "",
    `> ${home.description}`,
    "",
    `- Role: ${person.jobTitle}`,
    `- Works for: ${person.worksFor.map((org) => org.name).join(", ")}`,
    `- Location: ${person.address.addressLocality}, ${person.address.addressCountry}`,
    `- Email: ${person.email.replace("mailto:", "")}`,
    `- Profiles: ${person.sameAs.join(", ")}`,
    `- Skills: ${person.knowsAbout.join(", ")}`,
    ...["Pages", ...Object.values(sections)].flatMap((section) => {
        const links = listed.filter((page) => sectionOf(page) === section);
        if (links.length === 0) return [];
        return ["", `## ${section}`, "", ...links.map((page) => `- [${page.title}](${page.url}): ${page.description}`)];
    }),
];

for (const [name, lines] of Object.entries({ "sitemap.xml": sitemap, "robots.txt": robots, "llms.txt": llms })) {
    fs.writeFileSync(path.join(out, name), `${lines.join("\n")}\n`);
}
console.log(`seo-files: ${listed.length} of ${pages.length} pages listed in sitemap.xml and llms.txt`);
