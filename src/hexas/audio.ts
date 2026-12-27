const clips = {
  flight: new URL("./audio/flight.wav", import.meta.url),
  drift: new URL("./audio/drift.mp3", import.meta.url),
};

function mixer() {
  const context = new AudioContext();
  const master = context.createGain();
  const music = context.createGain();
  const effects = context.createGain();
  effects.connect(master);
  master.gain.value = music.gain.value = 0;
  music.connect(master);
  master.connect(context.destination);

  const buffers: Partial<Record<keyof typeof clips, AudioBuffer>> = {};
  async function load(name: keyof typeof clips) {
    const response = await fetch(clips[name]);
    if (!response.ok) throw new Error("Missing audio: " + name);
    const buffer = await context.decodeAudioData(await response.arrayBuffer());
    buffers[name] = buffer;
    if (name === "drift") {
      const loop = context.createBufferSource();
      loop.buffer = buffer;
      loop.loop = true;
      loop.connect(music);
      loop.start();
      music.gain.setTargetAtTime(musicOn ? 0.24 : 0, context.currentTime, 0.55);
    }
  }
  for (const name of ["flight", "drift"] as const) {
    load(name).catch(console.warn);
  }

  function play(pan: number, rate: number, volume: number) {
    const buffer = buffers.flight;
    if (!buffer || context.state !== "running") return;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    const stereo = context.createStereoPanner();
    stereo.pan.value = Math.max(-0.8, Math.min(0.8, pan));
    const level = context.createGain();
    level.gain.value = volume;
    source.connect(stereo).connect(level).connect(effects);
    source.start();
  }
  return { context, master, music, effects, play };
}

let mix: ReturnType<typeof mixer> | undefined;
let enabled = false;
let musicOn = true;
let effectsOn = true;
function update() {
  if (!mix) return;
  const { context, master, music } = mix;
  const audible = enabled && !document.hidden;
  if (audible) void context.resume();
  master.gain.setTargetAtTime(audible ? 1 : 0, context.currentTime, 0.025);
  music.gain.setTargetAtTime(musicOn ? 0.24 : 0, context.currentTime, 0.25);
}
export function toggleSound() {
  mix ??= mixer();
  enabled = !enabled;
  update();
}

// On touch screens either channel can be started directly from silence.
export function toggleChannel(channel: "music" | "effects", start = false) {
  if (start && !enabled) {
    mix ??= mixer();
    enabled = true;
    musicOn = channel === "music";
    effectsOn = channel === "effects";
  } else if (channel === "music") {
    musicOn = !musicOn;
  } else {
    effectsOn = !effectsOn;
  }
  if (mix)
    mix.effects.gain.setTargetAtTime(
      effectsOn ? 1 : 0,
      mix.context.currentTime,
      0.015
    );
  update();
}
export function audioState() {
  return { music: enabled && musicOn, effects: enabled && effectsOn };
}
document.addEventListener("visibilitychange", update);

export function launch(player: number) {
  if (!enabled || !effectsOn || document.hidden) return;
  mix?.play(player % 2 ? 0.58 : -0.58, 0.85 + Math.random() * 0.32, 0.76);
}
