import { toggleSound, touchSound, updateSound } from "./sound";
import * as THREE from "three";
import Stats from "stats.js";
import vertexShader from "./flow.vert";
import fragmentShader from "./flow.frag";

const canvas = document.querySelector("canvas")!;
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setClearColor(0x020512);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 40);
const stats = new URLSearchParams(location.search).has("stats")
  ? new Stats()
  : null;
if (stats) document.body.append(stats.dom);

// Each seed identifies a parcel by its angle, distance across the sheet and thickness.
const count = matchMedia("(pointer: coarse)").matches ? 280000 : 800000;
const seeds = new Float32Array(count * 3);
for (let i = 0; i < seeds.length; i += 3) {
  seeds[i] = Math.random() * Math.PI * 2;
  seeds[i + 1] = Math.random() * 2 - 1;
  seeds[i + 2] = Math.pow(Math.random(), 4) * (Math.random() - 0.5);
}
const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(seeds, 3));
const uniforms = {
  time: { value: 0 },
  size: { value: 1 },
  pointer: { value: new THREE.Vector2() },
  current: { value: new THREE.Vector4(6, 1, 1, 0.45) },
  strength: { value: 0 },
};
const material = new THREE.ShaderMaterial({
  uniforms,
  vertexShader,
  fragmentShader,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});
// Recycle each ring once it has passed completely behind the camera.
const spacing = 8;
const flow = new THREE.Group();
scene.add(flow);
const rings = Array.from({ length: 4 }, (_, i) => {
  const ring = new THREE.Points(geometry, material);
  ring.frustumCulled = false;
  ring.position.z = -spacing * (i + 1);
  ring.rotation.set(0.65 * Math.sin(i * 2), i * 1.7, 0.6 * Math.cos(i * 2));
  flow.add(ring);
  return ring;
});

function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 3));
  const { clientWidth: width, clientHeight: height } = canvas;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  // Turn the wide sheets along the long axis of a phone screen.
  const portrait = 1 - THREE.MathUtils.smoothstep(camera.aspect, 0.55, 1);
  flow.rotation.z = (portrait * Math.PI) / 2;
  camera.fov = 54 + 14 * portrait;
  camera.updateProjectionMatrix();
  uniforms.size.value = Math.max(
    1.8,
    Math.sqrt((canvas.width * canvas.height) / count) * 1.35
  );
}
resize();
new ResizeObserver(resize).observe(canvas);
window.addEventListener("resize", resize);

const target = new THREE.Vector2();
// Focus distance, rotation, axial displacement and radial falloff.
const current = uniforms.current.value.clone();
const random = THREE.MathUtils.randFloat;
const sign = () => (Math.random() < 0.5 ? -1 : 1);

function planSweep(start: number) {
  return {
    start,
    duration: random(2.2, 4.2),
    direction: sign(),
    height: random(-0.4, 0.4),
    slope: random(-0.38, 0.38),
    bend: sign() * random(0.15, 0.45),
    turns: Math.random() < 0.4 ? 2 : 1,
    vertical: Math.random() < (camera.aspect < 1 ? 0.7 : 0.2),
    travel: sign() * random(3, 5),
    spin: sign() * random(0.65, 1.1),
    falloff: random(0.25, 0.55),
    power: random(0.3, 0.48),
  };
}
let pass = planSweep(2);

function scheduleSweep(t: number) {
  pass = planSweep(t + random(4, 10));
}

function sweep(t: number) {
  const phase = (t - pass.start) / pass.duration;
  if (phase < 0) return 0;
  if (phase >= 1) {
    scheduleSweep(t);
    return 0;
  }
  const arc = Math.PI * phase;
  const along = 2 * phase - 1;
  target.set(
    pass.direction * along * 1.25,
    pass.height + pass.slope * along + pass.bend * Math.sin(pass.turns * arc)
  );
  if (pass.vertical) target.set(target.y, target.x);
  // Move the strongest part of the current through successive sheets.
  current.set(
    7.5 - pass.travel * Math.cos(arc),
    pass.spin,
    -Math.sign(pass.travel) * 2.8,
    pass.falloff
  );
  return Math.sin(arc) ** 2;
}

let stirring = false;
let previous: PointerEvent | undefined;
let manualLevel = 0;
canvas.onpointerdown = (event) => {
  if (!event.isPrimary || event.button !== 0 || previous) return;
  canvas.setPointerCapture(event.pointerId);
  previous = event;
};
function track(event: PointerEvent) {
  if (!previous || event.pointerId !== previous.pointerId) return;
  const pixels = Math.hypot(
    event.clientX - previous.clientX,
    event.clientY - previous.clientY
  );
  if (!stirring && pixels < (event.pointerType === "touch" ? 12 : 6)) return;
  const seconds = Math.max(
    0.008,
    (event.timeStamp - previous.timeStamp) / 1000
  );
  const speed =
    pixels / (seconds * Math.min(canvas.clientWidth, canvas.clientHeight));
  manualLevel = Math.max(manualLevel, Math.min(1, speed));
  target.set(
    (event.clientX / canvas.clientWidth) * 2 - 1,
    1 - (event.clientY / canvas.clientHeight) * 2
  );
  if (!stirring) {
    current.set(
      random(4, 8),
      sign() * random(0.65, 1),
      random(-1, 1),
      random(0.35, 0.6)
    );
    uniforms.pointer.value.copy(target);
  }
  previous = event;
  stirring = true;
}
canvas.onpointermove = track;
function release(event: PointerEvent) {
  if (event.pointerId !== previous?.pointerId) return;
  if (event.type === "pointerup") {
    track(event);
    if (event.pointerType === "touch") touchSound(stirring);
    else if (!stirring) toggleSound();
  }
  previous = undefined;
  if (stirring) scheduleSweep(uniforms.time.value);
  stirring = false;
}
canvas.onpointerup = release;
canvas.onpointercancel = release;
canvas.onlostpointercapture = release;

function flightPath(t: number, point: THREE.Vector3) {
  return point.set(
    1.25 * Math.min(1, camera.aspect) * Math.sin(0.46 * t),
    0.65 * Math.sin(0.68 * t + 0.4),
    -2.25 * t
  );
}

const focus = new THREE.Vector3();
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  stats?.begin();
  const dt = Math.min(clock.getDelta(), 0.15);
  const t = (uniforms.time.value += dt);
  flightPath(t, camera.position);
  camera.lookAt(flightPath(t + 1.4, focus));
  for (const ring of rings) {
    if (ring.position.z > camera.position.z + spacing) {
      ring.position.z -= rings.length * spacing;
    }
  }
  const autoLevel = stirring ? 0 : sweep(t);
  const pull = stirring ? 0.09 + 0.26 * manualLevel : autoLevel * pass.power;
  uniforms.current.value.lerp(current, 1 - Math.exp(-7 * dt));
  updateSound(Math.max(manualLevel, autoLevel), target.x);
  manualLevel *= Math.exp(-7 * dt);
  uniforms.pointer.value.lerp(target, 1 - Math.exp(-12 * dt));
  uniforms.strength.value = THREE.MathUtils.damp(
    uniforms.strength.value,
    pull,
    stirring ? 4 : 12,
    dt
  );
  renderer.render(scene, camera);
  stats?.end();
});
