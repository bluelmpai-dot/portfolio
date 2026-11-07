// The full-screen panels of a sideways page, each marked with data-panel="Its name".
// Shared by the parallax backdrop (where to place things) and the scroll handle (which one you're on).

export type Panel = { label: string; left: number; width: number };

/** Every marked panel, measured in page coordinates. Panels are never transformed, so the rect is exact. */
export function readPanels(): Panel[] {
  return [...document.querySelectorAll<HTMLElement>("[data-panel]")].map((element) => {
    const rect = element.getBoundingClientRect();
    return { label: element.dataset.panel ?? "", left: rect.left + window.scrollX, width: rect.width };
  });
}

/** The panel under the middle of the screen, or -1 before the first or past the last. */
export function panelAt(panels: Panel[], scrollX: number, viewportWidth: number) {
  const middle = scrollX + viewportWidth / 2;
  return panels.findIndex((panel) => middle >= panel.left && middle < panel.left + panel.width);
}
