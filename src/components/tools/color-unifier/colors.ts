import Color from "color";

export type Rgb = [number, number, number];

export type Quantized = {
    palette: Rgb[];
    counts: number[];
    // palette index per pixel, -1 for fully transparent pixels
    indices: Int16Array;
};

export type Group = { color: Rgb; members: number[] };

const SAMPLE_SIZE = 50_000;
const DIM = 0.25;

const pack = (r: number, g: number, b: number) => (r << 16) | (g << 8) | b;
const unpack = (c: number): Rgb => [(c >> 16) & 255, (c >> 8) & 255, c & 255];

export const toHex = (c: Rgb) => Color.rgb(c).hex();
export const fromHex = (hex: string) => Color(hex).rgb().array().map(Math.round) as Rgb;

export function quantize(data: Uint8ClampedArray, maxColors: number): Quantized {
    const exact = uniqueColors(data, maxColors);
    const palette = sortByHue(exact ? exact.map(unpack) : medianCut(sample(data), maxColors));
    const indices = new Int16Array(data.length / 4).fill(-1);
    const counts: number[] = new Array(palette.length).fill(0);
    const cache = new Map<number, number>();

    for (let i = 0; i < indices.length; i++) {
        const o = i * 4;
        if (data[o + 3] === 0) continue;
        const key = pack(data[o], data[o + 1], data[o + 2]);
        let index = cache.get(key);
        if (index === undefined) {
            index = nearest(palette, data[o], data[o + 1], data[o + 2]);
            cache.set(key, index);
        }
        indices[i] = index;
        counts[index]++;
    }

    return { palette, counts, indices };
}

// one bit per possible rgb value, 2MB no matter the image size
export function countColors(data: Uint8ClampedArray) {
    const seen = new Uint32Array((1 << 24) / 32);
    let count = 0;
    for (let o = 0; o < data.length; o += 4) {
        if (data[o + 3] === 0) continue;
        const key = pack(data[o], data[o + 1], data[o + 2]);
        const bit = 1 << (key & 31);
        if (seen[key >>> 5] & bit) continue;
        seen[key >>> 5] |= bit;
        count++;
    }
    return count;
}

// clusters not in `highlight` are drawn as dark gray so the highlighted ones stand out
export function recolor(data: Uint8ClampedArray, indices: Int16Array, colors: Rgb[], highlight: Uint8Array | null = null) {
    const out = new Uint8ClampedArray(data);
    for (let i = 0; i < indices.length; i++) {
        if (indices[i] < 0) continue;
        const c = colors[indices[i]];
        if (highlight && !highlight[indices[i]]) {
            const gray = (c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114) * DIM;
            out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = gray;
            continue;
        }
        out[i * 4] = c[0];
        out[i * 4 + 1] = c[1];
        out[i * 4 + 2] = c[2];
    }
    return out;
}

export const initialGroups = (palette: Rgb[]): Group[] => palette.map((color, i) => ({ color, members: [i] }));

export function mergeGroups(groups: Group[], selected: number[], color: Rgb): Group[] {
    const first = Math.min(...selected);
    const members = selected.flatMap((i) => groups[i].members).sort((a, b) => a - b);
    return groups.flatMap((g, i) => (i === first ? [{ color, members }] : selected.includes(i) ? [] : [g]));
}

export function restoreGroups(groups: Group[], selected: number[], palette: Rgb[]): Group[] {
    return groups.flatMap((g, i) => (selected.includes(i) ? g.members.map((m) => ({ color: palette[m], members: [m] })) : [g]));
}

export function clusterColors(groups: Group[], size: number): Rgb[] {
    const colors: Rgb[] = new Array(size);
    for (const g of groups) for (const m of g.members) colors[m] = g.color;
    return colors;
}

export function clusterMask(groups: Group[], selected: number[], size: number) {
    const mask = new Uint8Array(size);
    for (const i of selected) for (const m of groups[i]?.members ?? []) mask[m] = 1;
    return mask;
}

// null when the image has more than `limit` colors
function uniqueColors(data: Uint8ClampedArray, limit: number): number[] | null {
    const seen = new Set<number>();
    for (let o = 0; o < data.length; o += 4) {
        if (data[o + 3] === 0) continue;
        seen.add(pack(data[o], data[o + 1], data[o + 2]));
        if (seen.size > limit) return null;
    }
    return [...seen];
}

function sample(data: Uint8ClampedArray): Rgb[] {
    const total = data.length / 4;
    const step = Math.max(1, Math.floor(total / SAMPLE_SIZE));
    const out: Rgb[] = [];
    for (let i = 0; i < total; i += step) {
        const o = i * 4;
        if (data[o + 3] === 0) continue;
        out.push([data[o], data[o + 1], data[o + 2]]);
    }
    return out;
}

// ponytail: plain median cut, can return near-duplicate shades; add k-means refinement if palettes look redundant
function medianCut(pixels: Rgb[], maxColors: number): Rgb[] {
    const boxes = [pixels];
    while (boxes.length < maxColors) {
        let target = -1;
        let channel = 0;
        let widest = 0;
        boxes.forEach((box, i) => {
            for (let c = 0; c < 3; c++) {
                const range = spread(box, c);
                if (range > widest) {
                    widest = range;
                    target = i;
                    channel = c;
                }
            }
        });
        if (target === -1) break;

        const box = boxes[target].sort((a, b) => a[channel] - b[channel]);
        const mid = box.length >> 1;
        boxes.splice(target, 1, box.slice(0, mid), box.slice(mid));
    }
    return boxes.map(average);
}

function spread(box: Rgb[], channel: number) {
    let min = 255;
    let max = 0;
    for (const px of box) {
        if (px[channel] < min) min = px[channel];
        if (px[channel] > max) max = px[channel];
    }
    return max - min;
}

function average(box: Rgb[]): Rgb {
    const sum = [0, 0, 0];
    for (const px of box) for (let c = 0; c < 3; c++) sum[c] += px[c];
    return sum.map((s) => Math.round(s / box.length)) as Rgb;
}

function nearest(palette: Rgb[], r: number, g: number, b: number) {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < palette.length; i++) {
        const [pr, pg, pb] = palette[i];
        const dist = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
        if (dist < bestDist) {
            bestDist = dist;
            best = i;
        }
    }
    return best;
}

// hue order keeps shades of one color next to each other, grays go last
function sortByHue(palette: Rgb[]) {
    const key = (c: Rgb) => {
        const color = Color.rgb(c);
        const gray = color.chroma() < 8;
        return { gray: gray ? 1 : 0, h: gray ? 0 : color.hue(), l: color.lightness() };
    };
    return palette
        .map((c) => ({ c, k: key(c) }))
        .sort((a, b) => a.k.gray - b.k.gray || a.k.h - b.k.h || a.k.l - b.k.l)
        .map(({ c }) => c);
}
