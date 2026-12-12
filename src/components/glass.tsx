import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

const EDGE = 14; // px of the rim that bends light
const STRENGTH = 36; // px of displacement at the very edge

// red carries the horizontal shift and green the vertical one, mid gray is no shift
function displacementMap(w: number, h: number) {
    const ex = EDGE / w;
    const ey = EDGE / h;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><defs><linearGradient id='x'><stop offset='0' stop-color='#f00'/><stop offset='${ex}' stop-color='#800000'/><stop offset='${1 - ex}' stop-color='#800000'/><stop offset='1' stop-color='#000'/></linearGradient><linearGradient id='y' x2='0' y2='1'><stop offset='0' stop-color='#0f0'/><stop offset='${ey}' stop-color='#008000'/><stop offset='${1 - ey}' stop-color='#008000'/><stop offset='1' stop-color='#000'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#x)'/><rect width='100%' height='100%' fill='url(#y)' style='mix-blend-mode:screen'/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// ponytail: user agent check. only chromium renders backdrop-filter: url(), and @supports cannot tell.
// other browsers keep the blur from the .glass class. replace with feature detection when one exists.
const canRefract = () =>
    /Chrome\//.test(navigator.userAgent) && !matchMedia("(prefers-reduced-transparency: reduce)").matches;

export default function Glass({ className, children, ...props }: ComponentProps<"div">) {
    const ref = useRef<HTMLDivElement>(null);
    const id = useId().replace(/[^a-zA-Z0-9]/g, "");
    const [size, setSize] = useState<{ w: number; h: number } | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || !canRefract()) return;
        const observer = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={cn("glass", className)}
            style={size ? { backdropFilter: `url(#${id}) blur(var(--glass-blur)) saturate(170%) brightness(var(--glass-brightness))` } : undefined}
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
                            href={displacementMap(size.w, size.h)}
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
                        />
                    </filter>
                </svg>
            )}
            {children}
        </div>
    );
}
