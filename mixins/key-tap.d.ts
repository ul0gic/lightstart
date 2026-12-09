export function withKeyTap({ key, onTap, enabled }: {
    key: string;
    onTap?: string;
    enabled?: string;
}): {
    connected(): void;
} & {
    props?: {} | undefined;
    events?: {} | undefined;
};
export default withKeyTap;
