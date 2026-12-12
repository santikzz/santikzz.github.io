import SchemaFormDemo from "@/components/tools/schema-form";
import Seo from "@/components/seo";

export default function SchemaFormPage() {
    return (
        <>
            <Seo
                title="SchemaForm: schema-driven React forms"
                description="Schema-driven React forms built on React Hook Form + Zod + shadcn/ui. Define fields once as a typed config, get a validated, accessible form."
            />
            <SchemaFormDemo />
        </>
    );
}

SchemaFormPage.standalone = true;
