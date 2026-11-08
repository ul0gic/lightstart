import assert from "node:assert/strict";
import { afterEach, before, describe, it } from "node:test";
import View from "@lightstart/light";

const { default: alertDialogDef } = await import("./alert-dialog.js");

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

/** @type {Element[]} */
const mounted = [];

/** @param {Record<string, string>} attrs @param {string[]} [seen] */
const mount = async (attrs, seen = []) => {
  const host = /** @type {HTMLElement & { open: boolean, show(): void, close(): void, $requestUpdate(): Promise<void> }} */ (
    document.createElement("lc-alert-dialog")
  );
  for (const [name, value] of Object.entries(attrs)) host.setAttribute(name, value);
  for (const type of ["open", "close", "confirm", "cancel"]) host.addEventListener(type, () => seen.push(type));
  document.body.append(host);
  mounted.push(host);
  await tick();
  await host.$requestUpdate();
  return { host, dialog: /** @type {HTMLDialogElement} */ (host.querySelector("dialog")) };
};

/** @param {Record<string, string>} attrs */
const shown = async (attrs) => {
  const mountedDialog = await mount(attrs);
  mountedDialog.host.show();
  await mountedDialog.host.$requestUpdate();
  return mountedDialog;
};

/** @param {HTMLDialogElement} dialog @param {string} attr */
const textOf = (dialog, attr) => {
  const id = dialog.getAttribute(attr);
  return id ? document.getElementById(id)?.textContent?.trim() : undefined;
};

describe("@lightstart/light - lc-alert-dialog", () => {
  before(() => {
    if (!customElements.get("lc-alert-dialog")) View.define("lc-alert-dialog", alertDialogDef);
  });

  afterEach(async () => {
    for (const el of mounted.splice(0)) el.remove();
    await tick();
  });

  it("emits open once on show() and close once on close()", async () => {
    const seen = [];
    const { host, dialog } = await mount({ title: "Saved" }, seen);
    host.show();
    await host.$requestUpdate();
    assert.equal(dialog.open, true);
    assert.deepEqual(seen, ["open"]);
    host.close();
    await host.$requestUpdate();
    assert.equal(dialog.open, false);
    assert.deepEqual(seen, ["open", "close"]);
  });

  it("emits close then confirm once on the confirm button", async () => {
    const seen = [];
    const { host } = await mount({ title: "Delete?", "show-cancel": "" }, seen);
    host.show();
    await host.$requestUpdate();
    seen.length = 0;
    /** @type {HTMLButtonElement} */ (host.querySelector(".confirm")).click();
    await host.$requestUpdate();
    assert.deepEqual(seen, ["close", "confirm"]);
  });

  it("emits close then cancel once on Escape and on the cancel button", async () => {
    const seen = [];
    const { host, dialog } = await mount({ title: "Leave?", "show-cancel": "" }, seen);
    host.show();
    await host.$requestUpdate();
    seen.length = 0;
    dialog.dispatchEvent(new Event("cancel", { cancelable: true }));
    await host.$requestUpdate();
    assert.deepEqual(seen, ["close", "cancel"]);

    seen.length = 0;
    host.show();
    await host.$requestUpdate();
    seen.length = 0;
    /** @type {HTMLButtonElement} */ (host.querySelector(".cancel")).click();
    await host.$requestUpdate();
    assert.deepEqual(seen, ["close", "cancel"]);
  });

  it("opens and closes once through the open property", async () => {
    const seen = [];
    const { host, dialog } = await mount({ title: "Saved" }, seen);
    host.open = true;
    await host.$requestUpdate();
    assert.equal(dialog.open, true);
    host.open = false;
    await host.$requestUpdate();
    assert.equal(dialog.open, false);
    assert.deepEqual(seen, ["open", "close"]);
  });

  it("is an alertdialog named by its title and described by its message", async () => {
    const { dialog } = await shown({ title: "Delete this file?", message: "This cannot be undone." });

    assert.equal(dialog.open, true);
    assert.equal(dialog.getAttribute("role"), "alertdialog");
    assert.equal(textOf(dialog, "aria-labelledby"), "Delete this file?");
    assert.equal(textOf(dialog, "aria-describedby"), "This cannot be undone.");
  });

  it("is named by its message when it has no title", async () => {
    const { dialog } = await shown({ message: "This cannot be undone." });

    assert.equal(textOf(dialog, "aria-labelledby"), "This cannot be undone.");
    assert.equal(dialog.hasAttribute("aria-describedby"), false);
  });

  it("gives two dialogs distinct names", async () => {
    const a = await shown({ title: "First", message: "One" });
    const b = await shown({ title: "Second", message: "Two" });

    assert.notEqual(a.dialog.getAttribute("aria-labelledby"), b.dialog.getAttribute("aria-labelledby"));
    assert.equal(textOf(b.dialog, "aria-labelledby"), "Second");
  });

  it("focuses the cancel button on open when it is shown", async () => {
    const { host } = await shown({ title: "Leave?", "show-cancel": "" });
    assert.equal(document.activeElement, host.querySelector(".cancel"));
  });

  it("focuses the confirm button on open when there is no cancel", async () => {
    const { host } = await shown({ title: "Saved" });
    assert.equal(document.activeElement, host.querySelector(".confirm"));
  });

  it("draws a danger confirm without a status icon for confirm-variant danger", async () => {
    const { host } = await shown({ title: "Delete?", "confirm-variant": "danger", "show-cancel": "" });

    assert.equal(host.querySelector(".confirm")?.classList.contains("danger"), true);
    assert.equal(host.querySelector(".alert-dialog-icon"), null);
  });

  it("keeps variant error's icon and confirm, and adds danger only when asked", async () => {
    const error = await shown({ title: "Delete?", variant: "error" });
    assert.equal(error.host.querySelector(".alert-dialog-icon lc-icon")?.getAttribute("name"), "circle-x");
    assert.equal(error.host.querySelector(".confirm")?.classList.contains("danger"), false);

    const both = await shown({ title: "Delete?", variant: "error", "confirm-variant": "danger" });
    assert.equal(both.host.querySelector(".alert-dialog-icon lc-icon")?.getAttribute("name"), "circle-x");
    assert.equal(both.host.querySelector(".confirm")?.classList.contains("danger"), true);
  });
});
