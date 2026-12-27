import { audioState, toggleChannel, toggleSound } from "./audio";
import "./controls.css";

type Pace = { seconds: number; slowest: boolean; fastest: boolean };
export function controls(
  canvas: HTMLCanvasElement,
  adjust: (step: number) => Pace
) {
  const panel = document.querySelector<HTMLElement>("#controls")!;
  const button = (id: string) =>
    panel.querySelector<HTMLButtonElement>("#" + id)!;
  let timeout = 0;
  function show() {
    panel.classList.add("visible");
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => panel.classList.remove("visible"), 3200);
  }
  function refreshAudio() {
    const state = audioState();
    for (const channel of ["music", "effects"] as const) {
      button(channel).setAttribute("aria-pressed", String(state[channel]));
    }
  }
  function change(step: number) {
    const { seconds, slowest, fastest } = adjust(step);
    button("pace").textContent = seconds.toFixed(2) + " s";
    button("slower").disabled = slowest;
    button("faster").disabled = fastest;
  }
  change(0);
  button("slower").onclick = () => change(-1);
  button("faster").onclick = () => change(1);
  button("pace").onclick = () => change(0);
  for (const channel of ["music", "effects"] as const) {
    button(channel).onclick = () => {
      toggleChannel(channel, true);
      refreshAudio();
    };
  }
  panel.addEventListener("pointerdown", show);
  panel.addEventListener("click", show);
  window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    switch (event.key.toLowerCase()) {
      case "+":
      case "=":
        change(1);
        break;
      case "-":
      case "−":
        change(-1);
        break;
      case "0":
        change(0);
        break;
      case " ":
        if (panel.contains(event.target as Node)) return;
        event.preventDefault();
        toggleSound();
        break;
      case "m":
        toggleChannel("music");
        break;
      case "s":
        toggleChannel("effects");
        break;
      default:
        return;
    }
    refreshAudio();
    if (panel.classList.contains("visible")) show();
  });

  let angle = 0.29,
    elevation = 0.84,
    autoTime = 0,
    manualTilt = false;
  let pointer: number | undefined,
    x = 0,
    y = 0,
    dragging = false;
  canvas.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || pointer !== undefined) return;
    pointer = e.pointerId;
    x = e.clientX;
    y = e.clientY;
    if (e.buttons) canvas.setPointerCapture(pointer);
  });
  function move(e: PointerEvent) {
    if (e.pointerId !== pointer) return;
    const dx = e.clientX - x,
      dy = e.clientY - y;
    if (!dragging && Math.hypot(dx, dy) < 6) return;
    dragging = true;
    panel.classList.remove("visible");
    const scale = Math.min(canvas.clientWidth, canvas.clientHeight);
    angle -= (dx * 4) / scale;
    if (dy) {
      manualTilt = true;
      elevation = Math.max(
        0.19,
        Math.min(1.42, elevation + (dy * 1.6) / scale)
      );
    }
    x = e.clientX;
    y = e.clientY;
  }
  canvas.addEventListener("pointermove", move);
  function release(e: PointerEvent) {
    if (e.pointerId !== pointer) return;
    // A quick swipe can finish before the browser delivers a move event.
    if (e.type === "pointerup") move(e);
    pointer = undefined;
    if (!dragging && e.type === "pointerup") {
      if (e.pointerType === "mouse") toggleSound();
      else show();
      refreshAudio();
    }
    dragging = false;
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("lostpointercapture", release);

  return (dt: number) => {
    if (pointer === undefined) {
      angle += dt * 0.056;
      autoTime += dt;
      if (!manualTilt) elevation = 0.84 + 0.14 * Math.sin(0.148 * autoTime);
    }
    return { angle, elevation };
  };
}
