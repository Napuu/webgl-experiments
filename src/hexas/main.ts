import { controls } from "./controls";
import { launch } from "./audio";
import { inventories, drift, spareShapes, keepInFrame } from "./inventory";
import * as T from "three";
import { cells, height, Move } from "./board";
import vertexShader from "./world.vert";
import boardShader from "./board.frag";
import glassShader from "./glass.frag";
import spaceShader from "./space.frag";

const canvas = document.querySelector("canvas")!;

const renderer = new T.WebGLRenderer({ canvas, antialias: true });
renderer.setClearColor(0x101833);
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(33, 1, 0.1, 350);
camera.up.set(0, 0, 1);
const time = { value: 0 },
  size = { value: new T.Vector2() };
function resize() {
  const viewport = window.visualViewport;
  const width = Math.min(
    document.documentElement.clientWidth,
    viewport?.width ?? innerWidth
  );
  const height = Math.min(
    document.documentElement.clientHeight,
    viewport?.height ?? innerHeight
  );
  if (!width || !height) return;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, 2, Math.sqrt(4e6 / (width * height)))
  );
  renderer.setSize(width, height, false);
  renderer.getDrawingBufferSize(size.value);
}
resize();
window.addEventListener("resize", resize);
window.visualViewport?.addEventListener("resize", resize);
new ResizeObserver(resize).observe(document.documentElement);

// Update the world-space reflection only when a piece lands.
function colourMap(resolution: number) {
  const surface = document.createElement("canvas");
  surface.width = surface.height = resolution;
  const context = surface.getContext("2d")!;
  const unit = resolution / 20;
  context.setTransform(unit, 0, 0, -unit, resolution / 2, resolution / 2);
  const texture = new T.CanvasTexture(surface);
  return {
    texture,
    clear() {
      context.clearRect(-10, -10, 20, 20);
      texture.needsUpdate = true;
    },
    draw({ ids, player }: Move) {
      const shape = outline(ids.map((id) => cells[id].vertices));
      context.beginPath();
      for (const pt of shape.getPoints()) context.lineTo(pt.x, pt.y);
      context.closePath();
      context.fillStyle = "#" + palette[player].getHexString();
      context.fill();
      context.lineWidth = 0.055;
      context.strokeStyle = "black";
      context.stroke();
      texture.needsUpdate = true;
    },
  };
}

const reflections = colourMap(512);
// Shared by the rail and its reflection below the board.
const celebration = { value: new T.Color(0) };
const impact = { value: new T.Vector3(0, 0, 1) };
const impactTint = { value: new T.Color(0) };
const space = new T.Mesh(
  new T.PlaneGeometry(200, 200),
  new T.ShaderMaterial({
    vertexShader,
    fragmentShader: spaceShader,
    uniforms: {
      time,
      size,
      celebration,
      pieces: { value: reflections.texture },
      reflectionStrength: { value: 1 },
    },
  })
);
space.position.z = -1.65;
scene.add(space);
const hex = new T.Shape(
  Array.from({ length: 6 }, (_, i) =>
    new T.Vector2(
      Math.cos((i * Math.PI) / 3),
      Math.sin((i * Math.PI) / 3)
    ).multiplyScalar(9.45)
  )
);
const slab = new T.ExtrudeGeometry(hex, {
  depth: 0.42,
  bevelSize: 0.09,
  bevelThickness: 0.085,
  bevelSegments: 3,
});
slab.translate(0, 0, -0.505);
scene.add(
  new T.Mesh(
    slab,
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: boardShader,
      uniforms: { time, impact, impactTint, celebration },
    })
  )
);

// Cancel shared sides, leaving one continuous bevel around the entire piece.
function outline(triangles: number[][][]) {
  const edges = new Map<string, number[]>();
  for (const verts of triangles) {
    verts.forEach((v, i) => {
      const w = verts[(i + 1) % 3];
      if (!edges.delete([w, v].join())) edges.set([v, w].join(), [...v, ...w]);
    });
  }
  const next = new Map(
    Array.from(edges.values(), ([x, y, u, v]) => [x + "," + y, [u, v]])
  );
  const points: T.Vector2[] = [];
  let point = next.values().next().value!;
  for (let i = 0; i < edges.size; i++) {
    points.push(new T.Vector2(point[0] * 0.5, point[1] * height));
    point = next.get(point.join())!;
  }
  return new T.Shape(points);
}

