function createSound() {
  // Request media playback on mobile browsers that expose Audio Session.
  const session = (navigator as Navigator & { audioSession?: { type: string } })
    .audioSession;
  if (session) session.type = "playback";
  const context = new AudioContext();
  void context.resume().catch(console.error);
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  const waves = context.createBufferSource();
  waves.loop = true;
  const ambience = context.createGain();
  waves.connect(ambience).connect(master);
  void fetch(new URL("./waves.mp3", import.meta.url))
    .then((response) => response.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((buffer) => {
      waves.buffer = buffer;
      waves.start();
    })
    .catch(console.error);

  // Shape continuous noise with the same envelope as the visible vortex.
  const noise = context.createBufferSource();
  const buffer = context.createBuffer(
    1,
    context.sampleRate * 3,
    context.sampleRate
  );
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  noise.buffer = buffer;
  noise.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 1.2;
  const gain = context.createGain();
  gain.gain.value = 0;
  const pan = context.createStereoPanner();
  noise.connect(filter).connect(gain).connect(pan).connect(master);
  noise.start();

  return {
    resume() {
      if (enabled && !document.hidden && context.state !== "running") {
        void context.resume().catch(console.error);
      }
    },
    sync() {
      const audible = enabled && !document.hidden;
      this.resume();
      master.gain.setTargetAtTime(
        audible ? 0.72 : 0,
        context.currentTime,
        0.08
      );
      ambience.gain.setTargetAtTime(wavesOn ? 1 : 0, context.currentTime, 0.25);
    },
    update(level: number, x: number) {
      const now = context.currentTime;
      gain.gain.setTargetAtTime(level * 0.32, now, 0.055);
      filter.frequency.setTargetAtTime(180 + 680 * level, now, 0.055);
      pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, x)), now, 0.04);
    },
  };
}

let sound: ReturnType<typeof createSound> | undefined;
let enabled = false;
let wavesOn = true;
let effectsOn = true;

export function toggleSound() {
  sound ??= createSound();
  enabled = !enabled;
  sound.sync();
}

export function touchSound(dragged: boolean) {
  // Start on the first swipe, then respect an explicit mute.
  if (!sound || !dragged) toggleSound();
  else sound.resume();
}

// Some mobile browsers unlock audio on touchend after pointerup.
window.addEventListener("touchend", () => sound?.resume(), { passive: true });
window.addEventListener("pageshow", () => sound?.sync());
document.addEventListener("visibilitychange", () => sound?.sync());
window.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  switch (event.key.toLowerCase()) {
    case " ":
      event.preventDefault();
      toggleSound();
      return;
    case "m":
      wavesOn = !wavesOn;
      break;
    case "s":
      effectsOn = !effectsOn;
      break;
    default:
      return;
  }
  sound?.sync();
});

export function updateSound(level: number, x: number) {
  sound?.update(enabled && effectsOn ? level : 0, x);
}
