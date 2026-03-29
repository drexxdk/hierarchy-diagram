"use client";

import { LitElement, css, html, nothing } from "lit";
import type { TemplateResult } from "lit";

type BorderStyle = "solid" | "dashed" | "dotted";

type TreeItemModel = {
  slotName: string;
  children: TreeItemModel[];
};

const IS_DEVELOPMENT = process.env.NODE_ENV !== "production";
const VALID_BORDER_STYLES = new Set<BorderStyle>(["solid", "dashed", "dotted"]);

function clampNonNegative(value: number, fallback: number) {
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

function normalizeBorderStyle(
  value: unknown,
  fallback: BorderStyle,
): BorderStyle {
  return typeof value === "string" &&
    VALID_BORDER_STYLES.has(value as BorderStyle)
    ? (value as BorderStyle)
    : fallback;
}

function isElementTag(element: Element, tagName: string) {
  return element.tagName.toLowerCase() === tagName;
}

class SmartTreeListElement extends HTMLElement {}

class SmartTreeItemElement extends HTMLElement {}

class SmartTreeNodeElement extends HTMLElement {
  connectedCallback() {
    if (!this.style.display) {
      this.style.display = "contents";
    }
  }
}

export class SmartTreeElement extends LitElement {
  static properties = {
    lineWidth: { type: Number, attribute: "line-width", reflect: true },
    lineColor: { type: String, attribute: "line-color", reflect: true },
    cardColor: { type: String, attribute: "card-color", reflect: true },
    cardBorderRadius: {
      type: Number,
      attribute: "card-border-radius",
      reflect: true,
    },
    lineBorderRadius: {
      type: Number,
      attribute: "line-border-radius",
      reflect: true,
    },
    seperator: { type: Number, attribute: "seperator", reflect: true },
    padding: { type: Number, attribute: "padding", reflect: true },
    lineBorderStyle: {
      type: String,
      attribute: "line-border-style",
      reflect: true,
    },
    cardbackgroundColor: {
      type: String,
      attribute: "cardbackground-color",
      reflect: true,
    },
    cardBorderStyle: {
      type: String,
      attribute: "card-border-style",
      reflect: true,
    },
    _ready: { state: true },
    _lineWidthDpi: { state: true },
    _treeModel: { state: true },
  };

  static styles = css`
    :host {
      --tree-padding: 20px;
      --tree-seperator: 20px;
      --tree-line-color: white;
      --tree-line-width: 2px;
      --_tree-line-half: calc(var(--tree-line-width) / 2);
      --tree-line-border-radius: 10px;
      --tree-line-border-style: solid;
      --tree-card-color: white;
      --tree-card-background-color: rgb(255 255 255 / 0.3);
      --tree-card-border-radius: 8px;
      --tree-card-border-style: solid;
      --_r: min(var(--tree-line-border-radius), calc(var(--tree-seperator)));
      display: block;
      box-sizing: border-box;
    }

    .tree {
      display: block;
      width: max-content;
      min-width: 100%;
      box-sizing: border-box;
    }

    .tree > ul ul > li {
      padding-top: calc(var(--tree-seperator) + var(--tree-line-width));
    }

    .tree > ul ul > li:not(:only-child)::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      border-top: var(--tree-line-width) var(--tree-line-border-style)
        var(--tree-line-color);
    }

    .tree > ul ul > li:not(:only-child):first-child::before {
      left: calc(50% + var(--_tree-line-half) * -1);
      height: calc(
        var(--_r) + var(--tree-line-width) + var(--tree-seperator) - var(--_r)
      );
      border-left: var(--tree-line-width) var(--tree-line-border-style)
        var(--tree-line-color);
      border-top-left-radius: var(--_r);
    }

    .tree > ul ul > li:not(:only-child):last-child::before {
      right: calc(50% - var(--tree-seperator) / 2 - var(--_tree-line-half));
      height: calc(
        var(--_r) + var(--tree-line-width) + var(--tree-seperator) - var(--_r)
      );
      border-right: var(--tree-line-width) var(--tree-line-border-style)
        var(--tree-line-color);
      border-top-right-radius: var(--_r);
    }

    .tree > ul ul > li:not(:first-child):not(:last-child) > code::before,
    .tree > ul ul > li:only-child > code::before {
      content: "";
      position: absolute;
      left: calc(50% - var(--_tree-line-half));
      bottom: calc(100% + var(--tree-line-width));
      border-left: var(--tree-line-width) var(--tree-line-border-style)
        var(--tree-line-color);
    }

    .tree > ul ul > li:not(:first-child):not(:last-child) > code::before {
      height: var(--tree-seperator);
    }

    .tree > ul ul > li:only-child > code::before {
      height: calc(var(--tree-seperator) * 2 + var(--tree-line-width));
    }

    .tree code {
      border: var(--tree-line-width) var(--tree-card-border-style)
        var(--tree-card-color);
      border-radius: var(--tree-card-border-radius);
      display: inline-flex;
      position: relative;
      padding: 10px;
      background-color: var(--tree-card-background-color);
    }

    .tree ul {
      position: relative;
      display: table;
      text-align: center;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .tree > ul {
      padding: var(--tree-padding);
    }

    .tree li {
      position: relative;
      display: table-cell;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .tree li + li {
      padding-left: var(--tree-seperator);
    }

    .tree li > ul {
      padding-top: var(--tree-seperator);
    }

    .tree li > ul:not([data-single-child])::before {
      content: "";
      position: absolute;
      left: calc(50% - var(--_tree-line-half));
      top: 0;
      height: var(--tree-seperator);
      border-left: var(--tree-line-width) var(--tree-line-border-style)
        var(--tree-line-color);
    }

    .loading[hidden],
    .tree[hidden] {
      display: none;
    }
  `;

  lineWidth = 2;
  lineColor = "#fff";
  cardColor = "#fff";
  cardBorderRadius = 8;
  lineBorderRadius = 8;
  seperator = 20;
  padding = 20;
  lineBorderStyle: BorderStyle = "solid";
  cardbackgroundColor = "rgb(255 255 255 / 0.3)";
  cardBorderStyle: BorderStyle = "solid";
  protected _ready = false;
  protected _lineWidthDpi = 2;
  protected _treeModel: TreeItemModel[] = [];

  private _nextSlotId = 0;
  private _treePrepared = false;
  private _lastValidationDigest = "";

  private readonly handleViewportChange = () => {
    this.updateLineWidthDpi();
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("resize", this.handleViewportChange);
    window.addEventListener("orientationchange", this.handleViewportChange);
    this.updateLineWidthDpi();
    this.applyCssVariables();

    queueMicrotask(() => {
      this.prepareTree();
      requestAnimationFrame(() => {
        this._ready = true;
      });
    });
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this.handleViewportChange);
    window.removeEventListener("orientationchange", this.handleViewportChange);
    super.disconnectedCallback();
  }

  updated() {
    this.updateLineWidthDpi();
    this.applyCssVariables();
    this.applyValidation(this.getPropValidationMessages());
  }

  private updateLineWidthDpi() {
    const lineWidth = clampNonNegative(Number(this.lineWidth), 2);
    const dpr = window.devicePixelRatio || 1;
    const effective = Math.ceil(lineWidth * dpr) / dpr;

    if (this._lineWidthDpi !== effective) {
      this._lineWidthDpi = effective;
    }
  }

  private applyCssVariables() {
    const normalizedLineWidth = clampNonNegative(Number(this.lineWidth), 2);
    const normalizedCardBorderRadius = clampNonNegative(
      Number(this.cardBorderRadius),
      8,
    );
    const normalizedLineBorderRadius = clampNonNegative(
      Number(this.lineBorderRadius),
      8,
    );
    const normalizedSeperator = clampNonNegative(Number(this.seperator), 20);
    const normalizedPadding = clampNonNegative(Number(this.padding), 20);
    const normalizedLineBorderStyle = normalizeBorderStyle(
      this.lineBorderStyle,
      "solid",
    );
    const normalizedCardBorderStyle = normalizeBorderStyle(
      this.cardBorderStyle,
      "solid",
    );

    this.style.setProperty("--tree-line-color", this.lineColor || "#fff");
    this.style.setProperty("--tree-card-color", this.cardColor || "#fff");
    this.style.setProperty(
      "--tree-card-border-radius",
      `${normalizedCardBorderRadius}px`,
    );
    this.style.setProperty(
      "--tree-line-border-radius",
      `${normalizedLineBorderRadius}px`,
    );
    this.style.setProperty("--tree-seperator", `${normalizedSeperator}px`);
    this.style.setProperty("--tree-padding", `${normalizedPadding}px`);
    this.style.setProperty(
      "--tree-line-width",
      `${this._lineWidthDpi || normalizedLineWidth}px`,
    );
    this.style.setProperty(
      "--tree-line-border-style",
      normalizedLineBorderStyle,
    );
    this.style.setProperty(
      "--tree-card-background-color",
      this.cardbackgroundColor || "rgb(255 255 255 / 0.3)",
    );
    this.style.setProperty(
      "--tree-card-border-style",
      normalizedCardBorderStyle,
    );
  }

  private getPropValidationMessages() {
    const messages: string[] = [];
    const lineWidthIsValid =
      Number.isFinite(Number(this.lineWidth)) && Number(this.lineWidth) >= 0;
    const cardRadiusIsValid =
      Number.isFinite(Number(this.cardBorderRadius)) &&
      Number(this.cardBorderRadius) >= 0;
    const lineRadiusIsValid =
      Number.isFinite(Number(this.lineBorderRadius)) &&
      Number(this.lineBorderRadius) >= 0;
    const seperatorIsValid =
      Number.isFinite(Number(this.seperator)) && Number(this.seperator) >= 0;
    const paddingIsValid =
      Number.isFinite(Number(this.padding)) && Number(this.padding) >= 0;
    const lineBorderStyleIsValid = VALID_BORDER_STYLES.has(
      this.lineBorderStyle as BorderStyle,
    );
    const cardBorderStyleIsValid = VALID_BORDER_STYLES.has(
      this.cardBorderStyle as BorderStyle,
    );

    if (!lineWidthIsValid)
      messages.push("lineWidth must be a non-negative number.");
    if (!cardRadiusIsValid)
      messages.push("cardBorderRadius must be a non-negative number.");
    if (!lineRadiusIsValid)
      messages.push("lineBorderRadius must be a non-negative number.");
    if (!seperatorIsValid)
      messages.push("seperator must be a non-negative number.");
    if (!paddingIsValid)
      messages.push("padding must be a non-negative number.");
    if (!lineBorderStyleIsValid) {
      messages.push("lineBorderStyle must be solid, dashed, or dotted.");
    }
    if (!cardBorderStyleIsValid) {
      messages.push("cardBorderStyle must be solid, dashed, or dotted.");
    }

    return messages;
  }

  private applyValidation(messages: string[]) {
    const digest = messages.join("|");
    if (digest === this._lastValidationDigest) {
      return;
    }

    this._lastValidationDigest = digest;
    this.toggleAttribute("data-invalid", messages.length > 0);
    this.setAttribute("aria-invalid", messages.length > 0 ? "true" : "false");

    if (messages.length > 0 && IS_DEVELOPMENT) {
      console.error(`[smart-tree] ${messages.join(" ")}`, this);
    }
  }

  private prepareTree() {
    if (this._treePrepared) {
      return;
    }

    const structureMessages: string[] = [];
    const rootLists = Array.from(this.children).filter(
      (child) =>
        isElementTag(child, "smart-tree-list") &&
        child.getAttribute("slot") !== "loading" &&
        !child.hasAttribute("data-smart-tree-internal"),
    );

    if (rootLists.length !== 1) {
      structureMessages.push(
        "A <smart-tree> requires exactly one root <smart-tree-list> child.",
      );
    }

    const rootList = rootLists[0];
    this._treeModel = rootList
      ? this.parseList(rootList, structureMessages)
      : [];

    for (const root of rootLists) {
      root.remove();
    }

    this._treePrepared = true;
    this.applyValidation([
      ...this.getPropValidationMessages(),
      ...structureMessages,
    ]);
    this.requestUpdate();
  }

  private parseList(listElement: Element, messages: string[]) {
    const children: TreeItemModel[] = [];

    for (const child of Array.from(listElement.children)) {
      if (!isElementTag(child, "smart-tree-item")) {
        messages.push(
          "Only <smart-tree-item> elements are allowed inside <smart-tree-list>.",
        );
        continue;
      }

      const parsedItem = this.parseItem(child, messages);
      if (parsedItem) {
        children.push(parsedItem);
      }
    }

    return children;
  }

  private parseItem(
    itemElement: Element,
    messages: string[],
  ): TreeItemModel | null {
    let nodeElement: HTMLElement | null = null;
    let childList: Element | null = null;

    for (const child of Array.from(itemElement.children)) {
      if (isElementTag(child, "smart-tree-node")) {
        if (nodeElement) {
          messages.push(
            "Each <smart-tree-item> can only contain one <smart-tree-node>.",
          );
          continue;
        }

        nodeElement = child as HTMLElement;
        continue;
      }

      if (isElementTag(child, "smart-tree-list")) {
        if (childList) {
          messages.push(
            "Each <smart-tree-item> can only contain one child <smart-tree-list>.",
          );
          continue;
        }

        childList = child;
        continue;
      }

      messages.push(
        "Only <smart-tree-node> and an optional <smart-tree-list> are allowed inside <smart-tree-item>.",
      );
    }

    if (!nodeElement) {
      messages.push("Each <smart-tree-item> requires one <smart-tree-node>.");
      return null;
    }

    const slotName = `tree-node-${this._nextSlotId++}`;
    nodeElement.setAttribute("slot", slotName);
    nodeElement.setAttribute("data-smart-tree-internal", "true");

    if (nodeElement.parentElement !== this) {
      this.appendChild(nodeElement);
    }

    return {
      slotName,
      children: childList ? this.parseList(childList, messages) : [],
    };
  }

  private renderTree(items: TreeItemModel[]): TemplateResult {
    const isSingleChild = items.length === 1;

    return html`
      <ul ?data-single-child=${isSingleChild}>
        ${items.map(
          (item): TemplateResult => html`
            <li>
              <code><slot name=${item.slotName}></slot></code>
              ${item.children.length > 0
                ? this.renderTree(item.children)
                : nothing}
            </li>
          `,
        )}
      </ul>
    `;
  }

  render() {
    return html`
      <div class="loading" part="loading" ?hidden=${this._ready}>
        <slot name="loading"></slot>
      </div>
      <div
        class="tree"
        part="tree"
        aria-busy=${String(!this._ready)}
        ?hidden=${!this._ready}
      >
        ${this._treeModel.length > 0
          ? this.renderTree(this._treeModel)
          : nothing}
      </div>
    `;
  }
}

export function registerSmartTreeElements() {
  if (!customElements.get("smart-tree")) {
    customElements.define("smart-tree", SmartTreeElement);
  }

  if (!customElements.get("smart-tree-list")) {
    customElements.define("smart-tree-list", SmartTreeListElement);
  }

  if (!customElements.get("smart-tree-item")) {
    customElements.define("smart-tree-item", SmartTreeItemElement);
  }

  if (!customElements.get("smart-tree-node")) {
    customElements.define("smart-tree-node", SmartTreeNodeElement);
  }
}

registerSmartTreeElements();
