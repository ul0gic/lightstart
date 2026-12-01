import { Screen } from "./screen.js";
export declare class VtScreen {
    screen: Screen;
    cols: number;
    rows: number;
    cursorX: number;
    cursorY: number;
    cursorVisible: boolean;
    title: string;
    mouseReporting: boolean;
    mouseMode: number;
    mouseEncoding: string;
    bracketedPaste: boolean;
    focusReporting: boolean;
    alternateScreen: boolean;
    synchronizedOutput: boolean;
    onClipboard: ((text: string) => void) | null;
    onNotification: ((title: string, body: string) => void) | null;
    onBell: (() => void) | null;
    /** An OSC sequence with a number the screen does not handle: its number and the payload after the first `;`. */
    onPrivate: ((code: number, data: string) => void) | null;
    private pending;
    private style;
    private regionTop;
    private regionBottom;
    private pendingWrap;
    private savedX;
    private savedY;
    private savedStyle;
    private savedWrap;
    private mainScreen;
    private mainX;
    private mainY;
    private mainStyle;
    private mainWrap;
    private lastX;
    private lastY;
    private lastGlyph;
    private lastWidth;
    private hasLast;
    constructor(cols: number, rows: number);
    /**
     * Feed a chunk of the program's output. A sequence split across two feeds
     * stays pending until the next one completes it.
     */
    feed(text: string): void;
    /**
     * Change the grid size, keeping the cells that still fit and clamping the
     * cursor; the scroll region returns to the whole screen.
     */
    resize(cols: number, rows: number): void;
    private resized;
    private writeText;
    private combine;
    private handleControl;
    private lineFeed;
    private reverseIndex;
    private copyRow;
    private blankRow;
    private scrollUp;
    private scrollDown;
    private insertLines;
    private deleteLines;
    private insertChars;
    private deleteChars;
    private saveCursor;
    private restoreCursor;
    private enterAlt;
    private leaveAlt;
    private reset;
    private parseEscape;
    private parseCsi;
    private parseOsc;
    private parseString;
    private handleCsi;
    private eraseDisplay;
    private eraseLine;
    private applySgr;
    private handleModes;
    private handleOsc;
    private notify;
    private decodeBase64;
}
