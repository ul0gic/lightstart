/**
 * @lightstart/light/controller/storage: Storage Adapters
 * localStorage, sessionStorage, resume and memory storage with signal
 * integration.
 */

import { withKeyedListeners, createLazyAdapter } from "./keyed-listeners.js";

                                                        

                                                                                             

const serialize = (value         ) => {
  if ((typeof value === "object" && value !== null) || Array.isArray(value))
    return JSON.stringify(value);

  return value          ;
};

const JSON_START = /^\s*(?:[[{"\-\d]|true|false|null)/;

const deserialize = (value               )          => {
  if (value === null) return null;
  if (!JSON_START.test(value)) return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

/**
 * Every browser-Storage touch is guarded: private mode, quota, and disabled
 * storage throw where the hand-rolled try/catch wrappers this adapter
 * replaces returned a default. `get` takes that default as its second arg.
 * `prefix` keeps every key under a namespace while the adapter still answers
 * the plain key, as `resume` does.
 */
export const createStorageAdapter = (storage             , name        , prefix = "")          => {
  const storedKey = (key        ) => `${prefix}${key}`;
  const adapter = withKeyedListeners({
    name,

    get(key        , defaultValue          = null) {
      try {
        const value = storage.getItem(storedKey(key));
        return value !== null ? deserialize(value) : defaultValue;
      } catch {
        return defaultValue;
      }
    },

    set(key        , value         ) {
      try {
        storage.setItem(storedKey(key), serialize(value));
        adapter.emit(key, value);
      } catch { }
      return { key };
    },

    remove(key        ) {
      try {
        storage.removeItem(storedKey(key));
      } catch { }
      adapter.emit(key, undefined);
      return { key };
    },

    has(key        ) {
      try {
        return storage.getItem(storedKey(key)) !== null;
      } catch {
        return false;
      }
    },

    keys() {
      try {
        return Object.keys(storage)
          .filter((key) => key.startsWith(prefix))
          .map((key) => key.slice(prefix.length));
      } catch {
        return [];
      }
    },

    entries()                           {
      return adapter.keys().map((key) => [key, adapter.get(key)]);
    },
  });

  return adapter;
};

const memoryStore                       = new Map();

/** A sync adapter over one in-memory map, shared by every binding that names it. */
export const memoryStorage = withKeyedListeners({
  name: "memory",

  get(key        ) {
    return memoryStore.get(key);
  },

  set(key        , value         ) {
    memoryStore.set(key, value);
    memoryStorage.emit(key, value);
    return { key };
  },

  remove(key        ) {
    memoryStore.delete(key);
    memoryStorage.emit(key, undefined);
    return { key };
  },

  has(key        ) {
    return memoryStore.has(key);
  },

  keys() {
    return [...memoryStore.keys()];
  },

  entries()                           {
    return [...memoryStore.entries()];
  },

  clear() {
    memoryStore.clear();
    memoryStorage._listeners.clear();
    memoryStorage._signals.clear();
  },
});

let localStorageAdapter                 = null;
let sessionStorageAdapter                 = null;
let resumeStorageAdapter                 = null;

const RESUME_PREFIX = "resume:";
let resumeNamespace = "";
let resumeRead = false;

const getLocalStorage = () => {
  if (!localStorageAdapter && typeof window !== "undefined")
    localStorageAdapter = createStorageAdapter(window.localStorage, "local");

  return localStorageAdapter || memoryStorage;
};

const getSessionStorage = () => {
  if (!sessionStorageAdapter && typeof window !== "undefined")
    sessionStorageAdapter = createStorageAdapter(window.sessionStorage, "session");

  return sessionStorageAdapter || memoryStorage;
};

const getResumeStorage = () => {
  resumeRead = true;
  if (!resumeStorageAdapter && typeof window !== "undefined")
    resumeStorageAdapter = createStorageAdapter(window.localStorage, "resume", `${RESUME_PREFIX}${resumeNamespace}:`);

  return resumeStorageAdapter || memoryStorage;
};

/**
 * Name the window whose keys `resumeStorage` reads and writes. A host sets it
 * before controllers bind, for example from the window's own id. The default
 * is "", which works in a plain tab.
 *
 * Changing the namespace once bindings exist is not supported: the adapter
 * was built under the first one. Calling this after the first use throws, as
 * does a namespace holding ":", the separator from the key.
 */
export const setResumeKey = (namespace        ) => {
  if (namespace.includes(":"))
    throw new Error("setResumeKey: a namespace may not contain \":\", which separates it from the key");
  if (resumeRead)
    throw new Error("setResumeKey: the resume adapter has already been read; set the resume key before any controller binds");
  resumeNamespace = namespace;
};

const resumeKeys = (storage             )           => {
  try {
    return Object.keys(storage).filter((key) => key.startsWith(RESUME_PREFIX));
  } catch {
    return [];
  }
};

const resumeNamespaceOf = (key        ) => {
  const rest = key.slice(RESUME_PREFIX.length);
  const end = rest.indexOf(":");
  return end === -1 ? rest : rest.slice(0, end);
};

/** Remove every key of one window's namespace, as when that window closes. */
export const clearResume = (namespace        ) => {
  if (typeof window === "undefined") return;
  const storage = window.localStorage;
  const prefix = `${RESUME_PREFIX}${namespace}:`;
  for (const key of resumeKeys(storage))
    if (key.startsWith(prefix))
      try {
        storage.removeItem(key);
      } catch { }
};

/** Remove every namespace's keys not in `keep`, so stale windows do not pile up. */
export const pruneResume = (keep                   ) => {
  if (typeof window === "undefined") return;
  const storage = window.localStorage;
  const kept = new Set(keep);
  for (const key of resumeKeys(storage))
    if (!kept.has(resumeNamespaceOf(key)))
      try {
        storage.removeItem(key);
      } catch { }
};

/** The browser's `localStorage` as a sync adapter, resolved on use; memory where there is no window. */
export const localStorage = createLazyAdapter("local", getLocalStorage);
/** The browser's `sessionStorage` as a sync adapter, resolved on use; memory where there is no window. */
export const sessionStorage = createLazyAdapter("session", getSessionStorage);
/**
 * `localStorage` under the current resume key, one namespace per window, so an
 * app that is removed and restarted comes back where it left off. A draft, a
 * selection, an open sheet, the scroll and a typed search belong here: `local`
 * is shared by every window and never cleared, and `session` does not survive
 * a new frame. Keys are stored as `resume:<namespace>:<key>`; memory where
 * there is no window.
 */
export const resumeStorage = createLazyAdapter("resume", getResumeStorage);
