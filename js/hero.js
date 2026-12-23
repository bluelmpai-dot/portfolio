// The home page's big picture: opens on Late Set, then goes through the other project pictures in
// a new random order every visit, one every 2.5 seconds. The button pauses it; with reduced
// motion it never moves.

(function () {
  var SHUFFLE_MS = 2500;
  var band = document.querySelector("figure.site-band");
  if (!band) return;

  var images = JSON.parse(band.dataset.images);
  var first = images[0];
  var rest = images.slice(1);
  for (var i = rest.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var swap = rest[i];
    rest[i] = rest[j];
    rest[j] = swap;
  }
  var deck = [first].concat(rest);

  // The first picture is already in the page; the rest are added one ahead of when they show,
  // so the page doesn't load all of them at once.
  var pictures = [band.querySelector("img")];
  band.querySelectorAll("img").forEach(function (img, index) { if (index > 0) img.remove(); });
  var template = pictures[0];

  function picture(index) {
    if (!pictures[index]) {
      var img = template.cloneNode(false);
      img.src = deck[index].src;
      img.alt = deck[index].alt;
      img.removeAttribute("data-slide");
      img.removeAttribute("fetchpriority"); // only the first picture is urgent
      img.setAttribute("aria-hidden", "true");
      template.parentNode.insertBefore(img, band.querySelector("button"));
      pictures[index] = img;
    }
    return pictures[index];
  }

  var step = 0;
  picture(1);

  function show() {
    var shown = step % deck.length;
    var last = (step - 1 + deck.length) % deck.length;
    pictures.forEach(function (img, index) {
      img.setAttribute("aria-hidden", String(index !== shown));
      if (index === shown) img.dataset.slide = "shown";
      else if (index === last) img.dataset.slide = "last";
      else img.removeAttribute("data-slide");
    });
    if (pictures.length < deck.length) picture(Math.min(step + 1, deck.length - 1));
  }

  var button = band.querySelector("button.site-bandPause");
  var icon = button.querySelector("path");
  var timer = null;
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function play() {
    timer = setInterval(function () { step += 1; show(); }, SHUFFLE_MS);
    button.setAttribute("aria-label", "Pause the pictures");
    icon.setAttribute("d", "M4 3h3v10H4zM9 3h3v10H9z");
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    button.setAttribute("aria-label", "Play the pictures");
    icon.setAttribute("d", "M5 3l8 5-8 5z");
  }

  button.addEventListener("click", function () { if (timer) pause(); else play(); });
  if (!reduceMotion.matches) play();
})();
