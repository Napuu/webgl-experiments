import { add, clamp, cross, Material, Mesh, noise, random, scale, tau, unit, Vec } from "./mesh";

const bark: Vec = [0.13, 0.098, 0.092];

// Elliptical ends without a hard edge where the snow reaches full depth.
function roundEnd(x: number) {
  const d = 1 - clamp(x);
  return Math.sqrt(1 - d * d);
}

// Tykky varies with exposure. A heavy crown bends over as the rime joins
// neighbouring branches, while open branches carry separate shelves of snow.
export function spruce(mesh: Mesh, base: Vec, h: number, detail: number, load: number) {
  const lean = (random() - 0.41) * h * (0.06 + 0.19 * load);
  const bend = load * load * h * (random() - 0.35) * 0.145;
  const trunk = (v: number): Vec =>
    add(base, [lean * v * v + bend * v ** 7, v * h, 0.17 * lean * v ** 3]);
  for (let i = 0; i < 10; i++) {
    const radius = (v: number) => h * (0.021 - 0.019 * v);
    mesh.pole(trunk(i / 10), trunk((i + 1) / 10), radius(i / 10), radius((i + 1) / 10), bark, 7);
  }
  const spread = (0.17 + 0.083 * random()) * (1 - 0.39 * load);
  const count = Math.floor(29 + detail * 23 + random() * 11);
  const start = 0.057 + random() * 0.15;
  const tiers = 7 + random() * 6;
  const phase = random() * tau;
  // A continuous field around the tree gives neighbouring boughs shared
  // pockets of shelter. Sample it on the crown as well as the branches.
  function snowLoad(v: number, angle: number) {
    const pocket = noise(
      phase + Math.cos(angle) * 1.36 + v * 2.7,
      v * 6.7 + Math.sin(angle) * 1.36
    );
    const lee = Math.cos(angle + 0.86 * Math.sin(phase + v * 11));
    const shelf = Math.sin(phase + v * 19 + 1.6 * Math.sin(angle));
    return clamp(0.08 + 0.83 * load + 0.22 * lee + 0.26 * shelf + 0.53 * pocket);
  }
  for (let i = 0; i < count; i++) {
    const f = i / count;
    const v = start + (0.965 - start) * (f + 0.007 * Math.sin(f * tiers * tau));
    const root = trunk(v);
    const angle = i * 2.4 + phase + random() * 0.85;
    const dir: Vec = [Math.cos(angle), 0, Math.sin(angle)];
    const side: Vec = [-dir[2], 0, dir[0]];
    const band = Math.sin(phase + v * tiers * tau);
    const density = clamp(load + 0.18 * band + 0.16 * dir[0] + 0.23 * (random() - 0.5));
    const patch = noise(phase + i * 3.1, base[0]);
    const ice = clamp(snowLoad(v, angle) + 0.29 * patch);
    const length = h * spread * (0.1 + (1 - v) ** 0.73) * (0.64 + 0.55 * random() + 0.12 * band);
    const droop = 0.14 + 0.36 * random() + ice * 0.64;
    const radius = h * (0.011 + 0.023 * ice) + length * 0.031;
    const at = (t: number) => add(add(root, dir, t * length), [0, -length * droop * t ** 1.55, 0]);
    const green: Vec = scale([0.077, 0.134, 0.152], 0.72 + random() * 0.43);
    const c: Vec = scale([1, 1, 1], 0.58 + 0.29 * v + 0.13 * random());
    mesh.pole(root, at(0.59), radius * 0.69, radius * 0.42, green, 5);
    mesh.pole(at(0.59), at(1), radius * 0.42, 0.005, green, 5);

    // Exposed sprays and snow collecting at some of their forks.
    if (detail > 0 && density < 0.8) {
      for (let j = 0; j < detail * 5 + 4; j++) {
        const t = 0.14 + 0.82 * random();
        const l = length * (1.15 - t) * (0.23 + 0.2 * random());
        const tip = add(add(add(at(t), dir, l * 0.42), side, l * (j % 2 ? 1 : -1)), [
          0,
          -l * (0.52 + 0.8 * random()),
          0,
        ]);
        mesh.pole(at(t), tip, radius * 0.61, 0.004, green, 5);
        const drift = ice + 0.37 * noise(i * 2.8, j * 0.41);
        if (drift > 0.36 && j % 2 === 0)
          mesh.pillow(
            add(at(t), add(tip, at(t), -1), 0.47),
            [radius * 1.17, radius * (0.57 + drift * 0.51), radius],
            c,
            angle,
            -droop,
            6
          );
      }
    }
    const reach = clamp(0.37 + 0.64 * ice + 0.31 * (random() - 0.4));
    const thickness = radius * (0.54 + ice * 0.98) * (0.73 + 0.52 * random());
    if (ice < 0.08) continue;

    // A cap follows the curved branch. Vary its width along the branch
    // and around it, leaving thin necks between the heavier folds.
    const tipLoad = noise(phase * 3, i * 4.62);
    const twist = i * 2.66 + phase;
    function cap(u: number, t: number): Vec {
      const a = tau * u;
      const along = t * reach;
      const rounding = roundEnd(t * 3.4) * roundEnd((1 - t) * 2.65);
      const neck = 0.5 + 0.5 * Math.cos(t * 10 + twist);
      const lobe = 1 + 0.105 * Math.sin(a * 3 + twist + t * 7) + 0.086 * Math.sin(a * 2 - t * 10);
      const r = thickness * rounding * lobe * (1.13 - 0.41 * neck + tipLoad * t * 0.31);
      const p = add(
        at(along),
        side,
        Math.cos(a) * r * 1.24 + thickness * 0.18 * Math.sin(t * 7 + twist)
      );
      return add(p, [0, thickness * (0.57 - 0.26 * t) + Math.sin(a) * r, 0]);
    }
    if (detail) {
      const resolution = detail === 2 ? 14 : 11;
      mesh.grid(resolution, resolution, (u, step) => {
        const t = 0.5 - 0.5 * Math.cos(step * Math.PI);
        const p = cap(u, t);
        const n =
          t === 0
            ? scale(dir, -1)
            : t === 1
            ? dir
            : unit(cross(add(cap(u, t + 0.002), p, -1), add(cap(u + 0.002, t), p, -1)));
        mesh.vertex(p, n, scale(c, 0.83 + 0.17 * t), Material.Snow);
      });
    } else {
      mesh.pillow(
        add(at(reach * 0.49), [0, thickness * 0.46, 0]),
        [length * reach * 0.58, thickness, radius * (1.24 + 0.52 * ice)],
        c,
        angle,
        -droop * reach * 0.92,
        6
      );
    }
    // A few sheltered tips carry pendants below the rest of the bough.
    if (ice > 0.42 && tipLoad > -0.21) {
      const size = radius * (0.86 + 0.32 * tipLoad);
      mesh.pillow(
        add(at(reach * 0.91), [0, -size * 0.27, 0]),
        [size, size * (1.06 + 0.93 * tipLoad), size * 0.87],
        c,
        angle,
        -droop,
        detail ? 10 : 6
      );
    }
  }

  // A continuous wind-bent crown. The radial lobes blend into a long,
  // asymmetric mantle on the most heavily loaded spruces.
  const extent = 0.09 + 0.84 * load ** 2;
  function crown(u: number, t: number): Vec {
    const v = 1.032 - extent * t;
    const a = tau * u;
    const bulge =
      1 +
      0.18 * Math.sin(a * 3 + v * 18) +
      0.089 * Math.sin(a * 5 - v * 24) +
      0.132 * Math.sin(phase + v * 52);
    const cover = snowLoad(v, a);
    const width =
      h *
      (0.29 + 0.93 * cover) *
      (0.013 + 0.033 * load + 0.038 * t * load) *
      bulge *
      roundEnd(t * 7) *
      roundEnd((1 - t) * 6);
    return add(trunk(v), [Math.cos(a) * width, 0, Math.sin(a) * width]);
  }
  mesh.grid(detail ? 28 : 11, Math.ceil(12 + extent * (detail ? 72 : 38)), (u, t) => {
    const p = crown(u, t);
    const n =
      t === 0
        ? ([0, 1, 0] as Vec)
        : t === 1
        ? ([0, -1, 0] as Vec)
        : unit(cross(add(crown(u + 0.001, t), p, -1), add(crown(u, t + 0.001), p, -1)));
    mesh.vertex(p, n, scale([1, 1, 1], 0.98 - 0.26 * t), Material.Snow);
  });
}
