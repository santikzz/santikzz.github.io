import type { GetStaticProps } from "next";
import SectionHero from "@/components/index/section-hero";
import SectionAbout from "@/components/index/section-about";
import SectionWork from "@/components/index/section-work";
import SectionStack from "@/components/index/section-stack";
import { SectionTools } from "@/components/index/section-tools";
import SectionWriting from "@/components/index/section-writing";
import SectionContact from "@/components/index/section-contact";
import Seo, { SITE_NAME, SITE_URL, absoluteUrl, personRef } from "@/components/seo";
import { experience } from "@/data/experience";
import { getAllPosts, type PostMeta } from "@/lib/posts";

const description =
    "Full stack engineer, co-founder & CTO at Nebula Solutions, and independent security researcher. I build software that scales and break the kind that doesn't.";

const title = "Santiago Bugnón - Senior Full Stack Engineer and CTO";
const names = ["Santiago Bugnon", "santikzz"];
const website = { "@id": `${SITE_URL}/#website` };

// structured data: lets search engines and AI tools read who this page is about
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            ...website,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            alternateName: names,
            inLanguage: "en",
        },
        {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/#profile`,
            url: `${SITE_URL}/`,
            name: title,
            isPartOf: website,
            mainEntity: {
                ...personRef,
                alternateName: names,
                image: absoluteUrl("/assets/me-ascii.webp"),
                jobTitle: "Senior Full Stack Engineer",
                description,
                email: "mailto:santibugnon86@gmail.com",
                address: { "@type": "PostalAddress", addressLocality: "Tandil", addressCountry: "AR" },
                // the roles that the about section lists as current
                worksFor: experience
                    .filter((job) => job.period.endsWith("Present"))
                    .map((job) => ({ "@type": "Organization", name: job.org, url: job.url })),
                alumniOf: { "@type": "CollegeOrUniversity", name: "UNICEN", url: "http://unicen.edu.ar/" },
                knowsAbout: [
                    "Laravel",
                    "React",
                    "Next.js",
                    "TypeScript",
                    "PHP",
                    "Python",
                    "PostgreSQL",
                    "Docker",
                    "AI agents",
                    "Web application security",
                ],
                sameAs: [
                    "https://github.com/santikzz",
                    "https://www.linkedin.com/in/santiago-bugnon",
                    "https://www.npmjs.com/~santikzz",
                ],
            },
        },
    ],
};

export const getStaticProps: GetStaticProps<{ posts: PostMeta[] }> = async () => ({
    props: { posts: getAllPosts().slice(0, 3) },
});

export default function Home({ posts }: { posts: PostMeta[] }) {
    return (
        <>
            <Seo title={title} description={description} jsonLd={jsonLd} />
            <SectionHero />
            <SectionAbout />
            <SectionStack />
            <SectionWork />
            <SectionTools />
            {posts.length > 0 && <SectionWriting posts={posts} />}
            <SectionContact />
        </>
    );
}
