import { add, clamp, Material, Mesh, noise, random, scale, cross, unit, Vec } from "./mesh";

import { spruce } from "./spruce";

const snow: Vec = [1, 1, 1];
const trail = (z: number) => 1.29 - 0.39 * (z - 3) + 0.77 * Math.sin((z - 3) * 0.51);

function height(x: number, z: number) {
  const outside = clamp((Math.hypot(x - 2.65, z) - 3.4) * 0.36);
  const drifts =
    0.28 * noise(0.32 * x, 0.47 * z) +
    0.115 * noise(0.64 * x, 1.3 * z) +
    0.039 * noise(1.38 * x, 2.77 * z);
  const bank = Math.max(x - 4, 0) * 0.19 + Math.min(x + 1, 0) * 0.115 + Math.min(z + 5, 0) * 0.138;
  const path = clamp((z - 3) * 1.5) * Math.exp(-((x - trail(z)) ** 2) * 1.33);
  return (
    0.061 +
    bank * outside +
    (0.34 + outside * 0.72) * drifts * (1 - path * 0.76) -
    path * 0.135 +
    0.14 * noise(x * 0.15, z * 0.17) +
    0.008 * noise(5 * x, 7 * z)
  );
}

// Damp down the snow near each object and keep the footprint depressions
// in the same height field as the rolling ground.
export function landscape(mesh: Mesh) {
  const occluders: [number, number, number][] = [];
  function tree(x: number, z: number, h: number, detail: number, load: number) {
    spruce(mesh, [x, height(x, z) - 0.23, z], h, detail, load);
    occluders.push([x, z, h * 0.255]);
  }
  for (const [x, z, h, level, load] of [
    [8.14, 5.15, 8.75, 2, 0.92],
    [7.68, 1.1, 5.86, 1, 0.28],
    [9.2, -4, 7.36, 1, 0.61],
    [6.8, -6, 5.65, 1, 0.86],
    [5.3, -7.2, 3.8, 0, 0.49],
    [6.68, 6.58, 2.38, 1, 0.47],
    [-8.04, 4.69, 7.9, 2, 0.38],
    [-7.8, 1, 5.44, 1, 0.95],
    [-6.33, 2.96, 2.35, 1, 0.25],
    [-8.2, -6.8, 4.57, 1, 0.33],
    [-5.83, -3, 3.2, 1, 0.71],
    [-4.72, -2.62, 1.86, 1, 0.37],
    [-4.86, 7.92, 1.45, 1, 0.8],
    [5.23, 10, 1.7, 1, 0.52],
  ])
    tree(x, z, h, level, load);
  for (let i = 0; i < 42; i++) {
    const x = random() * 36 - 18,
      z = -7 - random() * 23;
    const size = 1.56 + random() * 3.92;
    tree(x, z, x > -3 && x < 6.2 ? size * 0.61 : size, 0, 0.2 + random() * 0.79);
  }

  function rock(x: number, z: number, r: number) {
    const y = height(x, z);
    occluders.push([x, z, r * 1.41]);
    mesh.pillow(
      [x, y, z],
      [r, 0.59 * r, 0.72 * r],
      [0.18, 0.18, 0.21],
      0.29,
      0.04,
      7,
      Material.Matte
    );
    mesh.pillow([x, y + 0.37 * r, z], [1.04 * r, 0.51 * r, 0.86 * r], snow, 0.29, 0.12, 15);
  }
  for (const [x, z, r] of [
    [-4.9, 8.3, 0.89],
    [-3.97, 8.46, 0.38],
    [4.72, 10.43, 1.08],
    [3.67, 10.7, 0.49],
    [3.34, 11, 0.24],
    [-1.85, 3.1, 0.46],
    [5.81, 5, 0.64],
    [-4.13, 13.71, 0.76],
  ])
    rock(x, z, r);

  // Sparse, bent stems peeking out of the drifts. Group the remaining
  // growth around stones, where the wind has stripped away loose snow.
  for (const [x, z, size] of [
    [-3.61, 8.47, 0.31],
    [-4.39, 7.19, 0.25],
    [3.11, 10.6, 0.24],
    [4.02, 11.31, 0.32],
    [-2.26, 3.34, 0.33],
    [-1.42, 3.14, 0.18],
    [2.46, 6.08, 0.24],
    [-3.63, 12.81, 0.22],
    [2.96, 11.15, 0.16],
    [-5.1, 1.14, 0.26],
    [5.38, 5.6, 0.28],
  ]) {
    const count = Math.floor(4 + random() * 7);
    for (let i = 0; i < count; i++) {
      const a = x + random() * 0.23,
        b = z + random() * 0.21;
      const root: Vec = [a, height(a, b) - 0.044, b];
      const length = size * (0.35 + 0.78 * random());
      const lean = length * (0.6 + 0.7 * random()) * (random() < 0.18 ? -1 : 1);
      const drift = (random() - 0.5) * size;
      const bend = 0.83 + random() * 0.64;
      const stalk: Vec = scale([0.414, 0.387, 0.324], 0.75 + 0.54 * random());
      let p = root;
      for (let j = 1; j <= 7; j++) {
        const t = j / 7;
        const q = add(root, [lean * t ** 1.52, length * t * (1.54 - bend * t), drift * t]);
        mesh.pole(p, q, 0.006 - 0.003 * t, 0.0055 - 0.003 * t, stalk, 5);
        p = q;
      }
    }
  }

  const steps: Vec[] = [];
  for (let i = 0; i < 28; i++) {
    const z = 3.98 + i * 0.466 + random() * 0.09;
    steps.push([trail(z) + (i % 2 ? 0.13 : -0.13), 0.39 - 0.39 * Math.cos((z - 3) * 0.51), z]);
  }
  // Concentrate the tessellation where the boots have broken through the crust.
  function spaced(t: number, near: number, far: number, split: number) {
    const excess = Math.max(0, Math.abs(t) - split) / (1 - split);
    return t * near + Math.sign(t) * excess ** 2 * (far - near);
  }
  const columns = 440,
    rows = 410;
  const points: { p: Vec; ao: number }[] = [];
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= columns; i++) {
      const u = i / columns,
        v = j / rows;
      const x = spaced(u * 2 - 1, 8.7, 57, 0.7),
        z = 8 + spaced(v * 2 - 1, 10, 58, 0.69);
      let y = height(x, z);
      let ao = 1;
      const dx = Math.abs((x - 2.65) * 0.82 + z * 0.573) - 2.5;
      const dz = Math.abs(z * 0.82 - (x - 2.65) * 0.573) - 2.77;
      const hutDistance = Math.max(0, dx, dz);
      ao -= 0.51 * Math.exp(-hutDistance * 1.47);
      // Wind piles snow in the lee of the corners. The steps have been dug out.
      const clearOfSteps = clamp((Math.abs(x - 1.23) - 0.46) * 1.85);
      const bank = 0.39 + 0.153 * noise(x * 1.21, z) + 0.043 * noise(x * 2.7, z * 2.6);
      y += bank * Math.exp(-hutDistance * hutDistance * 1.53) * clearOfSteps;
      for (const [a, b, r] of occluders) {
        if (Math.abs(a - x) > r * 2 || Math.abs(b - z) > r * 2) continue;
        const d = ((a - x) ** 2 + (b - z) ** 2) / (r * r);
        ao *= 1 - 0.56 * Math.exp(-2 * d);
        y += 0.105 * Math.exp(-1.5 * d);
      }
      if (z > 3.5 && Math.abs(x - trail(z)) < 0.8)
        for (const [a, slope, b] of steps) {
          if (Math.abs(b - z) > 0.39) continue;
          const d = ((x - a + (z - b) * slope) * 9) ** 2 + ((z - b) * 5.8) ** 2;
          const dent = Math.exp(-d * 1.28);
          y += 0.018 * Math.exp(-((d - 1.68) ** 2) * 0.94) - 0.088 * dent;
          ao *= 1 - 0.49 * dent;
        }
      const p: Vec = [x, y, z];
      // Temporarily store the grid so normals include depressions and banks.
      points.push({ p, ao });
    }
  function point(i: number, j: number) {
    return points[
      Math.min(rows, Math.max(0, j)) * (columns + 1) + Math.min(columns, Math.max(0, i))
    ].p;
  }
  mesh.grid(columns, rows, (u, v) => {
    const i = Math.round(u * columns),
      j = Math.round(v * rows),
      { p, ao } = points[j * (columns + 1) + i];
    const normal = unit(
      cross(add(point(i, j + 1), point(i, j - 1), -1), add(point(i + 1, j), point(i - 1, j), -1))
    );
    mesh.vertex(p, normal, scale(snow, ao), Material.Ground);
  });
}
