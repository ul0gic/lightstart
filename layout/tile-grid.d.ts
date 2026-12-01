declare const _default: Omit<{
    tag: string;
    style: boolean;
    props: {
        columns: number;
        gap: number;
        fit: false;
        dockSteps: number;
        _last: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly attribute: false;
            readonly defaultValue: "";
        }>;
        _watchMembers: import("../types.js").Prop<(() => void) | null>;
    };
    events: {
        "grid-layout": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, {}>;
    };
    connected(): void;
    updated(): void;
    _layout(): void;
    render(): import("@lightstart/light/html").TemplateResult;
}, "events"> & {
    props?: {
        columns: number;
        gap: number;
        fit: false;
        dockSteps: number;
        _last: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly reactive: false;
            readonly attribute: false;
            readonly defaultValue: "";
        }>;
        _watchMembers: import("../types.js").Prop<(() => void) | null>;
    } | undefined;
    events?: {
        "grid-layout": import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, {}>;
    } | undefined;
    mixins?: [] | undefined;
};
export default _default;
