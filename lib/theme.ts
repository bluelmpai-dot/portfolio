/**
 * Calls `onChange` whenever the colours may have changed: the theme toggle (data-theme on
 * <html>) or the system switching between light and dark. Returns a function that stops.
 * For canvases, which read their colours from CSS once and need a nudge to redraw.
 */
export function watchTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  scheme.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    scheme.removeEventListener("change", onChange);
  };
}
