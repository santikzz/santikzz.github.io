import { useEffect, useRef, useState } from "react";
import {
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    type MotionValue,
} from "motion/react";
import {
    Binary,
    Bot,
    Cable,
    Cloud,
    CloudCog,
    Cpu,
    Cylinder,
    HardDrive,
    Landmark,
    MapPin,
    Microscope,
    Monitor,
    Radar,
    Rocket,
    Route,
    Server,
    ShieldCheck,
    Signature,
    Syringe,
    type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PcScene } from "./stack-pc";

// a tool is a name and its mark: a simpleicons.org slug, or a Lucide icon where simpleicons has no mark
type Tool = [name: string, mark: string | LucideIcon];

// each layer stands for one part of the machine
const layers: { icon: LucideIcon; title: string; part: string; line: string; tools: Tool[] }[] = [
    {
        icon: Monitor,
        title: "Frontend",
        part: "CRT monitor",
        line: "What the user sees and touches.",
        tools: [
            ["TypeScript", "typescript"],
            ["JavaScript", "javascript"],
            ["React", "react"],
            ["Next.js", "nextdotjs"],
            ["Tailwind CSS", "tailwindcss"],
            ["shadcn/ui", "shadcnui"],
            ["Inertia", "inertia"],
            ["TanStack", "tanstack"],
            ["Expo", "expo"],
            ["WebAssembly", "webassembly"],
        ],
    },
    {
        icon: HardDrive,
        title: "Data",
        part: "Drives",
        line: "Where the records live and how they are found.",
        tools: [
            ["PostgreSQL", "postgresql"],
            ["MySQL", "mysql"],
            ["Redis", "redis"],
            ["Meilisearch", "meilisearch"],
            ["S3 and R2 buckets", Cylinder],
        ],
    },
    {
        icon: Cpu,
        title: "Backend",
        part: "Motherboard",
        line: "The services and APIs that everything runs on.",
        tools: [
            ["Laravel", "laravel"],
            ["Node.js", "nodedotjs"],
            ["PHP", "php"],
            ["TypeScript", "typescript"],
            ["Python", "python"],
            ["Java", "openjdk"],
            ["Kotlin", "kotlin"],
            ["Rust", "rust"],
        ],
    },
    {
        icon: Server,
        title: "Infrastructure",
        part: "Chassis and power",
        line: "The machines underneath, and the pipeline that ships to them.",
        tools: [
            ["Docker", "docker"],
            ["Podman", "podman"],
            ["Linux", "linux"],
            ["AWS", Cloud],
            ["Cloudflare", "cloudflare"],
            ["Hostinger", "hostinger"],
            ["Proxmox", "proxmox"],
            ["Dokploy", Rocket],
            ["Nginx", "nginx"],
            ["Caddy", "caddy"],
            ["HAProxy", "haproxy"],
            ["Jenkins", "jenkins"],
            ["GitHub Actions", "githubactions"],
            ["Grafana", "grafana"],
        ],
    },
    {
        icon: ShieldCheck,
        title: "Security",
        part: "Case cover",
        line: "How web apps, networks and binaries break.",
        tools: [
            ["Burp Suite", "burpsuite"],
            ["Wireshark", "wireshark"],
            ["IDA Pro", Microscope],
            ["Ghidra", Binary],
            ["Frida", Syringe],
            ["Nmap", Radar],
            ["mitmproxy", Route],
            ["hashcat", "hashcat"],
        ],
    },
    {
        icon: Cable,
        title: "Integrations",
        part: "Expansion cards",
        line: "Payments, AI models and the services a product connects to.",
        tools: [
            ["Stripe", "stripe"],
            ["Mercado Pago", "mercadopago"],
            ["OpenAI", Bot],
            ["Anthropic", "anthropic"],
            ["Claude Code", "claude"],
            ["MCP", "modelcontextprotocol"],
            ["Tencent Cloud API", CloudCog],
            ["DocuSign", Signature],
            ["ARCA", Landmark],
            ["Georef", MapPin],
        ],
    },
];

const activeLayer = (progress: number) => Math.min(layers.length - 1, Math.floor(progress * layers.length));

const EASE = [0.23, 1, 0.32, 1] as const;

// a panel leaves fast toward the side the scroll pushes it, then the next one settles line by line
const panel = {
    active: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
    above: {},
    below: {},
};
const line = {
    active: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: EASE } },
    above: { opacity: 0, y: -28, filter: "blur(6px)", transition: { duration: 0.2, ease: EASE } },
    below: { opacity: 0, y: 28, filter: "blur(6px)", transition: { duration: 0.2, ease: EASE } },
};

