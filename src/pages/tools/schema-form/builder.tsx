import SchemaFormBuilder from "@/components/tools/schema-form/builder";
import Seo from "@/components/seo";

export default function SchemaFormBuilderPage() {
    return (
        <>
            <Seo
                title="SchemaForm Builder: visual form builder for React"
                description="Interactive form builder for SchemaForm. Compose fields visually, tweak every option, and copy the generated React Hook Form + Zod code."
            />
            <SchemaFormBuilder />
        </>
    );
}

SchemaFormBuilderPage.standalone = true;
