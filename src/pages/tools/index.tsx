import Head from "next/head";
import PageHeader from "@/components/layout/page-header";
import ToolsLedger from "@/components/index/section-tools";

export default function ToolsPage() {
    return (
        <>
            <Head>
                <title>Tools and packages - Santiago Bugnón</title>
                <meta
                    name="description"
                    content="Small live web tools I built and the open source packages I publish and maintain."
                />
            </Head>

            <PageHeader title="Tools and packages">
                Small live web tools I built and the open source packages I publish and maintain.
            </PageHeader>

            <section className="paper">
                <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-8">
                    <ToolsLedger />
                </div>
            </section>
        </>
    );
}
