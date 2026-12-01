export type TabId = "search" | "categorize" | "settings";

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string>,
  ...children: (string | Node | null | undefined)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  }
  for (const child of children) {
    if (child == null) continue;
    el.append(
      typeof child === "string" ? document.createTextNode(child) : child,
    );
  }
  return el;
}

const SVG_NS = "http://www.w3.org/2000/svg";

function svgEl(
  tag: string,
  attrs: Record<string, string>,
  ...children: SVGElement[]
): SVGElement {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  for (const child of children) el.append(child);
  return el;
}

function createTabIcon(id: TabId): SVGElement {
  const svgAttrs = {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  };

  switch (id) {
    case "search":
      return svgEl(
        "svg",
        svgAttrs,
        svgEl("circle", { cx: "11", cy: "11", r: "8" }),
        svgEl("path", { d: "m21 21-4.3-4.3" }),
      );
    case "categorize":
      return svgEl(
        "svg",
        svgAttrs,
        svgEl("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }),
        svgEl("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }),
        svgEl("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }),
        svgEl("rect", { x: "14", y: "14", width: "7", height: "7", rx: "1" }),
      );
    case "settings":
      return svgEl(
        "svg",
        svgAttrs,
        svgEl("path", {
          d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        }),
        svgEl("circle", { cx: "12", cy: "12", r: "3" }),
      );
  }
}

export const TAB_LABELS: Record<TabId, string> = {
  search: "Search",
  categorize: "Categorize",
  settings: "Settings",
};

export function setJobButtons(
  start: HTMLElement,
  cancel: HTMLElement,
  running: boolean,
): void {
  start.style.display = running ? "none" : "";
  cancel.style.display = running ? "" : "none";
}

export function createTabButton(id: TabId, active: boolean): HTMLButtonElement {
  return h(
    "button",
    {
      class: `tab-btn${active ? " active" : ""}`,
      "data-tab": id,
    },
    createTabIcon(id),
    h("span", undefined, TAB_LABELS[id]),
  );
}
