/*
 * Sounds for the About photo's goal, all made in the browser: no audio files to download or license.
 * A kick thump, a stadium roar built from filtered noise, and the shout read out by the browser's own voice.
 * Browsers only allow audio after a click, which is exactly when these play.
 */

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noiseBuffer(ac: AudioContext, seconds: number) {
  const buffer = ac.createBuffer(1, Math.floor(ac.sampleRate * seconds), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** The boot meeting the ball: a quick low thump with a slap on top. */
export function playKick(delay = 0) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + delay;

  const thump = ac.createOscillator();
  const thumpGain = ac.createGain();
  thump.type = "sine";
  thump.frequency.setValueAtTime(160, t);
  thump.frequency.exponentialRampToValueAtTime(45, t + 0.18);
  thumpGain.gain.setValueAtTime(0.0001, t);
  thumpGain.gain.exponentialRampToValueAtTime(0.9, t + 0.008);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  thump.connect(thumpGain).connect(ac.destination);
  thump.start(t);
  thump.stop(t + 0.25);

  const slap = ac.createBufferSource();
  slap.buffer = noiseBuffer(ac, 0.06);
  const slapFilter = ac.createBiquadFilter();
  slapFilter.type = "highpass";
  slapFilter.frequency.value = 1800;
  const slapGain = ac.createGain();
  slapGain.gain.setValueAtTime(0.35, t);
  slapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
  slap.connect(slapFilter).connect(slapGain).connect(ac.destination);
  slap.start(t);
}

/** A stadium going up: wide noise shaped like voices, swelling fast and dying away over a few seconds. */
export function playCrowd() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const length = 3.4;

  const master = ac.createGain();
  master.gain.setValueAtTime(0.0001, t);
  master.gain.exponentialRampToValueAtTime(0.5, t + 0.35);
  master.gain.setValueAtTime(0.5, t + 1.1);
  master.gain.exponentialRampToValueAtTime(0.0001, t + length);
  master.connect(ac.destination);

  // Two voice bands, each wobbling slightly, so it sounds like many people rather than hiss
  for (const [freq, q, level, wobble] of [
    [520, 0.9, 0.9, 5.5],
    [1250, 1.4, 0.55, 7.3],
  ] as const) {
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(ac, length);
    const band = ac.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = freq;
    band.Q.value = q;
    const gain = ac.createGain();
    gain.gain.value = level;
    const lfo = ac.createOscillator();
    const lfoDepth = ac.createGain();
    lfo.frequency.value = wobble;
    lfoDepth.gain.value = freq * 0.12;
    lfo.connect(lfoDepth).connect(band.frequency);
    src.connect(band).connect(gain).connect(master);
    lfo.start(t);
    src.start(t);
    lfo.stop(t + length);
  }
}

/** The shout, in the visitor's own browser voice: drawn out, high and loud. */
export function shout(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const say = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  say.voice = voices.find((v) => /^en/i.test(v.lang) && /male|david|daniel|guy/i.test(v.name)) ?? voices.find((v) => /^en/i.test(v.lang)) ?? null;
  say.rate = 0.75;
  say.pitch = 1.3;
  say.volume = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(say);
}

const clips = new Map<string, Promise<AudioBuffer>>();

/** Start downloading and decoding a clip, so it is ready by the time the ball hits the net. */
export function preloadClip(url: string) {
  const ac = audio();
  if (!ac) return null;
  let clip = clips.get(url);
  if (!clip) {
    clip = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => ac.decodeAudioData(data));
    clip.catch(() => clips.delete(url)); // let a later goal try again
    clips.set(url, clip);
  }
  return clip;
}

/** Play a recorded clip over the crowd; if it can't load, the browser voice shouts the fallback instead. */
export function playClip(url: string, fallback: string) {
  const clip = preloadClip(url);
  if (!clip) return shout(fallback);
  clip
    .then((buffer) => {
      const ac = audio();
      if (!ac) return;
      const src = ac.createBufferSource();
      src.buffer = buffer;
      src.connect(ac.destination);
      src.start();
    })
    .catch(() => shout(fallback));
}

const MUTE_KEY = "goal-sound-muted";

export function isMuted() {
  try {
    return window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setMuted(muted: boolean) {
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    // Private mode: the choice just won't be remembered
  }
  if (muted && typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
