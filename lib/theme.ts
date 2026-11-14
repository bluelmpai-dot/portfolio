// The light/dark choice: the visitor's saved pick, otherwise their device's setting.

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
/** The browser bar matches the page: off-white in light mode, near-black in dark. */
const BROWSER_BAR_COLOURS: Record<Theme, string> = { light: "#f8f8f8", dark: "#131313" };

/** Runs before the first paint, so a dark-mode visitor never sees a flash of light. */
export const THEME_INIT_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${DARK_QUERY}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

const listeners = new Set<() => void>();

export function subscribeToTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function savedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    // Storage can be blocked (private windows, strict settings): the device's setting decides.
    return null;
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  syncBrowserBar();
  listeners.forEach((listener) => listener());
}

export function syncBrowserBar() {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BROWSER_BAR_COLOURS[currentTheme()]);
}

/** The visitor's own pick, remembered for next time where the browser allows it. */
export function chooseTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Can't be remembered, but it still applies for this visit.
  }
  applyTheme(theme);
}

/** Follows the device's setting while the visitor hasn't picked one themselves. */
export function followDeviceTheme() {
  const query = window.matchMedia(DARK_QUERY);
  const onChange = () => {
    if (!savedTheme()) applyTheme(query.matches ? "dark" : "light");
  };
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const INTRO_KEY = "intro";

/** Runs before the first paint: marks the page when this session has already seen the intro, so it never flashes. */
export const INTRO_INIT_SCRIPT = `(function(){try{if(sessionStorage.getItem("${INTRO_KEY}"))document.documentElement.dataset.intro="seen"}catch(e){}})()`;

export function introSeen() {
  return document.documentElement.dataset.intro === "seen";
}

/** Remembers, for this browser session, that the intro has played. */
export function markIntroSeen() {
  document.documentElement.dataset.intro = "seen";
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage blocked: the intro just plays again next time.
  }
}
