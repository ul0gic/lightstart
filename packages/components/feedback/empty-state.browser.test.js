import assert from "node:assert/strict";
import { after, afterEach, before, describe, it } from "node:test";
import View from "@lightstart/light";

const { default: emptyStateDef } = await import("./empty-state.js");

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

/** @type {Element[]} */
const mounted = [];

/**
 * @param {{ attrs?: Record<string, string>, vars?: Record<string, string> }} [init]
 */
const mount = async ({ attrs = {}, vars = {} } = {}) => {
  const wrap = document.createElement("div");
  for (const [name, value] of Object.entries(vars)) wrap.style.setProperty(name, value);
  const el = /** @type {HTMLElement & { $requestUpdate: () => Promise<unknown> }} */ (document.createElement("lc-empty-state"));
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  wrap.append(el);
  document.body.append(wrap);
  mounted.push(wrap);
  await tick();
  await el.$requestUpdate();
  await tick();
  const root = /** @type {HTMLElement} */ (el.querySelector("[part~=lc-empty-state-root]"));
  const description = /** @type {HTMLElement} */ (el.querySelector("[part~=lc-empty-state-description]"));
  return { el, root, description };
};

describe("@lightstart/light - lc-empty-state", () => {
  /** @type {HTMLLinkElement | null} */
  let css = null;

  before(() => {
    if (!customElements.get("lc-empty-state")) View.define("lc-empty-state", emptyStateDef);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("./empty-state.css", import.meta.url).href;
    document.head.append(link);
    css = link;
    return new Promise((resolve) => { link.onload = () => resolve(undefined); link.onerror = () => resolve(undefined); });
  });

  after(() => css?.remove());

  afterEach(async () => {
    for (const el of mounted.splice(0)) el.remove();
    await tick();
  });

  it("keeps its old alignment, centring and description by default", async () => {
    const { root, description } = await mount({ attrs: { title: "Nothing yet", description: "Start here." } });
    const style = getComputedStyle(description);

    assert.equal(getComputedStyle(root).alignItems, "center");
    assert.equal(getComputedStyle(root).textAlign, "center");
    assert.equal(style.opacity, "0.65");

    const old = await mount({
      attrs: { title: "Nothing yet", description: "Start here." },
      vars: {
        "--lc-empty-state-desc-max-width": "32ch",
        "--lc-empty-state-desc-line-height": "1.5",
      },
    });
    assert.equal(style.maxWidth, getComputedStyle(old.description).maxWidth);
    assert.equal(style.lineHeight, getComputedStyle(old.description).lineHeight);
  });

  it("dresses its alignment and description through its variables", async () => {
    const plain = await mount({ attrs: { title: "Nothing yet", description: "Start here." } });
    const changed = await mount({
      attrs: { title: "Nothing yet", description: "Start here." },
      vars: {
        "--lc-empty-state-align": "flex-end",
        "--lc-empty-state-text-align": "left",
        "--lc-empty-state-desc-opacity": "0.25",
        "--lc-empty-state-desc-max-width": "10ch",
        "--lc-empty-state-desc-line-height": "3",
      },
    });

    assert.equal(getComputedStyle(changed.root).alignItems, "flex-end");
    assert.equal(getComputedStyle(changed.root).textAlign, "left");
    const style = getComputedStyle(changed.description);
    assert.equal(style.opacity, "0.25");
    assert.notEqual(style.maxWidth, getComputedStyle(plain.description).maxWidth);
    assert.notEqual(style.lineHeight, getComputedStyle(plain.description).lineHeight);
  });
});

/** @param {string[]} names */
const loadStyles = async (...names) => {
  const css = (await Promise.all(names.map(async (name) =>
    (await fetch(new URL(`./${name}.css`, import.meta.url))).text()))).join("\n");
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
  await tick();
};

/**
 * @param {Record<string, string>} attrs
 * @param {string} [inner]
 */
const mountState = async (attrs, inner = "") => {
  const el = /** @type {HTMLElement & { $requestUpdate: () => Promise<unknown> }} */ (document.createElement("lc-empty-state"));
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  el.innerHTML = inner;
  document.body.append(el);
  mounted.push(el);
  await tick();
  await el.$requestUpdate();
  return el;
};

/** @param {Element} el */
const titleOf = (el) => /** @type {HTMLElement} */ (el.querySelector("[part~=lc-empty-state-title]"));

/** @param {Element} el */
const artOf = (el) => /** @type {HTMLElement} */ (el.querySelector("[part~=lc-empty-state-art]"));

const ART = '<svg slot="art" width="40" height="30" aria-hidden="true"><rect width="40" height="30"></rect></svg>';

