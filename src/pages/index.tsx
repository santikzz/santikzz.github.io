import Head from "next/head";
import type { GetStaticProps } from "next";
import SectionHero from "@/components/index/section-hero";
import SectionAbout from "@/components/index/section-about";
import SectionWork from "@/components/index/section-work";
import { SectionTools } from "@/components/index/section-tools";
import SectionWriting from "@/components/index/section-writing";
import SectionContact from "@/components/index/section-contact";
import { getAllPosts, type PostMeta } from "@/lib/posts";

const description =
    "Full stack engineer, co-founder & CTO at Nebula Solutions, and independent security researcher. I build software that scales and break the kind that doesn't.";

// structured data: lets search engines and AI tools read who this page is about
const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Santiago Bugnón",
    jobTitle: "Full stack engineer",
    description,
    email: "mailto:hello@santikzz.dev",
    address: { "@type": "PostalAddress", addressLocality: "Tandil", addressCountry: "AR" },
    worksFor: { "@type": "Organization", name: "Nebula Solutions", url: "https://nebulasolutions.com.ar" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "UNICEN", url: "http://unicen.edu.ar/" },
    knowsAbout: ["Laravel", "React", "Next.js", "TypeScript", "PostgreSQL", "Docker", "Web application security"],
    sameAs: [
        "https://github.com/santikzz",
        "https://www.linkedin.com/in/santiago-bugnon",
        "https://www.npmjs.com/~santikzz",
    ],
};

export const getStaticProps: GetStaticProps<{ posts: PostMeta[] }> = async () => ({
    props: { posts: getAllPosts().slice(0, 3) },
});

export default function Home({ posts }: { posts: PostMeta[] }) {
    return (
        <>
            <Head>
                <title>Santiago Bugnón - Full stack engineer</title>
                <meta name="description" content={description} />
                <meta property="og:title" content="Santiago Bugnón - Full stack engineer" />
                <meta property="og:description" content={description} />
                <meta property="og:image" content="/assets/hero/dusk.jpg" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
            </Head>
            <SectionHero />
            <SectionWork />
            <SectionAbout />
            <SectionTools />
            {posts.length > 0 && <SectionWriting posts={posts} />}
            <SectionContact />
        </>
    );
}
