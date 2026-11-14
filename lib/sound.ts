// Interface sounds, made in the browser with the Web Audio API: no audio files to download. They
// imitate a mechanical keyboard: pressing something is a key going down (a sharp switch click over a
// low "thock" as it bottoms out), letting go is the lighter clack of it springing back, and pointing
// at something is a soft tap. The visitor can switch them off; the choice is remembered.

const STORAGE_KEY = "sound";
/** Overall loudness, kept well under full scale: these are small, polite sounds. */
const MASTER_GAIN = 0.42;
/** Only the very top is trimmed, so the clicks keep their edge. */
const TONE_CEILING_HZ = 12000;

/** The switch's click: a very short, bright burst. */
const CLICK = { seconds: 0.006, highpassHz: 2200, bandHz: 4600, q: 1.8 } as const;
/** The keycap bottoming out: a low knock that drops in pitch, with a little muffled noise. */
const THOCK = { hz: 190, endHz: 105, seconds: 0.045, noiseHz: 900, noiseSeconds: 0.03 } as const;
/** The spring's faint ring just after. */
const RATTLE = { delay: 0.009, seconds: 0.004, bandHz: 7200, loudness: 0.12 } as const;
/** How much each press differs from the last, like keys across a board. */
const KEY_VARIANCE = 0.12;

/** The welcome on the first click: two soft rising notes, a fifth apart, ringing out gently. */
const WELCOME = { notesHz: [523.25, 783.99], gapSeconds: 0.09, attack: 0.012, release: 0.9, loudness: 0.22 } as const;

const HOVER_LOUDNESS = 0.3;
const RELEASE_LOUDNESS = 0.38;

type AudioContextConstructor = typeof AudioContext;

/** Holds the choice for this page when storage is blocked (private windows, strict settings). */
let unsavedChoice: boolean | null = null;
let context: AudioContext | null = null;
let output: GainNode | null = null;
const listeners = new Set<() => void>();

export function subscribeToSound(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** On unless the visitor has switched it off. */
export function soundOn(): boolean {
  if (unsavedChoice !== null) return unsavedChoice;
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function chooseSound(enabled: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
    unsavedChoice = null;
  } catch {
    // Can't be remembered, but it still applies for this page.
    unsavedChoice = enabled;
  }
  listeners.forEach((listener) => listener());
}

/** Creates the audio graph on first use (browsers only allow sound after the visitor interacts). */
function audio(): { ctx: AudioContext; out: GainNode } | null {
  if (!context) {
    const Ctor: AudioContextConstructor | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
    output = context.createGain();
    output.gain.value = MASTER_GAIN;
    const ceiling = context.createBiquadFilter();
    ceiling.type = "lowpass";
    ceiling.frequency.value = TONE_CEILING_HZ;
    output.connect(ceiling).connect(context.destination);
  }
  if (context.state === "suspended") context.resume().catch(() => undefined);
  return output ? { ctx: context, out: output } : null;
}

/** A gain that swells to `peak` in `attack` seconds, then dies away over `release`. */
function envelope(ctx: AudioContext, start: number, peak: number, attack: number, release: number) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + attack + release);
  return gain;
}

/** A burst of noise, falling off steeply, `seconds` long. */
function noise(ctx: AudioContext, seconds: number) {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  return source;
}

/** The switch click: bright noise through a high-pass and a resonant band. */
function click(ctx: AudioContext, out: GainNode, start: number, pitch: number, loudness: number) {
  const burst = noise(ctx, CLICK.seconds);
  const high = ctx.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = CLICK.highpassHz * pitch;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = CLICK.bandHz * pitch;
  band.Q.value = CLICK.q;
  burst.connect(high).connect(band).connect(envelope(ctx, start, loudness, 0.0004, CLICK.seconds)).connect(out);
  burst.start(start);
}