const palette = [0x266bff, 0xff2657, 0xffac0c, 0x35f943].map(
  (c) => new T.Color(c)
);
const inventory = inventories(palette.length);
const counters = document.querySelectorAll<HTMLElement>("#wins output");
counters.forEach((counter, i) => {
  counter.style.color = "#" + palette[i].getHexString();
});
const haloCanvas = document.createElement("canvas");
haloCanvas.width = haloCanvas.height = 128;
const ctx = haloCanvas.getContext("2d")!;
const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
for (let i = 0; i <= 16; i++)
  gradient.addColorStop(i / 16, `rgba(255,255,255,${(1 - i / 16) ** 3})`);
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 128, 128);
// One instanced draw for all the light spilling onto the board.
const glows = new T.InstancedMesh(
  new T.PlaneGeometry(3.2, 3.2),
  new T.MeshBasicMaterial({
    map: new T.CanvasTexture(haloCanvas),
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  }),
  cells.length
);
cells.forEach(({ r, i, up }, id) => {
  glows.setMatrixAt(
    id,
    new T.Matrix4().makeTranslation(
      (i - 17) * 0.5,
      (9 - r - (up ? 2 / 3 : 1 / 3)) * height,
      0.01
    )
  );
  glows.setColorAt(id, new T.Color(0));
});
glows.renderOrder = -1;
glows.instanceColor!.setUsage(T.DynamicDrawUsage);
scene.add(glows);

function makePiece(triangles: number[][][], player: number) {
  const tint = palette[player];
  const geometry = new T.ExtrudeGeometry(outline(triangles), {
    depth: 0.19,
    bevelOffset: -0.082,
    bevelSize: 0.043,
    bevelThickness: 0.043,
    bevelSegments: 3,
  });
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader: glassShader,
    uniforms: {
      time,
      tint: { value: tint },
      pulse: { value: 0 },
      opacity: { value: 1 },
    },
    transparent: true,
  });
  const piece = new T.Mesh(geometry, material);
  geometry.computeBoundingBox();
  const origin = geometry.boundingBox!.getCenter(new T.Vector3());
  geometry.translate(-origin.x, -origin.y, 0);
  piece.position.set(origin.x, origin.y, 0.05);
  scene.add(piece);
  geometry.computeBoundingSphere();
  const bounds = geometry.boundingSphere!;
  return {
    piece,
    target: piece.position.clone(),
    radius: bounds.radius + bounds.center.length(),
  };
}

