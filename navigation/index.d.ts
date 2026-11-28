/**
 * The router configured now, as state: a link that resolved its URL before the
 * host's router was handed over (it rendered first) follows this and resolves
 * it again.
 * @type {import("../signals/index.js").Signal<Navigation>}
 */
export const configuredNavigation: import("../signals/index.js").Signal<Navigation>;
export function configureNavigation(router: Partial<Navigation>): void;
/** @type {Navigation} */
export const navigation: Navigation;
export default navigation;
import type { Navigation } from "./types.js";