describe("@lightstart/light - lc-empty-state art and title", () => {
  before(async () => {
    if (!customElements.get("lc-empty-state")) View.define("lc-empty-state", emptyStateDef);
    await loadStyles("empty-state");
  });

  afterEach(async () => {
    for (const el of mounted.splice(0)) el.remove();
    await tick();
  });

  it("renders the title as an h2 by default", async () => {
    const title = titleOf(await mountState({ title: "Nothing here" }));
    assert.equal(title.localName, "h2");
    assert.equal(title.textContent, "Nothing here");
    assert.ok(title.classList.contains("empty-state-title"));
  });

  it("heading-level picks the heading, and a level outside 1 to 6 falls back to h2", async () => {
    assert.equal(titleOf(await mountState({ title: "Nothing here", "heading-level": "3" })).localName, "h3");
    assert.equal(titleOf(await mountState({ title: "Nothing here", "heading-level": "6" })).localName, "h6");
    assert.equal(titleOf(await mountState({ title: "Nothing here", "heading-level": "7" })).localName, "h2");
    assert.equal(titleOf(await mountState({ title: "Nothing here", "heading-level": "0" })).localName, "h2");
    const el = await mountState({ title: "Nothing here" });
    el.setAttribute("heading-level", "4");
    await el.$requestUpdate();
    assert.equal(titleOf(el).localName, "h4");
    assert.equal(el.querySelectorAll("[part~=lc-empty-state-title]").length, 1);
  });

  it("the title's font family reads --lc-empty-state-title-font-family", async () => {
    const el = await mountState({ title: "Nothing here", style: "--lc-empty-state-title-font-family: monospace" });
    assert.equal(getComputedStyle(titleOf(el)).fontFamily, "monospace");
  });

  it("without art, the icon draws in the art wrapper as before", async () => {
    const el = await mountState({ title: "Nothing here", icon: "inbox" });
    const icon = el.querySelector("[part~=lc-empty-state-icon]");
    assert.ok(icon);
    assert.equal(icon.querySelector("lc-icon")?.getAttribute("name"), "inbox");
    assert.ok(artOf(el).contains(icon));
    assert.notEqual(getComputedStyle(artOf(el)).display, "none");
  });

  it("slotted art replaces the icon and comes before the title", async () => {
    const el = await mountState({ title: "Nothing here", icon: "inbox" }, ART);
    const svg = /** @type {Element} */ (el.querySelector("svg"));
    assert.equal(el.querySelector("[part~=lc-empty-state-icon]"), null);
    assert.ok(artOf(el).contains(svg));
    assert.ok(svg.compareDocumentPosition(titleOf(el)) & Node.DOCUMENT_POSITION_FOLLOWING);
    assert.ok(svg.getBoundingClientRect().bottom <= titleOf(el).getBoundingClientRect().top);
  });

  it("with neither art nor icon, the art wrapper takes no space", async () => {
    const el = await mountState({ title: "Nothing here" });
    assert.equal(getComputedStyle(artOf(el)).display, "none");
  });

  it("the default slot still fills the actions wrapper", async () => {
    const el = await mountState({ title: "Nothing here" }, `${ART}<button>Start</button>`);
    const button = /** @type {Element} */ (el.querySelector("button"));
    assert.ok(el.querySelector("[part~=lc-empty-state-actions]")?.contains(button));
  });
});

describe("@lightstart/light - lc-empty-state description colour", () => {
  before(async () => {
    if (!customElements.get("lc-empty-state")) View.define("lc-empty-state", emptyStateDef);
    await loadStyles("empty-state");
  });

  afterEach(async () => {
    for (const el of mounted.splice(0)) el.remove();
    await tick();
  });

  /** @param {Element} el */
  const descriptionOf = (el) => getComputedStyle(/** @type {HTMLElement} */ (el.querySelector("[part~=lc-empty-state-description]")));

  it("draws the description in a colour a theme sets", async () => {
    const el = await mountState({ title: "Nothing here", description: "Add one to begin." });
    el.style.setProperty("--lc-empty-state-desc-color", "rgb(10, 20, 30)");
    assert.equal(descriptionOf(el).color, "rgb(10, 20, 30)");
  });

  it("keeps the text colour at 0.65 when a theme sets neither", async () => {
    const el = await mountState({ title: "Nothing here", description: "Add one to begin." });
    el.style.setProperty("--lc-empty-state-color", "rgb(40, 50, 60)");
    const style = descriptionOf(el);
    assert.equal(style.color, "rgb(40, 50, 60)");
    assert.equal(style.opacity, "0.65");
  });
});
