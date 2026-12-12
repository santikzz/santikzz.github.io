import PageHeader from "@/components/layout/page-header";
import ToolsLedger from "@/components/index/section-tools";
import Seo from "@/components/seo";

const description = "Live web tools, npm packages, repositories and agent skills I publish and maintain.";

export default function ToolsPage() {
    return (
        <>
            <Seo
                title="Tools and open source"
                description="Open source by Santiago Bugnón: the SchemaForm sandbox, the Sonus audio playground, Color Unifier, the npm packages sonus-js and dokploy-cli, and agent skills for Claude Code."
            />

            <PageHeader title="Tools and open source">{description}</PageHeader>

            <section className="paper">
                <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-8">
                    <ToolsLedger />
                </div>
            </section>
        </>
    );
}
