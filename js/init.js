// Runs in the <head>, before the page paints, so nothing flashes.

// Light or dark: the visitor's saved pick, otherwise their device's setting.
(function () {
  var theme;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (theme !== "light" && theme !== "dark") theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  var bar = document.querySelector('meta[name="theme-color"]');
  if (bar) bar.setAttribute("content", theme === "dark" ? "#131313" : "#f8f8f8");
})();

// Headlines rise in as they scroll into view, unless the visitor asks for less motion. If site.js
// never runs, the failsafe takes the hiding off after 4 seconds so no text stays invisible.
(function () {
  var root = document.documentElement;
  // Coming from another page of this site: the pages crossfade, so the nav and the opening words
  // don't make their entrance again. site.js turns the motion on for what's further down.
  if (document.referrer.indexOf(location.origin + "/") === 0) {
    root.dataset.inside = "true";
    return;
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.dataset.textMotion = "on";
  setTimeout(function () { if (!root.dataset.textReady) delete root.dataset.textMotion; }, 4000);
})();
