import assert from "node:assert/strict";
import { afterEach, before, describe, it } from "node:test";
import View from "@lightstart/light";

const { default: switchDef } = await import("./switch.js");

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

/** @type {Element[]} */
const mounted = [];

/** @param {Record<string, string>} [attrs] */
const mount = async (attrs = {}) => {
  const el = /** @type {HTMLElement & { checked: boolean, $requestUpdate: () => Promise<unknown> }} */ (document.createElement("lc-switch"));
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  document.body.append(el);
  mounted.push(el);
  await el.$requestUpdate();
  await tick();
  return el;
};

/** @param {Element} el @returns {HTMLInputElement} */
const nativeOf = (el) => {
  const input = el.querySelector("input.switch-native");
  if (!(input instanceof HTMLInputElement)) throw new Error("no native input");
  return input;
};

describe("lc-switch", () => {
  before(() => {
    if (!customElements.get("lc-switch")) View.define(switchDef);
  });

  afterEach(() => {
    for (const el of mounted.splice(0)) el.remove();
  });

  it("is a switch to assistive technology", async () => {
    const el = await mount();
    assert.equal(nativeOf(el).getAttribute("role"), "switch");
  });

  it("gives its native input the name and description its host is given", async () => {
    const el = await mount({ "aria-label": "Wi-Fi" });
    assert.equal(nativeOf(el).getAttribute("aria-label"), "Wi-Fi");
    el.setAttribute("aria-labelledby", "row-label");
    el.setAttribute("aria-describedby", "row-description");
    el.removeAttribute("aria-label");
    await tick();
    const input = nativeOf(el);
    assert.equal(input.getAttribute("aria-labelledby"), "row-label");
    assert.equal(input.getAttribute("aria-describedby"), "row-description");
    assert.equal(input.hasAttribute("aria-label"), false);
  });

  it("reports a change with its new state", async () => {
    const el = await mount();
    /** @type {unknown[]} */
    const seen = [];
    el.addEventListener("change", (event) => seen.push(/** @type {CustomEvent} */ (event).detail));
    nativeOf(el).click();
    await tick();
    assert.equal(el.checked, true);
    assert.deepEqual(seen, [{ checked: true }]);
  });
});

/** @typedef {HTMLElement & { checked: boolean, hint: string | null, $requestUpdate: () => Promise<unknown> }} Switch */

/** @param {Record<string, string>} [attrs] */
const mountHinted = async (attrs = {}) => {
  const el = /** @type {Switch} */ (document.createElement("lc-switch"));
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  document.body.append(el);
  mounted.push(el);
  await tick();
  await el.$requestUpdate();
  return el;
};

/** @param {Element} el */
const control = (el) => /** @type {HTMLInputElement} */ (el.querySelector("input.switch-native"));

/** @param {Element} el */
const describedBy = (el) => (control(el).getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id));

describe("@lightstart/light - lc-switch hint", () => {
  before(() => {
    if (!customElements.get("lc-switch")) View.define("lc-switch", switchDef);
  });

  afterEach(async () => {
    for (const el of mounted.splice(0)) el.remove();
    await tick();
  });

  it("draws the hint after the label and names it to the switch", async () => {
    const el = await mountHinted({ label: "Email updates", hint: "Once a week." });
    const hint = /** @type {HTMLElement} */ (el.querySelector(".switch-hint"));
    assert.equal(hint.textContent, "Once a week.");
    assert.deepEqual(describedBy(el), [hint]);
    assert.equal(el.querySelector("label .switch-hint"), null, "the hint stays out of the label, so out of the name");
    assert.equal(el.querySelector("label")?.textContent?.trim(), "Email updates");
  });

  it("two switches with hints name their own", async () => {
    const one = await mountHinted({ label: "One", hint: "First." });
    const two = await mountHinted({ label: "Two", hint: "Second." });
    assert.notEqual(control(one).getAttribute("aria-describedby"), control(two).getAttribute("aria-describedby"));
    assert.equal(describedBy(two)[0]?.textContent, "Second.");
  });

  it("clearing the hint removes it and the description", async () => {
    const el = await mountHinted({ label: "Email updates", hint: "Once a week." });
    el.hint = "";
    await el.$requestUpdate();
    assert.equal(el.querySelector(".switch-hint"), null);
    assert.equal(control(el).hasAttribute("aria-describedby"), false);
  });

  it("a hint carrying markup shows its characters", async () => {
    const el = await mountHinted({ hint: "<b>x</b>" });
    const hint = /** @type {HTMLElement} */ (el.querySelector(".switch-hint"));
    assert.equal(hint.textContent, "<b>x</b>");
    assert.equal(hint.querySelector("b"), null);
  });

  it("without a hint, or with an empty one, the switch has no hint and no description", async () => {
    for (const attrs of [{ label: "Email updates" }, { label: "Email updates", hint: "" }]) {
      const el = await mountHinted(attrs);
      assert.equal(el.querySelector(".switch-hint"), null);
      assert.equal(control(el).hasAttribute("aria-describedby"), false);
    }
  });

  it("names the hint after the description its host is given", async () => {
    const el = await mountHinted({ label: "Email updates", hint: "Once a week.", "aria-describedby": "row-description" });
    const hint = /** @type {HTMLElement} */ (el.querySelector(".switch-hint"));
    assert.equal(control(el).getAttribute("aria-describedby"), `row-description ${hint.id}`);
    el.removeAttribute("aria-describedby");
    await tick();
    assert.equal(control(el).getAttribute("aria-describedby"), hint.id);
  });

  it("toggling a hinted switch still reports its state", async () => {
    const el = await mountHinted({ label: "Email updates", hint: "Once a week." });
    /** @type {boolean[]} */
    const seen = [];
    el.addEventListener("change", (e) => seen.push(/** @type {CustomEvent<{ checked: boolean }>} */ (e).detail.checked));
    control(el).click();
    await tick();
    assert.equal(el.checked, true);
    assert.deepEqual(seen, [true]);
  });
});
