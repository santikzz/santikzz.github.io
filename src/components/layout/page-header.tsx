import type { ReactNode } from "react";

/** the title block at the top of an inner page. it clears the floating nav. */
export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <header className="mx-auto max-w-7xl px-6 pt-40 pb-12 md:pt-48 md:pb-16 lg:px-8">
            <h1 className="text-5xl leading-none font-bold tracking-tight md:text-7xl">{title}</h1>
            {children && (
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{children}</p>
            )}
        </header>
    );
}
