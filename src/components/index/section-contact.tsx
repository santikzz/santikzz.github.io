import Image from "next/image";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, NpmIcon } from "@/components/icons";

const socials = [
    { href: "https://github.com/santikzz", label: "GitHub", Icon: GithubIcon },
    { href: "https://www.linkedin.com/in/santiago-bugnon", label: "LinkedIn", Icon: LinkedinIcon },
    { href: "https://www.npmjs.com/~santikzz", label: "npm", Icon: NpmIcon },
];

export default function SectionContact() {
    return (
        <section className="relative isolate overflow-hidden bg-background">
            {/* figures watching the sunset close the page */}
            <Image
                src="/assets/hero/ascii-magic.webp"
                alt=""
                fill
                sizes="100vw"
                className="-z-20 object-cover object-[50%_40%]"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#14130f]/65 via-[#14130f]/25 to-[#14130f]/35" />
            {/* the picture rises out of the dark ground above it */}
            <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-background to-transparent " />

            <div className="mx-auto max-w-7xl px-6 py-24 md:py-40 lg:px-8">
                <h2 className="max-w-3xl text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-6xl">
                    <span className="text-[#b9ae9a]">Have a role or a project in mind?</span>{" "}
                    <span className="text-[#f6efe1]">Write to me.</span>
                </h2>

                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-6">
                    <a href="mailto:santibugnon86@gmail.com" className="pill pill-primary">
                        <Mail className="size-4" />
                        santibugnon86@gmail.com
                    </a>

                    <ul className="flex items-center gap-2">
                        {socials.map(({ href, label, Icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={label}
                                    className="flex size-11 items-center justify-center rounded-full text-[#ded5c3] transition-colors hover:bg-card hover:text-white"
                                >
                                    <Icon className="size-5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
