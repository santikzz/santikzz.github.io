import Link from "next/link";
import Signature from "@/components/signature";

const pages = [
    { href: "/projects", label: "Work" },
    { href: "/tools", label: "Tools" },
    { href: "/blog", label: "Writing" },
    { href: "/#about", label: "About" },
];

const elsewhere = [
    { href: "https://github.com/santikzz", label: "GitHub" },
    { href: "https://www.linkedin.com/in/santiago-bugnon", label: "LinkedIn" },
    { href: "https://www.npmjs.com/~santikzz", label: "npm" },
    { href: "mailto:santibugnon86@gmail.com", label: "santibugnon86@gmail.com" },
];

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
    return (
        <footer className="border-t border-border">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12 lg:px-8">
                <div className="md:col-span-6">
                    <Signature className="w-44 text-foreground" />
                    <p className="mt-6 text-sm text-muted-foreground">
                        Santiago Bugnón · Tandil, Argentina · {new Date().getFullYear()}
                    </p>
                </div>

                <nav aria-label="Pages" className="md:col-span-3">
                    <h2 className="text-sm font-semibold text-foreground">Pages</h2>
                    <ul className="mt-4 space-y-3">
                        {pages.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className={linkClass}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="Elsewhere" className="md:col-span-3">
                    <h2 className="text-sm font-semibold text-foreground">Elsewhere</h2>
                    <ul className="mt-4 space-y-3">
                        {elsewhere.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    target={link.href.startsWith("http") ? "_blank" : undefined}
                                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                                    className={linkClass}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </footer>
    );
}
