import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Glass from "@/components/glass";

const links = [
    { href: "/projects", label: "Work" },
    { href: "/tools", label: "Tools" },
    { href: "/blog", label: "Writing" },
    { href: "/#about", label: "About" },
];

export default function Navbar() {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) => !href.includes("#") && router.pathname.startsWith(href);

    const linkClass = (href: string) =>
        cn(
            "rounded-full text-sm font-medium transition-colors",
            isActive(href) ? "text-white underline decoration-amber decoration-2 underline-offset-8" : "text-[#e4dccb] hover:text-white",
        );

    return (
        <header className="fixed inset-x-0 top-4 z-50 px-4">
            <Glass className="mx-auto flex h-14 max-w-3xl items-center justify-between rounded-full pl-6 pr-2">
                <Link href="/" className="text-base leading-none font-bold tracking-tight text-white">
                    Santiago Bugnón
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={linkClass(link.href)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <a href="mailto:santibugnon86@gmail.com" className="pill pill-primary hidden h-10 px-5 text-sm md:inline-flex">
                    <Mail className="size-4" />
                    Email me
                </a>

                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    className="flex size-11 items-center justify-center rounded-full text-white md:hidden"
                >
                    {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </button>
            </Glass>

            {open && (
                <Glass id="mobile-menu" className="mx-auto mt-2 max-w-3xl rounded-3xl p-2 md:hidden">
                    <nav aria-label="Main" className="flex flex-col">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                aria-current={isActive(link.href) ? "page" : undefined}
                                className={cn("flex h-12 items-center px-4", linkClass(link.href))}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <a href="mailto:santibugnon86@gmail.com" className="pill pill-primary mt-2">
                            Email me
                        </a>
                    </nav>
                </Glass>
            )}
        </header>
    );
}