/** The thock: a short falling knock with muffled noise around it, the sound of plastic on the plate. */
function thock(ctx: AudioContext, out: GainNode, start: number, pitch: number, loudness: number) {
  const knock = ctx.createOscillator();
  knock.type = "triangle";
  knock.frequency.setValueAtTime(THOCK.hz * pitch, start);
  knock.frequency.exponentialRampToValueAtTime(THOCK.endHz * pitch, start + THOCK.seconds);
  knock.connect(envelope(ctx, start, 0.55 * loudness, 0.002, THOCK.seconds)).connect(out);
  knock.start(start);
  knock.stop(start + THOCK.seconds + 0.02);

  const body = noise(ctx, THOCK.noiseSeconds);
  const muffle = ctx.createBiquadFilter();
  muffle.type = "lowpass";
  muffle.frequency.value = THOCK.noiseHz * pitch;
  body.connect(muffle).connect(envelope(ctx, start, 0.5 * loudness, 0.001, THOCK.noiseSeconds)).connect(out);
  body.start(start);
}

/** The spring's faint ring just after the press. */
function rattle(ctx: AudioContext, out: GainNode, start: number, pitch: number, loudness: number) {
  const ring = noise(ctx, RATTLE.seconds);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = RATTLE.bandHz * pitch;
  band.Q.value = 4;
  ring.connect(band).connect(envelope(ctx, start, RATTLE.loudness * loudness, 0.0003, RATTLE.seconds)).connect(out);
  ring.start(start + RATTLE.delay);
}

/** A little variation per key, so a run of presses sounds like typing, not a loop. */
const vary = () => 1 + (Math.random() * 2 - 1) * KEY_VARIANCE;

/** Schedules sounds slightly ahead when the audio is still waking, so the first one isn't lost. */
const startTime = (ctx: AudioContext) => ctx.currentTime + (ctx.state === "running" ? 0 : 0.02);

/** A key going down: switch click, thock and spring. Does nothing while sound is off. */
export function playTick() {
  if (!soundOn()) return;
  const graph = audio();
  if (!graph) return;
  const { ctx, out } = graph;
  const start = startTime(ctx);
  const pitch = vary();
  click(ctx, out, start, pitch, 1);
  thock(ctx, out, start + 0.002, pitch, 1);
  rattle(ctx, out, start, pitch, 1);
}

/** The key springing back up: a lighter, higher clack, no thock. Only once audio is awake. */
export function playKeyUp() {
  if (!soundOn() || !context || !output || context.state !== "running") return;
  const pitch = vary() * 1.15;
  click(context, output, context.currentTime, pitch, RELEASE_LOUDNESS);
  rattle(context, output, context.currentTime, pitch, RELEASE_LOUDNESS);
}

/** Whether this page has already played its welcome. */
let welcomed = false;

/**
 * A soft two-note chime, once per visit, on the visitor's first click or key press: the earliest
 * moment browsers allow a page to make sound. Does nothing while sound is off.
 */
export function playWelcome() {
  if (welcomed || !soundOn()) return;
  const graph = audio();
  if (!graph) return;
  welcomed = true;
  const { ctx, out } = graph;
  const start = startTime(ctx);
  WELCOME.notesHz.forEach((hz, index) => {
    const at = start + index * WELCOME.gapSeconds;
    const note = ctx.createOscillator();
    note.type = "sine";
    note.frequency.value = hz;
    note.connect(envelope(ctx, at, WELCOME.loudness, WELCOME.attack, WELCOME.release)).connect(out);
    note.start(at);
    note.stop(at + WELCOME.attack + WELCOME.release + 0.05);
  });
}

/** Wakes the audio on the visitor's first click or key press anywhere, so hover sounds can follow. */
export function wakeAudio() {
  if (soundOn() && (!context || context.state !== "running")) audio();
}

/**
 * Pointing at something: a soft key tap, quieter than a press. Browsers keep audio asleep until the
 * visitor first clicks or presses a key, so hover sounds start after that; this never wakes it.
 */
export function playHover() {
  if (!soundOn() || !context || !output || context.state !== "running") return;
  const pitch = vary() * 1.05;
  click(context, output, context.currentTime, pitch, HOVER_LOUDNESS);
  thock(context, output, context.currentTime + 0.002, pitch, HOVER_LOUDNESS * 0.8);
}
