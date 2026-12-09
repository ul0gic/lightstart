/**
 * @lightstart/light/controller/storage: Storage Adapters
 * localStorage, sessionStorage, resume and memory storage with signal
 * integration.
 */
import type { Adapter, StorageArea } from "../types.js";
/**
 * Every browser-Storage touch is guarded: private mode, quota, and disabled
 * storage throw where the hand-rolled try/catch wrappers this adapter
 * replaces returned a default. `get` takes that default as its second arg.
 * `prefix` keeps every key under a namespace while the adapter still answers
 * the plain key, as `resume` does.
 */
export declare const createStorageAdapter: (storage: StorageArea, name: string, prefix?: string) => Adapter;
/** A sync adapter over one in-memory map, shared by every binding that names it. */
export declare const memoryStorage: {
    name: string;
    get(key: string): unknown;
    set(key: string, value: unknown): {
        key: string;
    };
    remove(key: string): {
        key: string;
    };
    has(key: string): boolean;
    keys(): string[];
    entries(): Array<[string, unknown]>;
    clear(): void;
} & Adapter;
/**
 * Name the window whose keys `resumeStorage` reads and writes. A host sets it
 * before controllers bind, for example from the window's own id. The default
 * is "", which works in a plain tab.
 *
 * Changing the namespace once bindings exist is not supported: the adapter
 * was built under the first one. Calling this after the first use throws, as
 * does a namespace holding ":", the separator from the key.
 */
export declare const setResumeKey: (namespace: string) => void;
/** Remove every key of one window's namespace, as when that window closes. */
export declare const clearResume: (namespace: string) => void;
/** Remove every namespace's keys not in `keep`, so stale windows do not pile up. */
export declare const pruneResume: (keep: readonly string[]) => void;
/** The browser's `localStorage` as a sync adapter, resolved on use; memory where there is no window. */
export declare const localStorage: Adapter;
/** The browser's `sessionStorage` as a sync adapter, resolved on use; memory where there is no window. */
export declare const sessionStorage: Adapter;
/**
 * `localStorage` under the current resume key, one namespace per window, so an
 * app that is removed and restarted comes back where it left off. A draft, a
 * selection, an open sheet, the scroll and a typed search belong here: `local`
 * is shared by every window and never cleared, and `session` does not survive
 * a new frame. Keys are stored as `resume:<namespace>:<key>`; memory where
 * there is no window.
 */
export declare const resumeStorage: Adapter;
