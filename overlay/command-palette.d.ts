declare const _default: Omit<{
    mixins: [{
        connected(this: import("@lightstart/light").default & {
            onClickOutside?: (e: Event) => void;
        }): void;
    } & {
        props?: {} | undefined;
        events?: {} | undefined;
    }, {
        connected(): void;
    } & {
        props?: {} | undefined;
        events?: {} | undefined;
    }];
    tag: string;
    icons: string[];
    style: boolean;
    props: {
        docs: Prop<SearchDoc[]>;
        suggestions: Prop<SearchDoc[]>;
        groups: Prop<string[]>;
        placeholder: string;
        shortcut: string;
        open: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        hideTrigger: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        compact: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        limit: number;
        renderResult: import("@lightstart/light/types").TypeDefinition<(...args: unknown[]) => unknown>;
        anchor: Prop<PaletteAnchor | null>;
        _placementStop: Prop<(() => void) | null>;
        _restoreOnClose: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, {
            readonly reactive: false;
            readonly defaultValue: false;
        }>;
    };
    events: {
        "command-select": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
    };
    _keys(): string[];
    connected(): void;
    firstUpdated(): void;
    /** @param {{ changedProps: Map<string, unknown> }} arg */
    updated({ changedProps }: {
        changedProps: Map<string, unknown>;
    }): void;
    _anchored(): boolean;
    /** @returns {HTMLElement | null} */
    _resolveAnchor(): HTMLElement | null;
    _placePanel(): void;
    _startPlacement(): void;
    _stopPlacement(): void;
    _restoreAnchorFocus(): void;
    onEscape(): void;
    /** @param {Event} e */
    onClickOutside(e: Event): void;
    _focusSearch(): void;
    /** @param {Event} e */
    _closed(e: Event): void;
    /** @param {CustomEvent<SearchDoc>} e */
    _select(e: CustomEvent<SearchDoc>): void;
    /** @param {string} placeholder */
    _search(placeholder: string): import("@lightstart/light/html").TemplateResult;
    _footer(): import("@lightstart/light/html").TemplateResult;
    render(): import("@lightstart/light/html").TemplateResult;
}, "events"> & {
    props?: {
        docs: Prop<SearchDoc[]>;
        suggestions: Prop<SearchDoc[]>;
        groups: Prop<string[]>;
        placeholder: string;
        shortcut: string;
        open: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        hideTrigger: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        compact: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        limit: number;
        renderResult: import("@lightstart/light/types").TypeDefinition<(...args: unknown[]) => unknown>;
        anchor: Prop<PaletteAnchor | null>;
        _placementStop: Prop<(() => void) | null>;
        _restoreOnClose: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, {
            readonly reactive: false;
            readonly defaultValue: false;
        }>;
    } | undefined;
    events?: {
        "command-select": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
    } | undefined;
    mixins?: [{
        connected(this: import("@lightstart/light").default & {
            onClickOutside?: (e: Event) => void;
        }): void;
    } & {
        props?: {} | undefined;
        events?: {} | undefined;
    }, {
        connected(): void;
    } & {
        props?: {} | undefined;
        events?: {} | undefined;
    }] | undefined;
};
export default _default;
import type { SearchDoc } from "../types.js";
import type { Prop } from "../types.js";
import type { PaletteAnchor } from "../types.js";
