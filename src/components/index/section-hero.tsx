import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Mail, Pause, Play } from "lucide-react";
import Glass from "@/components/glass";
import Signature from "@/components/signature";

// the second half of the sentence is the bright one
const quiet = ["I", "build", "software", "that", "scales"];
const bright = ["and", "break", "the", "kind", "that", "doesn’t"];

const EASE = [0.23, 1, 0.32, 1] as const;

function Words({ words, offset }: { words: string[]; offset: number }) {
    return words.map((word, i) => (
        <span key={i}>
            <motion.span
                data-motion
                className="inline-block"
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.35 + (offset + i) * 0.06, ease: EASE }}
            >
                {word}
            </motion.span>{" "}
        </span>
    ));
}

export default function SectionHero() {
    const reduceMotion = useReducedMotion();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);

    // the scene only moves when the visitor allows motion
    useEffect(() => {
        if (reduceMotion) return;
        videoRef.current?.play().catch(() => {});
    }, [reduceMotion]);

    const toggle = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) video.play().catch(() => {});
        else video.pause();
    };

    return (
        <section className="relative isolate overflow-hidden bg-background">
            <video
                ref={videoRef}
                className="absolute inset-0 -z-20 size-full object-cover object-[62%_50%]"
                poster="/assets/hero/dusk.jpg"
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
            >
                <source src="/assets/hero/dusk.mp4" type="video/mp4" />
            </video>
            {/* scrim: keeps the text readable on the bright sky, and leaves the lower corner open for the glass */}
            <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#14130f]/90 via-[#14130f]/55 to-transparent to-65% md:bg-[radial-gradient(ellipse_78%_82%_at_0%_42%,rgb(20_19_15/0.92)_0%,rgb(20_19_15/0.62)_48%,transparent_74%)]" />

            <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-start px-6 pt-32 pb-24 md:justify-center md:pt-28 lg:px-8">
                <div className="max-w-2xl">
                    <Signature draw className="w-48 text-[#f1eadb] sm:w-60" />

                    <h1 className="mt-8 font-display text-[clamp(2.5rem,min(6.4vw,9.6vh),5.5rem)] leading-[1.02] tracking-[-0.02em]">
                        <span className="block text-balance text-[#b9ae9a]">
                            <Words words={quiet} offset={0} />
                        </span>
                        <span className="block text-balance text-[#f6efe1]">
                            <Words words={bright} offset={quiet.length} />
                        </span>
                    </h1>

                    <motion.div
                        data-motion
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
                    >
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#ded5c3]">
                            <strong className="font-semibold text-white">Santiago Bugnón.</strong>{" "}
                            Full stack engineer, co-founder &amp; CTO at Nebula Solutions, and independent security
                            researcher.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a href="mailto:hello@santikzz.dev" className="pill pill-primary">
                                <Mail className="size-4" />
                                Email me
                            </a>
                            {/* the hero lens: clearer than the nav, so the painting shows through */}
                            <Glass className="rounded-full bg-[rgb(20_19_15/0.18)] [--glass-blur:8px] [--glass-brightness:0.8]">
                                <Link href="/projects" className="pill">
                                    See the work
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Glass>
                        </div>
                    </motion.div>
                </div>
            </div>

            {!reduceMotion && (
                <button
                    type="button"
                    onClick={toggle}
                    aria-label={playing ? "Pause the background animation" : "Play the background animation"}
                    className="absolute right-6 bottom-6 flex size-11 items-center justify-center rounded-full bg-card text-foreground transition-colors hover:bg-accent lg:right-8"
                >
                    {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                </button>
            )}
        </section>
    );
}
