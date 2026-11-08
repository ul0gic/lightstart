import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const listed = /** @type {Record<string, { module: string }>} */ (JSON.parse(readFileSync(join(HERE, "tags.json"), "utf8")));
const table = readFileSync(join(HERE, "elements.ts"), "utf8");
const ROW = /^ {2}"(lc-[a-z0-9-]+)": ComponentElement<typeof import\("\.\/([^"]+)"\)\.default>;$/gm;
const rows = [...table.matchAll(ROW)].map(([, tag, module]) => ({ tag, module }));
const tags = rows.map((row) => row.tag);
const loaded = Object.keys(listed);

test("the element table names every tag in tags.json, in its order, and no other", () => {
  const missing = loaded.filter((tag) => !tags.includes(tag));
  const extra = tags.filter((tag) => !loaded.includes(tag));
  assert.deepEqual(missing, [], `tags in tags.json with no element type: ${missing.join(", ")}`);
  assert.deepEqual(extra, [], `element types for tags tags.json does not list: ${extra.join(", ")}`);
  assert.deepEqual(tags, loaded);
});

test("each row takes its type from the module tags.json names for the tag", () => {
  const wrong = rows.filter((row) => listed[row.tag]?.module !== row.module).map((row) => row.tag);
  assert.deepEqual(wrong, []);
});