const bot = new Worker(new URL("./bot.worker.ts", import.meta.url), {
  type: "module",
});
let queued: Move[] | undefined;
bot.onmessage = ({ data }) => {
  queued = data;
};
bot.postMessage(null);
let moves: Move[] = [];
function prepare(match: Move[]) {
  return palette.flatMap((_, player) =>
    spareShapes.map((shape, index) => {
      const turn = match.findIndex(
        (move) => move.player === player && move.piece === index
      );
      const triangles =
        turn < 0 ? shape : match[turn].ids.map((id) => cells[id].vertices);
      return { ...makePiece(triangles, player), player, index, turn };
    })
  );
}
let pieces: ReturnType<typeof prepare> = [];
// Seconds per phase. Below the default, both the pause and flight stretch.
const timings = [
  { gap: 2.5, flight: 1.5 },
  { gap: 1.65, flight: 1.28 },
  { gap: 1.05, flight: 1.08 },
  { gap: 0.68, flight: 0.92 },
  { gap: 0.43, flight: 0.79 },
  { gap: 0.26, flight: 0.71 },
  { gap: 0.16, flight: 0.66 },
  { gap: 0.11, flight: 0.65 },
  { gap: 0.07, flight: 0.63 },
  { gap: 0.04, flight: 0.62 },
  { gap: 0.015, flight: 0.6 },
];
const defaultPace = 6;
let pace = defaultPace;
let landed = 0;
let sinceLanding = 0;
let flightAge = 0;
let flightDuration = 0;
const orbit = controls(canvas, (step) => {
  pace =
    step === 0
      ? defaultPace
      : T.MathUtils.clamp(pace + step, 0, timings.length - 1);
  const { gap, flight } = timings[pace];
  return {
    seconds: gap + flight,
    slowest: pace === 0,
    fastest: pace === timings.length - 1,
  };
});
const cameraRight = new T.Vector3();
const tilt = new T.Quaternion();
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function animate(dt: number) {
  if (
    queued &&
    (!moves.length || (landed === moves.length && sinceLanding > 7))
  ) {
    const opening = moves.length ? 0 : 14;
    pieces.forEach(({ piece }) => {
      scene.remove(piece);
      piece.geometry.dispose();
      piece.material.dispose();
    });
    (glows.instanceColor!.array as Float32Array).fill(0);
    glows.instanceColor!.needsUpdate = true;
    pieces = prepare(queued);
    landed = opening;
    sinceLanding = 0;
    flightDuration = 0;
    inventory.reset();
    reflections.clear();
    moves = queued;
    for (const move of moves.slice(0, opening)) {
      reflections.draw(move);
      inventory.place(move, false);
    }
    queued = undefined;
    bot.postMessage(null);
  }
  sinceLanding += dt;
  if (landed < moves.length) {
    // Latch the duration at launch so a keypress cannot jump a moving piece.
    if (!flightDuration && sinceLanding >= timings[pace].gap) {
      flightDuration = timings[pace].flight;
      flightAge = Math.min(dt, sinceLanding - timings[pace].gap);
      launch(moves[landed].player);
    } else if (flightDuration) {
      flightAge += dt;
    }
    if (flightDuration && flightAge >= flightDuration) {
      sinceLanding = flightAge - flightDuration;
      flightDuration = 0;
      const move = moves[landed++];
      reflections.draw(move);
      const finished = landed === moves.length;
      inventory.place(move, finished);
      if (finished) {
        inventory.seats.forEach((seat, i) => {
          counters[i].textContent = String(seat.wins);
        });
      }
    }
  }
  inventory.update(dt);
  const resultTime = landed === moves.length ? sinceLanding : -1;
  const fadeTime = resultTime - 4;
  space.material.uniforms.reflectionStrength.value = 1 - clamp(fadeTime / 2);
  celebration.value.set(0);
  const finale = clamp(resultTime * 2) * (1 - clamp(fadeTime / 1.8));
  inventory.seats.forEach((seat, i) => {
    if (seat.winner) celebration.value.add(palette[i]);
  });
  celebration.value.multiplyScalar(
    finale * (0.78 + 0.22 * Math.sin(resultTime * 5))
  );
  impact.value.z = 1;
  cameraRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
  pieces.forEach(({ piece, player, index, target, turn, radius }) => {
    const seat = inventory.seats[player];
    const flying = turn === landed && flightDuration > 0;
    const waiting = turn < 0 || (turn >= landed && !flying);
    const latest = turn >= 0 && turn === landed - 1;
    if (latest) {
      impact.value.set(target.x, target.y, clamp(sinceLanding / 0.54));
      impactTint.value.copy(palette[player]);
    }
    const t = seat.clock;
    // Two ripples follow the order in which the winning pieces landed.
    const waveTime = resultTime - (1.42 * turn) / moves.length;
    const wave =
      seat.winner && turn >= 0
        ? Math.exp(-(((waveTime - 0.22) / 0.24) ** 2)) +
          0.66 * Math.exp(-(((waveTime - 2.1) / 0.32) ** 2))
        : 0;
    const fade = clamp((fadeTime - Math.max(turn, 0) * 0.017) / 1.4);
    const phase = index * 2.4 + player;
    const uniforms = piece.material.uniforms;
    const progress = flying ? flightAge / flightDuration : waiting ? 0 : 1;
    const flight = T.MathUtils.smoothstep(progress, 0, 1);
    if (progress < 1) {
      const size = drift(camera, player, index, t, piece.position);
      piece.position.lerp(target, flight);
      const arc = Math.sin(flight * Math.PI);
      piece.position.addScaledVector(cameraRight, arc * 0.9 * Math.sin(phase));
      // Bias the crest slightly toward the destination without a hover.
      piece.position.z += 4.65 * arc * (1 + 0.75 * (flight - 0.5));
      piece.scale.setScalar(size + (1 - size) * flight);
      piece.rotation.set(
        (1 - flight) * 0.25 * Math.cos(t * 0.59 + phase),
        (1 - flight) * 0.26 * Math.sin(t * 0.7 + phase),
        (1 - flight) * (1.8 * Math.sin(phase + t * 0.31))
      );
      piece.quaternion.premultiply(
        tilt.setFromAxisAngle(cameraRight, 0.48 * (1 - flight))
      );
      keepInFrame(camera, piece.position, radius * piece.scale.x);
    } else {
      piece.position.copy(target);
      piece.position.z += 0.65 * fade * fade + 0.54 * wave;
      piece.rotation.set(0, 0, 0);
      piece.scale.setScalar(1);
    }
    const dim = seat.dim * (waiting ? 0.77 : 0.29);
    uniforms.opacity.value = (1 - fade) * (waiting ? 0.88 : 1) * (1 - dim);
    if (waiting) {
      // The next piece brightens just before leaving its group.
      uniforms.pulse.value =
        turn === landed
          ? 0.24 * clamp(1 + (sinceLanding - timings[pace].gap) / 0.16)
          : 0;
      return;
    }
    const victory = seat.winner
      ? 0.16 * clamp(resultTime * 2) + 0.55 * wave
      : 0;
    const pulse =
      victory +
      0.24 * (1 - flight) +
      (latest || flying
        ? 0.56 *
          Math.exp(-(flying ? flightDuration - flightAge : sinceLanding) * 11)
        : 0);
    uniforms.pulse.value = pulse;
    const light = palette[player]
      .clone()
      .multiplyScalar(
        (1 - fade) * (0.19 * (1 - seat.dim * 0.6) + pulse) * flight
      );
    for (const id of moves[turn].ids) glows.setColorAt(id, light);
  });
  glows.instanceColor!.needsUpdate = true;
}

