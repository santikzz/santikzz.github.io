import { motion, useReducedMotion } from "motion/react";
import { signature } from "@/data/signature";

const SPEED = 1100; // viewBox units per second, about the pace of a real pen
const LIFT = 0.07; // seconds the pen is off the paper between strokes

// when each stroke starts, so the strokes write one after the other
const timings = signature.strokes.reduce<{ delay: number; duration: number }[]>((list, stroke) => {
    const last = list[list.length - 1];
    const delay = last ? last.delay + last.duration + LIFT : 0.25;
    return [...list, { delay, duration: Math.max(0.12, stroke.length / SPEED) }];
}, []);

type Props = {
    className?: string;
    /** draw the strokes on mount. when false the signature is shown complete. */
    draw?: boolean;
};

export default function Signature({ className, draw = false }: Props) {
    const reduceMotion = useReducedMotion();
    const write = draw && !reduceMotion;

    return (
        <svg
            viewBox={`0 0 ${signature.width} ${signature.height}`}
            className={className}
            role="img"
            aria-label="Signature of Santiago Bugnón"
            fill="none"
            stroke="currentColor"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {signature.strokes.map((stroke, i) => (
                <motion.path
                    key={i}
                    d={stroke.d}
                    data-motion
                    initial={write ? { pathLength: 0, opacity: 0 } : false}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                        pathLength: { ...timings[i], ease: [0.45, 0, 0.55, 1] },
                        opacity: { delay: timings[i].delay, duration: 0.01 },
                    }}
                />
            ))}
        </svg>
    );
}
