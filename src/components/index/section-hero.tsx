import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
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

// the stage covers the hero like object-cover on a 16:9 scene, focused at 62% across and 75% down to keep the wizard
const STAGE: CSSProperties = {
    width: "max(100cqw, 100cqh * 16 / 9)",
    aspectRatio: "16 / 9",
    left: "calc((100cqw - max(100cqw, 100cqh * 16 / 9)) * 0.62)",
    top: "calc((100cqh - max(100cqh, 100cqw * 9 / 16)) * 0.75)",
};

// front.png is 1940x1373 and holds the 1920x1080 scene at (189, 157), the rest is spare border
const FRONT: CSSProperties = {
    left: "calc(-189 / 1920 * 100%)",
    top: "calc(-157 / 1080 * 100%)",
    width: "calc(1940 / 1920 * 100%)",
};

const SPRING = { stiffness: 50, damping: 20 };

// each leaf starts in the top of the tree crown, in percent of the scene, and falls for `fall` seconds
const LEAVES = [
    { left: 12, top: 3, size: 14, fall: 15, sway: 3.2, delay: -3, drift: 34, color: "#c7782e" },
    { left: 20, top: 1, size: 12, fall: 18, sway: 3.8, delay: -9, drift: 40, color: "#a8622a" },
    { left: 28, top: 5, size: 15, fall: 13, sway: 2.8, delay: -1, drift: 30, color: "#d28a3c" },
    { left: 35, top: 2, size: 11, fall: 19, sway: 4.1, delay: -14, drift: 38, color: "#8f7a2e" },
    { left: 42, top: 4, size: 13, fall: 16, sway: 3.4, delay: -6, drift: 32, color: "#c7782e" },
    { left: 49, top: 1, size: 12, fall: 17, sway: 3.6, delay: -11, drift: 28, color: "#a8622a" },
    { left: 24, top: 8, size: 11, fall: 14, sway: 3, delay: -5, drift: 36, color: "#d28a3c" },
    { left: 16, top: 6, size: 13, fall: 16, sway: 3.5, delay: -12, drift: 33, color: "#a8622a" },
    { left: 38, top: 7, size: 12, fall: 14, sway: 3.1, delay: -8, drift: 30, color: "#d28a3c" },
    { left: 46, top: 2, size: 14, fall: 18, sway: 3.9, delay: -16, drift: 36, color: "#c7782e" },
];

function Leaves() {
    return LEAVES.map((leaf, i) => (
        <span
            key={i}
            className="leaf absolute"
            style={{
                left: `${leaf.left}%`,
                top: `${leaf.top}%`,
                opacity: 0,
                ["--drift" as string]: `${leaf.drift}cqw`,
                animation: `leaf-fall ${leaf.fall}s linear ${leaf.delay}s infinite`,
            }}
        >
            <svg
                viewBox="-5 -7 10 14"
                width={leaf.size}
                height={leaf.size * 1.4}
                style={{ animation: `leaf-sway ${leaf.sway}s ease-in-out ${leaf.delay}s infinite` }}
            >
                <path d="M0 -7C4 -4 4 4 0 7C-4 4 -4 -4 0 -7Z" fill={leaf.color} />
            </svg>
        </span>
    ));
}

export default function SectionHero() {
    const reduceMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

    // pointer position from -1 to 1 on each axis
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const x = useSpring(pointerX, SPRING);
    const y = useSpring(pointerY, SPRING);
    // 0 under reduced motion, so the layers stay still without a different render tree
    const motionOn = useMotionValue(1);

    useEffect(() => {
        motionOn.set(reduceMotion ? 0 : 1);
        if (reduceMotion) return;
        const move = (event: PointerEvent) => {
            pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
            pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
    }, [reduceMotion, motionOn, pointerX, pointerY]);

    // the far layer moves little and lags the scroll, the near layer moves more and leads it
    const backX = useTransform(() => motionOn.get() * x.get() * -12);
    const backY = useTransform(() => motionOn.get() * (y.get() * -8 + scrollYProgress.get() * 140));
    const frontX = useTransform(() => motionOn.get() * x.get() * -36);
    const frontY = useTransform(() => motionOn.get() * (y.get() * -20 - scrollYProgress.get() * 90));

    return (
        <section ref={sectionRef} className="relative isolate overflow-hidden bg-background">
            <div className="absolute inset-0 -z-20 [container-type:size]" aria-hidden>
                {/* the spare 4% on each side hides the edges while the layers move */}
                <div className="absolute scale-[1.08]" style={STAGE}>
                    <motion.img
                        src="/assets/hero/back.webp"
                        alt=""
                        className="absolute inset-0 size-full"
                        style={{ x: backX, y: backY }}
                        fetchPriority="high"
                    />
                    <motion.img
                        src="/assets/hero/front.webp"
                        alt=""
                        className="absolute max-w-none"
                        style={{ ...FRONT, x: frontX, y: frontY }}
                        fetchPriority="high"
                    />
                    {/* hidden by css under reduced motion, so server and client render the same tree */}
                    <motion.div className="absolute inset-0" style={{ x: frontX, y: frontY }}>
                        <Leaves />
                    </motion.div>
                </div>
            </div>
            {/* scrim: keeps the text readable on the bright sky, and leaves the lower corner open for the glass */}
            <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#14130f]/90 via-[#14130f]/55 to-transparent to-65% md:bg-[radial-gradient(ellipse_78%_82%_at_0%_42%,rgb(20_19_15/0.92)_0%,rgb(20_19_15/0.62)_48%,transparent_74%)]" />

            <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-start px-6 pt-32 pb-24 md:justify-center md:pt-28 lg:px-8">
                <div className="max-w-2xl">
                    <Signature draw className="w-48 text-[#f1eadb] sm:w-60" />

                    {/* the tagline is the largest text, but the heading of the page is the line that names the person */}
                    <p className="mt-8 font-display text-[clamp(2.5rem,min(6.4vw,9.6vh),5.5rem)] leading-[1.02] tracking-[-0.02em]">
                        <span className="block text-balance text-[#b9ae9a]">
                            <Words words={quiet} offset={0} />
                        </span>
                        <span className="block text-balance text-[#f6efe1]">
                            <Words words={bright} offset={quiet.length} />
                        </span>
                    </p>

                    <motion.div
                        data-motion
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
                    >
                        <h1 className="mt-6 max-w-xl text-lg leading-relaxed text-[#ded5c3]">
                            <strong className="font-semibold text-white">Santiago Bugnón.</strong>{" "}
                            Full stack engineer, co-founder &amp; CTO at Nebula Solutions, and independent security
                            researcher.
                        </h1>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a href="mailto:santibugnon86@gmail.com" className="pill pill-primary">
                                <Mail className="size-4" />
                                Email me
                            </a>
                            {/* the hero lens: clearer than the nav, so the painting shows through */}
                            <Glass className="rounded-full [--glass-tint:rgb(20_19_15/0.18)] [--glass-blur:1px] [--glass-brightness:0.8]">
                                <Link href="/projects" className="pill">
                                    See the work
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Glass>
                        </div>
                    </motion.div>
                </div>
            </div>

        </section>
    );
}
