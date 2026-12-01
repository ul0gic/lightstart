declare const _default: Omit<{
    tag: string;
    style: boolean;
    props: {
        flipped: false;
        axis: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly defaultValue: "y";
            readonly enum: readonly ["x", "y"];
        }>;
    };
    events: {
        turn: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
    };
    /** @param {{ changedProps: Map<string, unknown> }} arg */
    updated({ changedProps }: {
        changedProps: Map<string, unknown>;
    }): void;
    readonly canTurn: boolean;
    turn(): boolean;
    render(): import("@lightstart/light/html").TemplateResult;
}, "events"> & {
    props?: {
        flipped: false;
        axis: import("@lightstart/light/types").DeclaredTypeDefinition<string, {
            readonly defaultValue: "y";
            readonly enum: readonly ["x", "y"];
        }>;
    } | undefined;
    events?: {
        turn: import("@lightstart/light/types").DeclaredTypeDefinition<boolean, import("@lightstart/light/types").TypeOptionsOrDefault>;
    } | undefined;
    mixins?: [] | undefined;
};
export default _default;
