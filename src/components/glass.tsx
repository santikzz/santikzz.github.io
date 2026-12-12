import { useEffect, useId, useRef, useState, type CSSProperties, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

const EDGE = 18; // px of the rim that bends light
const STRENGTH = 40; // px of displacement at the very edge

// red carries the horizontal shift and green the vertical one, mid gray is no shift.
// a blurred gray copy of the shape covers the middle, so the shift fades in smoothly
// toward the rim and follows the rounded ends, as on a convex lens.
function displacementMap(w: number, h: number, radius: number) {
    const r = Math.max(0, Math.min(radius, h / 2, w / 2) - EDGE);
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><defs><linearGradient id='x'><stop offset='0' stop-color='#f00'/><stop offset='1' stop-color='#000'/></linearGradient><linearGradient id='y' x2='0' y2='1'><stop offset='0' stop-color='#0f0'/><stop offset='1' stop-color='#000'/></linearGradient><filter id='b' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='${EDGE / 2}'/></filter></defs><rect width='100%' height='100%' fill='url(#x)'/><rect width='100%' height='100%' fill='url(#y)' style='mix-blend-mode:screen'/><rect x='${EDGE}' y='${EDGE}' width='${Math.max(0, w - 2 * EDGE)}' height='${Math.max(0, h - 2 * EDGE)}' rx='${r}' fill='#808080' filter='url(#b)'/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// the backdrop sits on .glass::before. this svg filter bends that layer at the rim, like a lens.
// filter: url() on an element works in every current browser, unlike backdrop-filter: url().
export default function Glass({ className, style, children, ...props }: ComponentProps<"div">) {
    const ref = useRef<HTMLDivElement>(null);
    const id = useId().replace(/[^a-zA-Z0-9]/g, "");
    const [size, setSize] = useState<{ w: number; h: number; r: number } | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        // the border box keeps fractional sizes, so the map lines up with the element to the subpixel
        const observer = new ResizeObserver(([entry]) => {
            const box = entry.borderBoxSize[0];
            const r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
            setSize({ w: box.inlineSize, h: box.blockSize, r });
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={cn("glass", className)}
            style={size ? ({ ...style, "--glass-filter": `url(#${id})` } as CSSProperties) : style}
            {...props}
        >
            {size && (
                <svg aria-hidden className="pointer-events-none absolute size-0">
                    <filter
                        id={id}
                        x="0"
                        y="0"
                        width={size.w}
                        height={size.h}
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feImage
                            href={displacementMap(size.w, size.h, size.r)}
                            x="0"
                            y="0"
                            width={size.w}
                            height={size.h}
                            preserveAspectRatio="none"
                            result="map"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="map"
                            scale={STRENGTH}
                            xChannelSelector="R"
                            yChannelSelector="G"
                            result="bent"
                        />
                        {/* displacement samples the nearest pixel, a light blur hides the steps */}
                        <feGaussianBlur in="bent" stdDeviation="0.5" result="soft" />
                        {/* cut back to the antialiased rounded shape of the source */}
                        <feComposite in="soft" in2="SourceGraphic" operator="in" />
                    </filter>
                </svg>
            )}
            {children}
        </div>
    );
}
