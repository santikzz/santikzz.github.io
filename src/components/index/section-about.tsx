import Image from "next/image";
import { experience } from "@/data/experience";

const dash = (text: string) => text.replace(/\s+-\s+/, " – ");
const linkClass = "text-foreground underline decoration-border transition-colors hover:decoration-foreground";

export default function SectionAbout() {
    return (
        // black, so the portrait has no visible edge
        <section id="about" className="scroll-mt-24 bg-black">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-12 md:gap-16 md:py-32 lg:px-8">
                <div className="md:sticky md:top-28 md:col-span-5 md:self-start">
                    <div className="relative aspect-4/5">
                        <Image
                            src="/assets/me-ascii.webp"
                            alt="Portrait of Santiago Bugnón, half in shadow, with text characters over the dark side"
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover object-top"
                        />
                    </div>
                </div>

                <div className="md:col-span-7">
                    <h2 className="max-w-xl text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-5xl">
                        I build solutions that scale, ship fast, and stay safe under load.
                    </h2>

                    <div className="mt-8 max-w-[65ch] space-y-4 text-lg leading-relaxed text-muted-foreground">
                        <p>
                            Full stack engineer with +6 years shipping production software: backend services,
                            APIs, UI, and the infrastructure underneath. I studied Systems Engineering at{" "}
                            <a href="http://unicen.edu.ar/" target="_blank" rel="noreferrer" className={linkClass}>
                                UNICEN
                            </a>
                            .
                        </p>
                        <p>
                            On the side I work as an independent security researcher, studying how web apps,
                            networks and infrastructure break. Today I lead engineering at{" "}
                            <a
                                href="https://nebulasolutions.com.ar"
                                target="_blank"
                                rel="noreferrer"
                                className={linkClass}
                            >
                                Nebula Solutions
                            </a>
                            , the software factory I co-founded as CTO.
                        </p>
                    </div>

                    <h3 className="mt-16 text-sm font-semibold">Experience</h3>
                    <ol className="mt-4 border-t border-border">
                        {experience.map((item) => (
                            <li key={item.org} className="flex gap-4 border-b border-border py-5">
                                <Image
                                    src={item.logo}
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="size-10 shrink-0 rounded-md ring-1 ring-border"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5">
                                        <p className="font-semibold">{item.org}</p>
                                        <p className="text-muted-foreground">{item.role}</p>
                                    </div>
                                    <p className="mt-0.5 text-sm text-amber tabular-nums">{dash(item.period)}</p>
                                    <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                                        {item.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
