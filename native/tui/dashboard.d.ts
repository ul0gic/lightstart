/**
 * @lightstart/light/native/tui/dashboard: a `pixel-canvas` element for light
 * views. It sizes a `PixelCanvas` to its laid-out box, calls its draw callback
 * on every paint, and writes the canvas into the frame, so the renderer's diff
 * sends only the cells that changed.
 */
import { PixelCanvas } from "./pixels.js";
import type { Clip } from "./paint.js";
import type { Screen } from "./screen.js";
import { View } from "./view.js";
/** A view whose box is a pixel canvas; `<pixel-canvas .draw=${fn} .background=${color}>` draws it. */
export declare class PixelCanvasElement extends View {
    draw: import("./view.js").Prop<(canvas: PixelCanvas) => void>;
    background: import("./view.js").Prop<number>;
    canvas: PixelCanvas;
    constructor();
    /** Ask for a frame, which paints and so draws the canvas again. */
    redraw(): void;
    paintInto(screen: Screen, clip: Clip, x: number, y: number, w: number, h: number): void;
}
