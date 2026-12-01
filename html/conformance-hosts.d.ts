/**
 * @typedef {{
 *   name: string,
 *   host: () => import("./host.js").Host & { onError: ((error: unknown) => void) | null },
 *   container: () => unknown,
 *   markup: (container: unknown) => string,
 *   text: (container: unknown) => string,
 *   elements: (container: unknown) => unknown[],
 *   tagOf: (el: unknown) => string,
 *   attribute: (el: unknown, name: string) => string | null,
 *   property: (el: unknown, name: string) => unknown,
 *   listenerCount: (el: unknown, name: string) => number,
 *   fire: (el: unknown, name: string, event: unknown) => number,
 *   remove: (node: unknown) => void,
 *   flush: () => Promise<void>,
 *   iterables: boolean,
 *   handlerThis: boolean,
 *   rawText: boolean,
 * }} HostAdapter
 */
/** @type {HostAdapter} */
export const markup: HostAdapter;
/** @type {HostAdapter} */
export const tdom: HostAdapter;
/** @type {HostAdapter[]} */
export const hosts: HostAdapter[];
export type HostAdapter = {
    name: string;
    host: () => import("./host.js").Host & {
        onError: ((error: unknown) => void) | null;
    };
    container: () => unknown;
    markup: (container: unknown) => string;
    text: (container: unknown) => string;
    elements: (container: unknown) => unknown[];
    tagOf: (el: unknown) => string;
    attribute: (el: unknown, name: string) => string | null;
    property: (el: unknown, name: string) => unknown;
    listenerCount: (el: unknown, name: string) => number;
    fire: (el: unknown, name: string, event: unknown) => number;
    remove: (node: unknown) => void;
    flush: () => Promise<void>;
    iterables: boolean;
    handlerThis: boolean;
    rawText: boolean;
};
