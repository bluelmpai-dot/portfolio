// Interface sounds, made in the browser with the Web Audio API: no audio files to download. They
// imitate a mechanical keyboard: pressing something is a key going down (a sharp switch click over a
// low "thock" as it bottoms out), letting go is the lighter clack of it springing back, and pointing
// at something is a soft tap. The visitor can switch them off; the choice is remembered.
// Used by site.js through window.sound.

(function () {
  var STORAGE_KEY = "sound";
  var MASTER_GAIN = 0.42; // well under full scale: these are small, polite sounds
  var TONE_CEILING_HZ = 12000; // only the very top is trimmed, so the clicks keep their edge

  var CLICK = { seconds: 0.006, highpassHz: 2200, bandHz: 4600, q: 1.8 };
  var THOCK = { hz: 190, endHz: 105, seconds: 0.045, noiseHz: 900, noiseSeconds: 0.03 };
  var RATTLE = { delay: 0.009, seconds: 0.004, bandHz: 7200, loudness: 0.12 };
  var KEY_VARIANCE = 0.12; // how much each press differs from the last, like keys across a board
  var WELCOME = { notesHz: [523.25, 783.99], gapSeconds: 0.09, attack: 0.012, release: 0.9, loudness: 0.14 };
  var HOVER_LOUDNESS = 0.3;
  var RELEASE_LOUDNESS = 0.38;

  var unsavedChoice = null; // holds the choice when storage is blocked (private windows)
  var context = null;
  var output = null;
  var welcomed = false; // and in sessionStorage, so the chime plays once a visit, not once a page

  function alreadyWelcomed() {
    if (welcomed) return true;
    try { return sessionStorage.getItem("welcomed") === "1"; } catch (e) { return false; }
  }

  function isOn() {
    if (unsavedChoice !== null) return unsavedChoice;
    try { return localStorage.getItem(STORAGE_KEY) !== "off"; } catch (e) { return true; }
  }

  function choose(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
      unsavedChoice = null;
    } catch (e) {
      unsavedChoice = enabled; // can't be remembered, but it still applies for this page
    }
  }

  // Creates the audio graph on first use (browsers only allow sound after the visitor interacts).
  function audio() {
    if (!context) {
      var Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
      output = context.createGain();
      output.gain.value = MASTER_GAIN;
      var ceiling = context.createBiquadFilter();
      ceiling.type = "lowpass";
      ceiling.frequency.value = TONE_CEILING_HZ;
      output.connect(ceiling).connect(context.destination);
    }
    if (context.state === "suspended") context.resume().catch(function () {});
    return context;
  }

  function running() {
    return context && context.state === "running";
  }

  // A gain that swells to `peak` in `attack` seconds, then dies away over `release`.
  function envelope(start, peak, attack, release) {
    var gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + attack + release);
    return gain;
  }

  // A burst of noise, falling off steeply, `seconds` long.
  function noise(seconds) {
    var length = Math.max(1, Math.floor(context.sampleRate * seconds));
    var buffer = context.createBuffer(1, length, context.sampleRate);
    var samples = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) samples[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
    var source = context.createBufferSource();
    source.buffer = buffer;
    return source;
  }

  function filter(type, hz, q) {
    var f = context.createBiquadFilter();
    f.type = type;
    f.frequency.value = hz;
    if (q) f.Q.value = q;
    return f;
  }

  // The switch click: bright noise through a high-pass and a resonant band.
  function click(start, pitch, loudness) {
    var burst = noise(CLICK.seconds);
    burst.connect(filter("highpass", CLICK.highpassHz * pitch))
      .connect(filter("bandpass", CLICK.bandHz * pitch, CLICK.q))
      .connect(envelope(start, loudness, 0.0004, CLICK.seconds))
      .connect(output);
    burst.start(start);
  }

  // The thock: a short falling knock with muffled noise around it, plastic on the plate.
  function thock(start, pitch, loudness) {
    var knock = context.createOscillator();
    knock.type = "triangle";
    knock.frequency.setValueAtTime(THOCK.hz * pitch, start);
    knock.frequency.exponentialRampToValueAtTime(THOCK.endHz * pitch, start + THOCK.seconds);
    knock.connect(envelope(start, 0.55 * loudness, 0.002, THOCK.seconds)).connect(output);
    knock.start(start);
    knock.stop(start + THOCK.seconds + 0.02);

    var body = noise(THOCK.noiseSeconds);
    body.connect(filter("lowpass", THOCK.noiseHz * pitch))
      .connect(envelope(start, 0.5 * loudness, 0.001, THOCK.noiseSeconds))
      .connect(output);
    body.start(start);
  }

  // The spring's faint ring just after the press.
  function rattle(start, pitch, loudness) {
    var ring = noise(RATTLE.seconds);
    ring.connect(filter("bandpass", RATTLE.bandHz * pitch, 4))
      .connect(envelope(start, RATTLE.loudness * loudness, 0.0003, RATTLE.seconds))
      .connect(output);
    ring.start(start + RATTLE.delay);
  }

  // A little variation per key, so a run of presses sounds like typing, not a loop.
  function vary() {
    return 1 + (Math.random() * 2 - 1) * KEY_VARIANCE;
  }

  // Schedules sounds slightly ahead while the audio is still waking, so the first one isn't lost.
  function startTime() {
    return context.currentTime + (running() ? 0 : 0.02);
  }

  window.sound = {
    isOn: isOn,
    choose: choose,

    // A key going down: switch click, thock and spring.
    tick: function () {
      if (!isOn() || !audio()) return;
      var start = startTime();
      var pitch = vary();
      click(start, pitch, 1);
      thock(start + 0.002, pitch, 1);
      rattle(start, pitch, 1);
    },

    // The key springing back up: a lighter, higher clack. Only once audio is awake.
    keyUp: function () {
      if (!isOn() || !running()) return;
      var pitch = vary() * 1.15;
      click(context.currentTime, pitch, RELEASE_LOUDNESS);
      rattle(context.currentTime, pitch, RELEASE_LOUDNESS);
    },

    // A soft two-note chime on the visitor's first click or key press: the earliest moment
    // browsers let a page make sound.
    welcome: function () {
      if (alreadyWelcomed() || !isOn() || !audio()) return;
      welcomed = true;
      try { sessionStorage.setItem("welcomed", "1"); } catch (e) {}
      var start = startTime();
      WELCOME.notesHz.forEach(function (hz, index) {
        var at = start + index * WELCOME.gapSeconds;
        var note = context.createOscillator();
        note.type = "sine";
        note.frequency.value = hz;
        note.connect(envelope(at, WELCOME.loudness, WELCOME.attack, WELCOME.release)).connect(output);
        note.start(at);
        note.stop(at + WELCOME.attack + WELCOME.release + 0.05);
      });
    },

    // Wakes the audio on the first click or key press, so hover sounds can follow.
    wake: function () {
      if (isOn() && !running()) audio();
    },

    // Pointing at something: a soft key tap. Never wakes the audio itself.
    hover: function () {
      if (!isOn() || !running()) return;
      var pitch = vary() * 1.05;
      click(context.currentTime, pitch, HOVER_LOUDNESS);
      thock(context.currentTime + 0.002, pitch, HOVER_LOUDNESS * 0.8);
    },
  };
})();
