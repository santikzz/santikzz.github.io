import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { Download, ImageUp, RotateCcw, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SliderRow from "@/components/tools/sonus/slider-row";
import { cn } from "@/lib/utils";
import {
    clusterColors,
    clusterMask,
    countColors,
    fromHex,
    initialGroups,
    mergeGroups,
    quantize,
    recolor,
    restoreGroups,
    toHex,
    type Group,
    type Quantized,
} from "./colors";

type Source = { name: string; width: number; height: number; data: Uint8ClampedArray; unique: number };

const MAX_PIXELS = 4096 * 4096;
const STOPS = [2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256];
const DEFAULT_STOP = 24;

// the last stop is "all" when the image has few enough colors to list them
function stopsFor(unique: number) {
    const stops = STOPS.filter((s) => s < unique);
    return unique <= STOPS[STOPS.length - 1] ? [...stops, unique] : stops;
}

function defaultStopIndex(stops: number[]) {
    const index = stops.indexOf(DEFAULT_STOP);
    return index === -1 ? stops.length - 1 : index;
}

export default function ColorUnifier() {
    const inputRef = useRef<HTMLInputElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [source, setSource] = useState<Source | null>(null);
    const [error, setError] = useState("");
    const [dragging, setDragging] = useState(false);
    const [stopIndex, setStopIndex] = useState(0);
    const [quantized, setQuantized] = useState<Quantized | null>(null);
    const [quantizedCount, setQuantizedCount] = useState(0);
    const [groups, setGroups] = useState<Group[]>([]);
    const [history, setHistory] = useState<Group[][]>([]);
    const [selected, setSelected] = useState<number[]>([]);
    const [pick, setPick] = useState("#000000");

    const stops = useMemo(() => stopsFor(source?.unique ?? 0), [source]);
    const colorCount = stops[stopIndex] ?? 0;
    const updating = quantized !== null && quantizedCount !== colorCount;

    useEffect(() => {
        if (!source) return;
        const timer = setTimeout(() => {
            const result = quantize(source.data, colorCount);
            setQuantized(result);
            setQuantizedCount(colorCount);
            setGroups(initialGroups(result.palette));
            setHistory([]);
            setSelected([]);
        }, 150);
        return () => clearTimeout(timer);
    }, [source, colorCount]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!source || !quantized || !canvas) return;
        const highlight = selected.length ? clusterMask(groups, selected, quantized.palette.length) : null;
        paint(canvas, source, quantized, groups, highlight);
    }, [source, quantized, groups, selected]);

    const counts = groups.map((g) => g.members.reduce((sum, m) => sum + (quantized?.counts[m] ?? 0), 0));
    const total = counts.reduce((a, b) => a + b, 0);

    const open = async (file: File | undefined) => {
        if (!file) return;
        setError("");
        if (!file.type.startsWith("image/")) return setError("This file is not an image. Open a PNG, JPG or WebP file.");

        try {
            const bitmap = await createImageBitmap(file);
            const { width, height } = bitmap;
            if (width * height > MAX_PIXELS) {
                bitmap.close();
                return setError("This image is too large. Use an image of 16 megapixels or less.");
            }
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            if (!ctx) throw new Error("no 2d context");
            ctx.drawImage(bitmap, 0, 0);
            bitmap.close();

            const data = ctx.getImageData(0, 0, width, height).data;
            const unique = countColors(data);
            setQuantized(null);
            setGroups([]);
            setHistory([]);
            setSelected([]);
            setStopIndex(defaultStopIndex(stopsFor(unique)));
            setSource({ name: file.name.replace(/\.[^.]+$/, ""), width, height, data, unique });
        } catch {
            setError("Could not read this image. The file can be damaged or in a format that the browser cannot open.");
        }
    };

    const onDrop = (e: DragEvent) => {
        e.preventDefault();
        setDragging(false);
        open(e.dataTransfer.files[0]);
    };

    const onDragLeave = (e: DragEvent) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
    };

    const toggle = (i: number) => {
        const next = selected.includes(i) ? selected.filter((s) => s !== i) : [...selected, i];
        setSelected(next);
        if (next.length === 0) return;
        const dominant = next.reduce((a, b) => (counts[b] > counts[a] ? b : a));
        setPick(toHex(groups[dominant].color));
    };

    const update = (next: Group[]) => {
        setHistory([...history, groups]);
        setGroups(next);
        setSelected([]);
    };

    const undo = () => {
        const previous = history.at(-1);
        if (!previous) return;
        setHistory(history.slice(0, -1));
        setGroups(previous);
        setSelected([]);
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") return setSelected([]);
            if (e.key.toLowerCase() !== "z" || !(e.ctrlKey || e.metaKey) || e.shiftKey) return;
            e.preventDefault();
            undo();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    // painted on a fresh canvas so the selection highlight never ends up in the file
    const download = () => {
        if (!source || !quantized) return;
        const canvas = document.createElement("canvas");
        paint(canvas, source, quantized, groups, null);
        canvas.toBlob((blob) => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `${source.name}-unified.png`;
            link.click();
            setTimeout(() => URL.revokeObjectURL(url));
        }, "image/png");
    };

    const openPicker = () => inputRef.current?.click();

    return (
        <div
            className="space-y-10"
            onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
            }}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
        >
            <header>
                <h1 className="font-heading text-3xl font-bold text-foreground">Color Unifier</h1>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
                    Open an image to see its main colors. Select similar shades and merge them into one
                    color that you pick. Made for AI-generated images, where one color often shows up as
                    many slightly different shades. The image stays in your browser.
                </p>
            </header>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                    open(e.target.files?.[0]);
                    e.target.value = "";
                }}
            />

            {error && (
                <p role="alert" className="text-sm text-destructive">
                    {error}
                </p>
            )}

            {!source ? (
                <button
                    type="button"
                    onClick={openPicker}
                    className={cn(
                        "flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed px-5 py-16 text-center transition-colors hover:border-primary focus-visible:border-primary focus-visible:outline-none",
                        dragging ? "border-primary" : "border-border",
                    )}
                >
                    <ImageUp className="size-6 text-muted-foreground" />
                    <span className="text-sm text-foreground">Drop an image here or click to open one</span>
                    <span className="text-xs text-muted-foreground">PNG, JPG or WebP, up to 16 megapixels</span>
                </button>
            ) : (
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
                    <section className="space-y-3">
                        <div
                            className={cn(
                                "rounded-xl border p-3 transition-colors",
                                dragging ? "border-primary" : "border-border",
                            )}
                        >
                            {quantized ? (
                                <canvas
                                    ref={canvasRef}
                                    role="img"
                                    aria-label={`${source.name} with the merged colors`}
                                    className={cn(
                                        "block h-auto max-h-[70vh] w-full object-contain transition-opacity",
                                        updating && "opacity-50",
                                    )}
                                />
                            ) : (
                                <p className="py-16 text-center text-xs text-muted-foreground">Reading colors...</p>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" onClick={openPicker}>
                                <ImageUp /> Open another
                            </Button>
                            <Button size="sm" onClick={download} disabled={!quantized || updating}>
                                <Download /> Download PNG
                            </Button>
                        </div>
                    </section>

                    <aside className="space-y-5 self-start rounded-xl border border-border p-5">
                        {stops.length > 1 && (
                            <div className="space-y-2">
                                <SliderRow
                                    label="colors"
                                    display={colorCount === source.unique ? `all ${colorCount}` : `${colorCount}`}
                                    value={stopIndex}
                                    min={0}
                                    max={stops.length - 1}
                                    step={1}
                                    onChange={setStopIndex}
                                />
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    The image has {source.unique.toLocaleString("en-US")} distinct colors. A new
                                    count clears your merges.
                                </p>
                            </div>
                        )}

                        {quantized && groups.length === 0 && (
                            <p className="text-xs text-muted-foreground">This image has no visible pixels.</p>
                        )}

                        <div className="-m-1 max-h-[min(30rem,60vh)] overflow-y-auto p-1 [scrollbar-color:var(--border)_transparent] scrollbar-thin">
                            <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-4">
                                {groups.map((g, i) => {
                                    const hex = toHex(g.color);
                                    const share = percent(counts[i], total);
                                    const isSelected = selected.includes(i);
                                    return (
                                        <button
                                            key={g.members[0]}
                                            type="button"
                                            onClick={() => toggle(i)}
                                            aria-pressed={isSelected}
                                            aria-label={`${hex}, ${share} of the image${g.members.length > 1 ? `, ${g.members.length} shades merged` : ""}`}
                                            title={hex}
                                            className="cursor-pointer space-y-1 text-left outline-none focus-visible:[&>span:first-child]:outline-2 focus-visible:[&>span:first-child]:outline-offset-2 focus-visible:[&>span:first-child]:outline-ring"
                                        >
                                            <span
                                                className={cn(
                                                    "relative block aspect-square border border-border",
                                                    isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                                                )}
                                                style={{ backgroundColor: hex }}
                                            >
                                                {g.members.length > 1 && (
                                                    <span className="absolute right-0 bottom-0 bg-background px-1 text-[10px] text-foreground">
                                                        {g.members.length}
                                                    </span>
                                                )}
                                            </span>
                                            <span
                                                className={cn(
                                                    "block text-[10px] tabular-nums",
                                                    isSelected ? "text-foreground" : "text-muted-foreground",
                                                )}
                                            >
                                                {share}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {selected.length === 0 ? (
                            <p className="border-t border-border pt-4 text-xs text-muted-foreground">
                                Click the shades that you want to merge.
                            </p>
                        ) : (
                            <div className="space-y-4 border-t border-border pt-4">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-foreground">{selected.length} selected</span>
                                    <Button variant="ghost" size="xs" onClick={() => setSelected([])}>
                                        Clear
                                    </Button>
                                </div>

                                <div className="space-y-2">
                                    <span className="text-xs text-muted-foreground">merge into</span>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {selected.map((i) => {
                                            const hex = toHex(groups[i].color);
                                            const isTarget = hex === pick.toUpperCase();
                                            return (
                                                <button
                                                    key={groups[i].members[0]}
                                                    type="button"
                                                    onClick={() => setPick(hex)}
                                                    aria-pressed={isTarget}
                                                    aria-label={`Use ${hex}`}
                                                    title={hex}
                                                    className={cn(
                                                        "size-7 cursor-pointer border border-border outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                                                        isTarget && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                                                    )}
                                                    style={{ backgroundColor: hex }}
                                                />
                                            );
                                        })}
                                    </div>
                                    <label className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
                                        <input
                                            type="color"
                                            value={pick}
                                            onChange={(e) => setPick(e.target.value)}
                                            className="h-8 w-12 cursor-pointer border border-border bg-background p-0.5"
                                        />
                                        <span className="tabular-nums text-foreground">{pick.toUpperCase()}</span>
                                        <span>or pick any color</span>
                                    </label>
                                </div>

                                <div className="flex gap-2">
                                    <Button size="sm" className="flex-1" onClick={() => update(mergeGroups(groups, selected, fromHex(pick)))}>
                                        {selected.length > 1 ? `Merge ${selected.length} shades` : "Recolor"}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        title="Give the selected colors their original shades"
                                        onClick={() => quantized && update(restoreGroups(groups, selected, quantized.palette))}
                                    >
                                        Restore
                                    </Button>
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-2 border-t border-border pt-4">
                            <Button variant="outline" size="sm" onClick={undo} disabled={history.length === 0} title="Undo (Ctrl+Z)">
                                <Undo2 /> Undo
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => quantized && update(initialGroups(quantized.palette))}
                                disabled={history.length === 0}
                            >
                                <RotateCcw /> Reset all
                            </Button>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}

function paint(canvas: HTMLCanvasElement, source: Source, quantized: Quantized, groups: Group[], highlight: Uint8Array | null) {
    const colors = clusterColors(groups, quantized.palette.length);
    const pixels = recolor(source.data, quantized.indices, colors, highlight);
    canvas.width = source.width;
    canvas.height = source.height;
    canvas.getContext("2d")?.putImageData(new ImageData(pixels, source.width, source.height), 0, 0);
}

function percent(count: number, total: number) {
    if (total === 0) return "0%";
    const value = (count / total) * 100;
    return value < 0.1 ? "<0.1%" : `${value.toFixed(1)}%`;
}
