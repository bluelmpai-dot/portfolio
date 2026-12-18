// Play: pressing a card opens the piece large over a frosted desk. Esc or a click outside closes
// it; the arrow keys and the side buttons step through the rest. Focus goes to Close on open and
// back to the card on close, and Tab stays inside while it's open.

(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll("button.play-card"));
  if (!cards.length) return;

  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  var shots = cards.map(function (card) {
    var img = card.querySelector("img");
    return {
      title: card.dataset.title,
      category: card.dataset.category,
      href: card.dataset.href,
      width: card.dataset.width,
      height: card.dataset.height,
      src: img.getAttribute("src"),
      alt: img.alt,
    };
  });
  var pad = function (n) { return String(n).padStart(2, "0"); };

  var overlay = null;
  var index = 0;
  var returnFocus = null;

  function element(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }

  function button(className, label, glyph, onPress) {
    var node = element("button", className, { type: "button", "aria-label": label });
    var mark = element("span", "", { "aria-hidden": "true" });
    mark.textContent = glyph;
    node.append(mark);
    node.addEventListener("click", function (event) {
      event.stopPropagation();
      onPress();
    });
    return node;
  }

  function figure(shot) {
    var fig = element("figure", "viewer-figure");
    var img = element("img", "viewer-image", { src: shot.src, alt: shot.alt, width: shot.width, height: shot.height, decoding: "async" });
    var caption = element("figcaption", "viewer-caption");
    var count = element("span", "viewer-count");
    count.textContent = pad(index + 1) + " / " + pad(shots.length);
    var title = element("span", "viewer-title");
    title.textContent = shot.title;
    var category = element("span", "viewer-category");
    category.textContent = shot.category;
    var visit = element("a", "button viewer-visit", { href: shot.href, target: "_blank", rel: "noreferrer" });
    visit.innerHTML = 'View on Dribbble <span aria-hidden="true">↗</span>';
    caption.append(count, title, category, visit);
    fig.append(img, caption);
    fig.addEventListener("click", function (event) { event.stopPropagation(); });
    return fig;
  }

  // A soft spring: the piece rises and settles, or only fades with reduced motion.
  function enter(node) {
    var from = reduceMotion.matches ? { opacity: 0 } : { opacity: 0, transform: "translateY(24px) scale(0.92)" };
    node.animate([from, { opacity: 1, transform: "none" }], { duration: 550, easing: "cubic-bezier(0.22, 1.2, 0.36, 1)" });
  }

  function show(next) {
    index = (next + shots.length) % shots.length;
    overlay.setAttribute("aria-label", shots[index].title);
    var old = overlay.querySelector(".viewer-figure");
    var fresh = figure(shots[index]);
    if (old) old.replaceWith(fresh);
    else overlay.append(fresh);
    enter(fresh);
  }

  function open(at) {
    returnFocus = document.activeElement;
    overlay = element("div", "viewer-overlay", { role: "dialog", "aria-modal": "true" });
    var close = button("viewer-close", "Close", "×", shut);
    overlay.append(
      close,
      button("viewer-step viewer-prev", "Previous piece", "‹", function () { show(index - 1); }),
      button("viewer-step viewer-next", "Next piece", "›", function () { show(index + 1); })
    );
    overlay.addEventListener("click", shut);
    document.body.append(overlay);
    show(at);
    overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    close.focus({ preventScroll: true });
  }

  function shut() {
    if (!overlay) return;
    var leaving = overlay;
    overlay = null;
    document.removeEventListener("keydown", onKey);
    document.documentElement.style.overflow = "";
    leaving.style.pointerEvents = "none";
    leaving.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
    setTimeout(function () { leaving.remove(); }, 250);
    if (returnFocus) returnFocus.focus({ preventScroll: true });
  }

  // A modal: Tab and Shift+Tab wrap round its own buttons and link.
  function keepFocusInside(event) {
    var focusable = overlay.querySelectorAll("button, a[href]");
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    var active = document.activeElement;
    if (event.shiftKey && (active === first || !overlay.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !overlay.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  function onKey(event) {
    if (event.key === "Tab") keepFocusInside(event);
    if (event.key === "Escape") shut();
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  }

  cards.forEach(function (card, at) {
    card.addEventListener("click", function () { open(at); });
  });
})();
