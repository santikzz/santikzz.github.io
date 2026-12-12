import Head from "next/head";
import { useRouter } from "next/router";

export const SITE_URL = "https://santikzz.github.io";
export const SITE_NAME = "Santiago Bugnón";

/** social previews and crawlers need the full URL, not a path */
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

/** the person node. the home page gives the full record, the other pages point to it with this short form. */
export const personRef = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
};

const defaultImage = {
    src: "/og.jpg",
    alt: "Santiago Bugnón, full stack engineer: I build software that scales and break the kind that doesn't",
};

type Props = {
    /** the page topic, without the site name */
    title: string;
    description: string;
    /** a picture for the link preview. the default is the site card. */
    image?: { src: string; alt: string };
    /** the ISO date of a post. it marks the page as an article. */
    publishedTime?: string;
    /** keep the page out of search results */
    noindex?: boolean;
    jsonLd?: object;
};

/** the head of a page: title, description, canonical, link preview and structured data, all in the static HTML */
export default function Seo({ title, description, image, publishedTime, noindex, jsonLd }: Props) {
    // the path without a query or a hash, so each page has one canonical address
    const path = useRouter().asPath.split(/[?#]/)[0];
    const url = absoluteUrl(path);
    const card = image ?? defaultImage;

    return (
        <Head>
            <title>{path === "/" ? title : `${title} - ${SITE_NAME}`}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            <meta
                name="robots"
                content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}
            />

            <meta property="og:type" content={publishedTime ? "article" : "website"} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:locale" content="en_US" />
            <meta property="og:image" content={absoluteUrl(card.src)} />
            {/* only the site card has a known size */}
            {!image && <meta property="og:image:width" content="1200" />}
            {!image && <meta property="og:image:height" content="630" />}
            <meta property="og:image:alt" content={card.alt} />
            {publishedTime && <meta property="article:published_time" content={publishedTime} />}
            {publishedTime && <meta property="article:author" content={SITE_NAME} />}
            <meta name="twitter:card" content="summary_large_image" />

            {jsonLd && (
                <script
                    type="application/ld+json"
                    // "<" is escaped so that no text can close the script element
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
                />
            )}
        </Head>
    );
}