// one line per layer. it fills while the scroll crosses that layer
function ProgressLine({ progress, index }: { progress: MotionValue<number>; index: number }) {
    const scaleX = useTransform(progress, [index / layers.length, (index + 1) / layers.length], [0, 1]);
    return (
        <div className="h-0.5 flex-1 bg-border">
            <motion.div className="h-full origin-left bg-foreground" style={{ scaleX }} />
        </div>
    );
}

export default function SectionStack() {
    const reduceMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sceneRef = useRef<PcScene | null>(null);
    const [ready, setReady] = useState(false);
    const [active, setActive] = useState(0);

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });

    useEffect(() => {
        let cancelled = false;
        import("./stack-pc")
            .then(({ createPcScene }) => createPcScene(canvasRef.current!, "/assets/computer.glb"))
            .then((scene) => {
                if (cancelled) return scene.dispose();
                sceneRef.current = scene;
                setReady(true);
            })
            // no WebGL or no model: the panels still carry the content
            .catch(() => {});
        return () => {
            cancelled = true;
            sceneRef.current?.dispose();
            sceneRef.current = null;
        };
    }, []);

    // reduced motion shows the machine apart and holds it still. the panels still change with the scroll
    useEffect(() => {
        if (!ready) return;
        sceneRef.current?.setStill(!!reduceMotion);
        sceneRef.current?.setProgress(reduceMotion ? 1 : progress.get());
    }, [ready, reduceMotion, progress]);

    useMotionValueEvent(progress, "change", (value) => {
        setActive(activeLayer(value));
        if (!reduceMotion) sceneRef.current?.setProgress(value);
    });

    return (
        // one screen to arrive, then half a screen of scroll for each of the six layers
        <section ref={sectionRef} id="stack" className="relative h-[400vh]">
            <div className="sticky top-0 h-svh overflow-hidden">
                <div className="mx-auto grid h-full max-w-7xl grid-rows-[minmax(0,1fr)_auto] gap-6 px-6 pt-24 pb-10 md:grid-cols-12 md:grid-rows-1 md:gap-16 md:py-0 lg:px-8">
                    <div className="relative md:col-span-7 md:my-20">
                        <canvas
                            ref={canvasRef}
                            aria-hidden
                            className={cn(
                                "absolute inset-0 size-full transition-opacity duration-500 ease-out [image-rendering:pixelated]",
                                ready ? "opacity-100" : "opacity-0",
                            )}
                        />
                    </div>

                    <div className="md:col-span-5 md:self-center">
                        <h2 className="sr-only">The stack, layer by layer</h2>
                        {/* all six panels share one grid cell, so the cell is as tall as the longest */}
                        <div className="grid">
                            {layers.map(({ icon: Icon, title, part, line: text, tools }, i) => (
                                <motion.div
                                    key={title}
                                    className={cn("col-start-1 row-start-1", i !== active && "pointer-events-none")}
                                    variants={panel}
                                    initial={false}
                                    animate={i === active ? "active" : i < active ? "above" : "below"}
                                >
                                    <motion.h3
                                        variants={line}
                                        className="text-4xl leading-none font-bold tracking-tight md:text-7xl"
                                    >
                                        {title}
                                    </motion.h3>
                                    <motion.p
                                        variants={line}
                                        className="mt-3 flex items-center gap-2 text-sm text-muted-foreground md:mt-5"
                                    >
                                        <Icon className="size-4" aria-hidden />
                                        {part}
                                    </motion.p>
                                    <motion.p
                                        variants={line}
                                        className="mt-4 max-w-md text-base leading-relaxed text-pretty text-muted-foreground md:mt-8 md:text-lg"
                                    >
                                        {text}
                                    </motion.p>
                                    <motion.ul
                                        variants={line}
                                        className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium md:mt-8 md:text-base"
                                    >
                                        {tools.map(([name, Mark]) => (
                                            <li key={name} className="flex items-center gap-2">
                                                {typeof Mark === "string" ? (
                                                    <img
                                                        src={`https://cdn.simpleicons.org/${Mark}/ece4d4`}
                                                        alt=""
                                                        className="size-4 md:size-5"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <Mark className="size-4 md:size-5" aria-hidden />
                                                )}
                                                {name}
                                            </li>
                                        ))}
                                    </motion.ul>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-8 flex gap-2 md:mt-14" aria-hidden>
                            {layers.map(({ title }, i) => (
                                <ProgressLine key={title} progress={progress} index={i} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
