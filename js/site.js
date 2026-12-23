// Everything that moves or answers on every page: the theme switches, the sound switch and its
// sounds, headlines rising in, the live clock, and the footer darkening the page's canvas.

(function () {
  var root = document.documentElement;

  /* ---------- Light and dark ---------- */

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  // Every switch shows where a press takes you: in light mode, "Dark mode".
  function showTheme() {
    var theme = currentTheme();
    var next = theme === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " mode";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-label", label);
      if (button.hasAttribute("data-theme-now")) {
        button.dataset.themeNow = theme;
        button.title = label;
      } else {
        button.textContent = next === "dark" ? "Dark mode" : "Light mode";
      }
    });
    var bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.setAttribute("content", theme === "dark" ? "#131313" : "#f8f8f8");
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    showTheme();
  }

  function savedTheme() {
    try {
      var saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : null;
    } catch (e) {
      return null; // storage blocked: the device's setting decides
    }
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", next); } catch (e) {}
      applyTheme(next);
    });
  });

  // Follows the device's setting while the visitor hasn't picked one themselves.
  var darkQuery = matchMedia("(prefers-color-scheme: dark)");
  darkQuery.addEventListener("change", function () {
    if (!savedTheme()) applyTheme(darkQuery.matches ? "dark" : "light");
  });

  // Coming back with the browser's Back button can show a page from before a theme change.
  window.addEventListener("pageshow", function () {
    var saved = savedTheme();
    if (saved && saved !== currentTheme()) applyTheme(saved);
    else showTheme();
  });

  showTheme();

  /* ---------- Sounds ---------- */

  var PRESSABLE = "a[href], button, [role='button'], summary, label";
  var SELF_VOICED = "[data-sound-switch]"; // it sounds only when turning sound on
  var HOVER_GAP_MS = 45; // sweeping across a list shouldn't rattle
  var sound = window.sound;

  var soundSwitch = document.querySelector("[data-sound-switch]");
  function showSound() {
    if (!soundSwitch) return;
    var on = sound.isOn();
    soundSwitch.setAttribute("aria-pressed", String(on));
    soundSwitch.textContent = "Sound " + (on ? "on" : "off");
  }
  if (soundSwitch) {
    soundSwitch.addEventListener("click", function () {
      var turningOn = !sound.isOn();
      sound.choose(turningOn);
      if (turningOn) sound.tick(); // so you hear what you chose
      showSound();
    });
    showSound();
  }

  function pressed(target) {
    return target instanceof Element && target.closest(PRESSABLE) !== null && target.closest(SELF_VOICED) === null;
  }

  // Pressing is a key going down (on pointer down, Enter or Space, so it lands with the finger);
  // letting go of a press that started on something pressable is the key springing back.
  var holding = false;
  document.addEventListener("pointerdown", function (event) {
    sound.welcome();
    holding = event.button === 0 && pressed(event.target);
    if (holding) sound.tick();
    else sound.wake();
  }, { passive: true });
  function release() {
    if (!holding) return;
    holding = false;
    sound.keyUp();
  }
  document.addEventListener("pointerup", release, { passive: true });
  document.addEventListener("pointercancel", release, { passive: true });
  document.addEventListener("keydown", function (event) {
    sound.welcome();
    if ((event.key === "Enter" || event.key === " ") && !event.repeat && pressed(event.target)) sound.tick();
    else sound.wake();
  });
  document.addEventListener("keyup", function (event) {
    if ((event.key === "Enter" || event.key === " ") && pressed(event.target)) sound.keyUp();
  });

  // Mouse only (a finger has no hover), once per thing you point at.
  var pointedAt = null;
  var lastHover = 0;
  document.addEventListener("pointerover", function (event) {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
    var target = event.target.closest(PRESSABLE);
    if (target === pointedAt) return;
    pointedAt = target;
    if (!target || event.timeStamp - lastHover < HOVER_GAP_MS) return;
    lastHover = event.timeStamp;
    sound.hover();
  }, { passive: true });

  /* ---------- Headlines rising in ---------- */

  // Marks each headline with data-in the first time it scrolls into view; the CSS animates it.
  root.dataset.textReady = "true"; // tells the failsafe in init.js that this script runs
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.dataset.in = "true";
      reveal.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".mega:not([data-no-reveal]), [data-reveal]").forEach(function (element) {
    // Already on screen after a page change: it arrives with the page.
    if (root.dataset.inside && element.getBoundingClientRect().top < innerHeight) {
      element.removeAttribute("data-reveal");
      element.dataset.noReveal = "true";
      return;
    }
    reveal.observe(element);
  });
  if (root.dataset.inside && !matchMedia("(prefers-reduced-motion: reduce)").matches) root.dataset.textMotion = "on";

  /* ---------- Page changes ---------- */

  // Fetches a page as soon as a link to it is pointed at or pressed, so it's ready on the click.
  var fetched = {};
  function prefetch(event) {
    var link = event.target.closest && event.target.closest("a[href^='/']");
    if (!link || link.pathname === location.pathname || fetched[link.pathname]) return;
    fetched[link.pathname] = true;
    var hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.href = link.pathname;
    document.head.append(hint);
  }
  document.addEventListener("pointerover", prefetch, { passive: true });
  document.addEventListener("pointerdown", prefetch, { passive: true });

  /* ---------- Live clock (Contact) ---------- */

  document.querySelectorAll("time[data-clock]").forEach(function (time) {
    var format;
    try {
      format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: time.dataset.clock });
    } catch (error) {
      console.error('Clock: invalid time zone "' + time.dataset.clock + '"', error);
      return;
    }
    function update() { time.textContent = format.format(new Date()); }
    update();
    setInterval(update, 15000);
  });

  /* ---------- Footer ---------- */

  // While the footer is on screen the canvas behind the page darkens to match it, so a phone's
  // over-scroll shows dark under the footer, not a white strip.
  var footer = document.querySelector("footer");
  if (footer) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) root.dataset.atFoot = "";
      else delete root.dataset.atFoot;
    }).observe(footer);
  }
})();
