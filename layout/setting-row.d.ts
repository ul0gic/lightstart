declare const _default: Omit<{
    tag: string;
    style: boolean;
    props: {
        label: string;
        description: string;
        icon: string;
        inline: false;
        _labelId: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly attribute: false;
            readonly defaultValue: "";
        }>;
        _descriptionId: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly attribute: false;
            readonly defaultValue: "";
        }>;
    };
    connected(): void;
    firstUpdated(): void;
    /** @param {{ changedProps: Map<string, unknown> }} arg */
    updated({ changedProps }: {
        changedProps: Map<string, unknown>;
    }): void;
    _ensureIds(): void;
    _hasDescription(): boolean;
    /** @returns {HTMLSlotElement | null} */
    _controlSlot(): HTMLSlotElement | null;
    /** @returns {HTMLElement | null} */
    _control(): HTMLElement | null;
    _syncAria(): void;
    /** @param {MouseEvent} e */
    _labelClick(e: MouseEvent): void;
    render(): import("@lightstart/light/html").TemplateResult;
}, "events"> & {
    props?: {
        label: string;
        description: string;
        icon: string;
        inline: false;
        _labelId: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly attribute: false;
            readonly defaultValue: "";
        }>;
        _descriptionId: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly attribute: false;
            readonly defaultValue: "";
        }>;
    } | undefined;
    events?: {} | undefined;
    mixins?: [] | undefined;
};
export default _default;
