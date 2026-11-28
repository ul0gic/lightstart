declare const _default: Omit<{
    tag: string;
    props: {
        _tabsBaseId: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly defaultValue: "";
        }>;
        _raf: import("@lightstart/light/types").DeclaredTypeDefinition<number, {
            readonly reactive: false;
            readonly defaultValue: 0;
        }>;
        _suppressClick: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, {
            readonly attribute: false;
            readonly defaultValue: false;
            readonly reactive: false;
        }>;
        activeTab: number;
        tabs: Prop<TabItem[]>;
        variant: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly defaultValue: "default";
            readonly enum: readonly ["default", "pills", "underline"];
        }>;
        vertical: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        responsive: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        reorderable: false;
        fullWidth: false;
    };
    events: {
        "tab-change": import("@lightstart/light/types").DeclaredTypeDefinition<number, import("@lightstart/light/types").TypeOptionsOrDefault>;
        "tab-close": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
        "tab-reorder": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
    };
    style: boolean;
    connected(): void;
    /** @param {{ changedProps: Map<string, unknown> }} arg */
    updated({ changedProps }: {
        changedProps: Map<string, unknown>;
    }): void;
    firstUpdated(): void;
    _listenTabSlot(): void;
    /** @returns {HTMLElement[]} */
    _tabEls(): HTMLElement[];
    /** @param {EventTarget | null} node @returns {HTMLElement | null} */
    _tabFromNode(node: EventTarget | null): HTMLElement | null;
    /** @param {EventTarget[]} path @param {HTMLElement[]} tabs */
    _indexFromPath(path: EventTarget[], tabs: HTMLElement[]): number;
    /** @param {HTMLElement} tab */
    _isClosable(tab: HTMLElement): boolean;
    /** @param {HTMLElement} tab @param {number} index */
    _tabId(tab: HTMLElement, index: number): string | null;
    /** @param {number} index */
    _emitClose(index: number): void;
    /** @param {number} from @param {number} to */
    _emitReorder(from: number, to: number): void;
    /** @param {string} key */
    _reorderStep(key: string): 1 | 0 | -1;
    equalizeTabWidths(): void;
    updateActivePanels(): void;
    /** @param {MouseEvent} e */
    selectTab(e: MouseEvent): void;
    /** @param {MouseEvent} e */
    _onTabListClick(e: MouseEvent): void;
    /** @param {MouseEvent} e */
    _onAuxClick(e: MouseEvent): void;
    /** @param {PointerEvent} e */
    _onPointerDown(e: PointerEvent): void;
    /** @param {TabItem} tab */
    _renderDataTab(tab: TabItem): import("@lightstart/light/html").TemplateResult;
    render(): import("@lightstart/light/html").TemplateResult;
}, "events"> & {
    props?: {
        _tabsBaseId: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly defaultValue: "";
        }>;
        _raf: import("@lightstart/light/types").DeclaredTypeDefinition<number, {
            readonly reactive: false;
            readonly defaultValue: 0;
        }>;
        _suppressClick: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, {
            readonly attribute: false;
            readonly defaultValue: false;
            readonly reactive: false;
        }>;
        activeTab: number;
        tabs: Prop<TabItem[]>;
        variant: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly defaultValue: "default";
            readonly enum: readonly ["default", "pills", "underline"];
        }>;
        vertical: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        responsive: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
        reorderable: false;
        fullWidth: false;
    } | undefined;
    events?: {
        "tab-change": import("@lightstart/light/types").DeclaredTypeDefinition<number, import("@lightstart/light/types").TypeOptionsOrDefault>;
        "tab-close": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
        "tab-reorder": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
    } | undefined;
    mixins?: [] | undefined;
};
export default _default;
import type { TabItem } from "../types.js";
import type { Prop } from "../types.js";
