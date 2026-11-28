declare const _default: Omit<{
    mixins: [{
        connected(): void;
    } & {
        props?: {} | undefined;
        events?: {} | undefined;
    }];
    tag: string;
    style: boolean;
    props: {
        open: false;
        contained: false;
        blurred: false;
        dismissible: true;
    };
    events: {
        dismiss: import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
    };
    connected(): void;
    _dismiss(): void;
    onEscape(): void;
}, "events"> & {
    props?: {
        open: false;
        contained: false;
        blurred: false;
        dismissible: true;
    } | undefined;
    events?: {
        dismiss: import("@lightstart/light/types").DeclaredTypeDefinition<Record<string, unknown>, import("@lightstart/light/types").TypeOptionsOrDefault>;
    } | undefined;
    mixins?: [{
        connected(): void;
    } & {
        props?: {} | undefined;
        events?: {} | undefined;
    }] | undefined;
};
export default _default;