let ready = false;
const replay = document.querySelector("video")!;
let previous = performance.now();
function frame(now: number) {
  if (replay.src) {
    bot.terminate();
    return;
  }
  const dt = Math.min(0.08, (now - previous) / 1000);
  previous = now;
  time.value += dt;

  const { angle, elevation } = orbit(dt);
  const sin = Math.sin(elevation),
    cos = Math.cos(elevation);
  // Fit a circle around the rail. The near edge projects farther from
  // centre than the far edge, so shift the frustum to split the difference.
  const radius = 9.6;
  const focal = 1 / Math.tan((camera.fov * Math.PI) / 360);
  const distance = Math.max(
    Math.max(26, 29.4 + 18.6 * (elevation - 0.84), 36 * sin + 1),
    Math.hypot(
      radius * cos,
      (camera.aspect >= 1.2 ? 55 : 38) / camera.aspect,
      camera.aspect < 1.2 ? 52 : 0
    )
  );
  camera.position
    .set(Math.sin(angle) * cos, -Math.cos(angle) * cos, sin)
    .multiplyScalar(distance);
  camera.lookAt(0, 0, 0);
  camera.projectionMatrix.elements[9] =
    (-focal * radius * radius * sin * cos) /
    (distance * distance - radius * radius * cos * cos);
  camera.updateMatrixWorld();
  animate(dt);
  renderer.render(scene, camera);
  if (!ready && moves.length) {
    ready = true;
    canvas.dispatchEvent(new Event("hexasready"));
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
