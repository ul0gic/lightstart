/**
 * What `lc-form` hands a field's renderer, held by the type checker:
 * `npm run typecheck` fails when a line below stops meaning what it says.
 */

/** @import { FormField } from "../types.ts" */

/** @type {FormField} */
const field = { name: "links", type: "array" };

/** @type {string | undefined} */ export const message = field.errorMessage;
// @ts-expect-error the message is text
/** @type {number | undefined} */ export const notText = field.errorMessage;

/** @type {string | undefined} */ export const rowError = field.errors?.["links.0.url"];
// @ts-expect-error the errors are messages by path, not a list
/** @type {string[] | undefined} */ export const notList = field.errors;
