/**
 * @lightstart/light/native/tui/pixels: a pixel canvas drawn with half blocks.
 * Each cell shows two stacked pixels as `▀`, its foreground the top pixel and
 * its background the bottom pixel, so a canvas of `cols` by `rows` cells is
 * `cols` by `rows * 2` pixels. Colors are packed the way `#rrggbb` is in
 * `color.ts`. The canvas draws a small bold pixel font, an area chart and a
 * sparkline, for terminal dashboards.
 */
import { Screen } from "./screen.js";
/** A truecolor packed the way `color.ts` packs a `#rrggbb`, with each channel clamped to 0..255. */
export declare const rgb: (r: number, g: number, b: number) => number;
/** The color `t` of the way from `a` (0) to `b` (1), channel by channel. */
export declare const mix: (a: number, b: number, t: number) => number;
/** How many cells wide `text` draws in the pixel font at `scale`. */
export declare const textWidth: (text: string, scale: number) => number;
/** The number of pixel rows `text` draws at `scale`. */
export declare const textHeight: (scale: number) => number;
export declare class PixelCanvas {
    cols: number;
    rows: number;
    width: number;
    height: number;
    pixels: Int32Array;
    constructor(cols: number, rows: number);
    clear(rgb: number): void;
    inside(x: number, y: number): boolean;
    set(x: number, y: number, rgb: number): void;
    get(x: number, y: number): number;
    blend(x: number, y: number, rgb: number, alpha: number): void;
    fillRect(x: number, y: number, w: number, h: number, rgb: number): void;
    paint(screen: Screen, left: number, top: number): void;
}
/** Draw `text` in the 5x7 pixel font at `x`, `y` (pixels), `scale` 1 or 2, scale 1 when not given. */
export declare const drawText: (canvas: PixelCanvas, x: number, y: number, text: string, rgb: number, scale?: number) => void;
/** An area chart of `values` (oldest first) in the `w` by `h` pixel box at `x`, `y`: each column from the bottom to its value scaled to `top`, colored from `rgbBottom` to `rgbTop`, the top edge brighter, the first quarter faded in over the background. */
export declare const areaChart: (canvas: PixelCanvas, x: number, y: number, w: number, h: number, values: number[], top: number, rgbTop: number, rgbBottom: number) => void;
/**
 * A stacked area chart: `series` are cumulative boundaries from the bottom up,
 * so column `i` of series `j` fills from the value series `j - 1` for that
 * column to its own, with the `[top, bottom]` gradient of `colors[j]`.
 */
export declare const stackedArea: (canvas: PixelCanvas, x: number, y: number, w: number, h: number, series: number[][], top: number, colors: number[][]) => void;
/** The 5-step color of `heatColor` at `t` (0..1) between `dark` and `bright`. */
export declare const heatColor: (t: number, dark: number, bright: number) => number;
/** A `cols` by `rows` heatmap in the `w` by `h` pixel box at `x`, `y`, each cell a filled block with `gap` pixels between cells, colored in 5 steps by its value over `max`. */
export declare const heatmap: (canvas: PixelCanvas, x: number, y: number, w: number, h: number, values: number[], cols: number, rows: number, max: number, dark: number, bright: number, gap?: number) => void;
/** The heatmap's legend: the 5 steps from `dark` to `bright` across `w`, each `h` pixels tall, `gap` apart. */
export declare const heatLegend: (canvas: PixelCanvas, x: number, y: number, w: number, h: number, dark: number, bright: number, gap?: number) => void;
/** A soft halo of `color` around the pixel at `x`, `y`, fading with distance to `radius`, with a bright one-pixel dot at the center. */
export declare const glow: (canvas: PixelCanvas, x: number, y: number, radius: number, color: number) => void;
/** The default colors a strip's `colorIndex` chooses from. */
export declare const STRIP_COLORS: number[];
/** A live strip of short marks in the `w` by `h` pixel box at `x`, `y`: each mark's `[column, row, colorIndex, age]` draws a two-pixel run that fades as its age grows. */
export declare const strip: (canvas: PixelCanvas, x: number, y: number, w: number, h: number, marks: number[][]) => void;
/** A bar of `fraction` cells: full blocks and, when it ends partway through a cell, one of `▏▎▍▌▋▊▉`, so `barText(2.25, 4)` is `██▎`. */
export declare const barText: (fraction: number, cells: number) => string;
