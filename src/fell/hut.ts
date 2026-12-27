import { add, cross, Material, Mesh, random, scale, unit, Vec, tau } from "./mesh";

const cs = Math.cos(0.61),
  sn = Math.sin(0.61);
export function local(x: number, y: number, z: number): Vec {
  return [2.65 + x * cs - z * sn, y, z * cs + x * sn];
}
export const chimney = local(0.83, 4.36, -0.72);
export const pane = local(-1.26, 1.31, 2.96);

const wood: Vec = [0.319, 0.268, 0.224],
  cut: Vec = [0.407, 0.348, 0.277],
  dark: Vec = [0.094, 0.088, 0.08];
const iron: Vec = [0.088, 0.097, 0.106],
  rust: Vec = [0.26, 0.152, 0.111],
  snow: Vec = [1, 1, 1];
const red: Vec = [0.428, 0.193, 0.122];

export function hut(mesh: Mesh) {
  // The axes of boxes can follow the pitch of the roof or turn the corner.
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Vec,
    m = Material.Timber,
    angle = 0,
    side = false
  ) {
    const a = Math.cos(angle),
      b = Math.sin(angle);
    function corner(i: number, j: number, k: number) {
      const dx = (i * w * a - j * h * b) * 0.5;
      return local(
        x + (side ? k * d * 0.5 : dx),
        y + (i * w * b + j * h * a) * 0.5,
        z + (side ? dx : k * d * 0.5)
      );
    }
    for (let axis = 0; axis < 3; axis++)
      for (const s of [-1, 1]) {
        const face = (u: number, v: number) =>
          axis === 0 ? corner(s, u, v) : axis === 1 ? corner(v, s, u) : corner(u, v, s);
        const p = face(-1, -1);
        const n = unit(cross(add(face(1, -1), p, -1), add(face(-1, 1), p, -1)));
        // Texture coordinates follow the cut of this individual board.
        const center = local(x, y, z);
        mesh.grid(1, 1, (u, v) => {
          const point = face(u * 2 - 1, v * 2 - 1);
          const delta = add(point, center, -1);
          const dx = side ? -sn * delta[0] + cs * delta[2] : cs * delta[0] + sn * delta[2];
          const along = a * dx + b * delta[1],
            across = a * delta[1] - b * dx;
          const vertical = m === Material.Plank;
          mesh.vertex(
            point,
            scale(n, side ? -s : s),
            c,
            m,
            (vertical ? across : along) + x * 3.1 + y * 7.7,
            (vertical ? along : across) + z * 3.4 + x * 6.2
          );
        });
      }
  }

  // Overlap the corners with the returns offset by half a course.
  const timber = () => scale(wood, 0.71 + random() * 0.5);
  const end = () => scale(cut, 0.53 + random() * 0.61);
  const course = 0.21;
  const radius = () => 0.119 + 0.006 * random();
  const wallColour = () => scale(wood, 0.91 + random() * 0.21);
  const sawn = () => scale(cut, 0.84 + random() * 0.19);
  for (let i = 0; i < 12; i++) {
    const y = i * course - 0.135;
    for (const z of [-2.65, 2.65]) {
      const left = 2.652 + random() * 0.034;
      const right = 2.652 + random() * 0.034;
      const shade = 0.96 + random() * 0.08;
      mesh.pole(
        local(-left, y, z),
        local(right, y, z),
        radius(),
        radius(),
        scale(wallColour(), shade),
        24,
        Material.Log,
        sawn()
      );
    }
    if (i < 11)
      for (const x of [-2.41, 2.41]) {
        const sideY = y + course * 0.5;
        mesh.pole(
          local(x, sideY, -2.889 - random() * 0.031),
          local(x, sideY, 2.889 + random() * 0.031),
          0.121,
          radius(),
          wallColour(),
          24,
          Material.Log,
          sawn()
        );
      }
  }

  // Continue the wall up the gable, trimming each course to the roof pitch.
  const ridge = 3.12,
    slope = 0.356,
    pitch = Math.atan(slope);
  for (let i = 0; i < 4; i++) {
    const y = 2.385 + i * course;
    const c = wallColour();
    mesh.grid(24, 1, (u, v) => {
      const dy = Math.max(-course / 2, Math.min(course / 2, 0.121 * Math.sin(tau * u)));
      const width = Math.max(0, (ridge - y - dy - 0.025) / slope);
      const x = width * (v * 2 - 1);
      const n: Vec = [-sn * Math.cos(tau * u), Math.sin(tau * u), cs * Math.cos(tau * u)];
      mesh.vertex(
        local(x, y + dy, 2.65 + 0.121 * Math.cos(tau * u)),
        n,
        c,
        Material.Log,
        x + i * 4.3,
        dy
      );
    });
  }
  for (const s of [-1, 1]) {
    box(1.45 * s, ridge - 1.45 * slope, 0, 3.11, 0.146, 6.51, dark, Material.Timber, -s * pitch);
    box(
      1.45 * s,
      ridge - 1.45 * slope,
      3.29,
      3.15,
      0.187,
      0.109,
      timber(),
      Material.Timber,
      -s * pitch
    );
    box(2.89 * s, 2.053, 0, 0.118, 0.217, 6.54, wood);
    // The ends of the purlins sit flush behind the verge board.
    box(s * 1.52, ridge - 1.52 * slope - 0.132, 2.945, 0.135, 0.158, 0.58, dark);
  }
  // Galvanised repair plates around the split fascia and stove flashing.
  for (const x of [-1.89, 0.52, 2.7]) {
    const a = -Math.sign(x) * pitch;
    const y = ridge - Math.abs(x) * slope;
    box(x, y, 3.356, 0.41, 0.13, 0.021, rust, Material.Matte, a);
    for (const s of [-1, 1])
      box(x + s * 0.146, y + s * 0.146 * Math.tan(a), 3.37, 0.024, 0.024, 0.016, iron);
  }

  // Scoured patches at the windward verge reveal strips of the tar felt.
  function roof(x: number, z: number): Vec {
    const ripple =
      0.055 * Math.sin(x * 2 + z * 1.6) +
      0.029 * Math.cos(4 * z - x) +
      0.015 * Math.sin(8 * z + 5 * x);
    const lip = Math.max(0, Math.abs(x) - 2.73, Math.abs(z) - 3.08) / 0.29;
    const scour = 0.204 * Math.exp(-((x - 2.46) ** 2) * 3) * (0.5 + 0.5 * Math.cos(z * 2.7));
    const felt = ridge - slope * Math.abs(x);
    const cover = 0.39 + slope * (Math.abs(x) - Math.hypot(x, 0.29)) + ripple - scour;
    // Fold snow into the fascia at a fixed depth even at the corners.
    return local(x, felt + cover * (1 - lip ** 3) + 0.025 * lip ** 3, z);
  }
  mesh.grid(108, 105, (u, v) => {
    const x = (u - 0.5) * 6.04,
      z = (v - 0.5) * 6.74;
    const p = roof(x, z);
    const n = unit(cross(add(roof(x, z + 0.01), p, -1), add(roof(x + 0.01, z), p, -1)));
    mesh.vertex(p, n, snow, Material.Snow);
  });
  for (let i = 0; i < 28; i++) {
    const z = random() * 6.2 - 3.1;
    mesh.pole(
      local(2.94, 2.13, z),
      local(2.94, 1.949 - random() * 0.25, z),
      0.015,
      0.002,
      [0.39, 0.48, 0.54],
      5
    );
  }

  // One small stove-lit sash, inset between rough layers of trim.
  box(-1.26, 1.31, 2.813, 1.099, 0.943, 0.098, dark);
  box(-1.26, 1.31, 2.869, 0.857, 0.665, 0.031, snow, Material.Glass);
  for (const s of [-1, 1]) {
    box(-1.26 + s * 0.475, 1.31, 2.923, 0.106, 0.892, 0.138, end(), Material.Plank);
    box(-1.26, 1.31 + s * 0.387, 2.93, 1.137, 0.116, 0.159, wood);
  }
  box(-1.26, 1.31, 2.912, 0.043, 0.686, 0.054, dark);
  box(-1.26, 1.302, 2.915, 0.88, 0.036, 0.054, dark);
  mesh.pillow(local(-1.25, 1.005, 2.998), [0.565, 0.067, 0.095], snow, 0.61, -0.045);

  // A recessed, close-boarded door under a single lintel.
  const jamb: Vec = [0.36, 0.307, 0.248];
  box(0.51, 1.087, 2.772, 1.165, 1.959, 0.07, dark);
  for (let i = 0; i < 5; i++) {
    box(
      0.51 + (i - 2) * 0.181,
      1.085,
      2.831,
      0.177,
      1.773,
      0.054,
      scale(red, 0.91 + 0.15 * random()),
      Material.Plank
    );
  }
  for (const s of [-1, 1]) {
    box(0.51 + s * 0.537, 1.071, 2.824, 0.14, 1.861, 0.21, jamb, Material.Plank);
    box(0.51 + s * 0.476, 1.075, 2.92, 0.025, 1.859, 0.036, cut, Material.Plank);
  }
  box(0.51, 2.062, 2.844, 1.252, 0.145, 0.213, jamb);
  box(0.51, 0.153, 2.881, 1.18, 0.084, 0.162, wood);
  // Two strap hinges and a projecting latch, all bedded against the door.
  for (const y of [0.49, 1.68]) {
    box(0.796, y, 2.872, 0.379, 0.052, 0.025, iron, Material.Matte);
    box(0.967, y, 2.922, 0.048, 0.128, 0.057, iron, Material.Matte);
    for (const x of [0.649, 0.785, 0.921])
      mesh.pole(
        local(x, y, 2.882),
        local(x, y, 2.897),
        0.013,
        0.011,
        iron,
        6,
        Material.Matte,
        wood
      );
  }
  box(0.194, 1.077, 2.868, 0.073, 0.197, 0.025, iron, Material.Matte);
  box(0.197, 1.105, 2.896, 0.047, 0.044, 0.058, iron, Material.Matte);
  box(0.262, 1.105, 2.93, 0.164, 0.038, 0.045, iron, Material.Matte);
  box(0.51, 0.279, 2.87, 0.901, 0.123, 0.032, wood);
  for (let i = 0; i < 2; i++) {
    const z = 3.12 + i * 0.345,
      y = 0.104 - i * 0.128;
    box(0.51, y, z, 1.343, 0.157, 0.352, timber());
    for (const s of [-1, 1])
      mesh.pillow(local(0.51 + s * 0.597, y + 0.083, z), [0.183, 0.041, 0.19], snow, 0.61);
  }

  // A length of blackened flue with a lap joint and rain cap.
  box(0.83, 2.967, -0.72, 0.839, 0.108, 0.745, iron, Material.Matte, -pitch);
  const pipe = (y: number, h: number, r: number, t: number, c: Vec) =>
    mesh.pole(local(0.83, y, -0.72), local(0.83, y + h, -0.72), r, t, c, 14, Material.Matte, c);
  pipe(2.846, 1.43, 0.107, 0.099, iron);
  pipe(3.022, 0.436, 0.254, 0.118, rust);
  pipe(3.8, 0.084, 0.116, 0.116, rust);
  pipe(4.209, 0.054, 0.123, 0.123, iron);
  for (const s of [-1, 1]) box(0.83 + s * 0.104, 4.319, -0.72, 0.019, 0.164, 0.022, iron);
  pipe(4.394, 0.074, 0.184, 0.029, iron);

  // Stack cordwood between stakes. Leave the top uneven from recent use.
  for (const z of [-1.49, 2.58])
    mesh.pole(
      local(2.998, 0, z),
      local(2.963, 1.48, z),
      0.051,
      0.045,
      wood,
      7,
      Material.Timber,
      cut
    );
  for (let j = 0; j < 25; j++) {
    const z = -1.351 + j * 0.155;
    const rows = Math.floor(7.7 + 1.65 * Math.sin(j * 0.24) + random() * 1.5);
    for (let row = 0; row < rows; row++) {
      const y = row * 0.134 + 0.04;
      const stackedZ = z + (row % 2) * 0.0775;
      mesh.pole(
        local(2.49, y, stackedZ),
        local(2.973 + random() * 0.062, y, stackedZ + random() * 0.008),
        0.078,
        0.078,
        wood,
        10,
        Material.Cordwood,
        end()
      );
      if (row === rows - 1)
        mesh.pillow(
          local(2.82, y + 0.087, stackedZ),
          [0.297, 0.067 + random() * 0.038, 0.139],
          snow,
          0.61
        );
    }
  }

  // A timber snow shovel with a worn metal lip rests beside the entrance.
  box(1.773, 0.36, 3.29, 0.463, 0.454, 0.058, wood, Material.Plank, 0.205);
  box(1.817, 0.154, 3.328, 0.469, 0.074, 0.042, iron, Material.Matte, 0.205);
  mesh.pole(
    local(1.74, 0.462, 3.308),
    local(1.456, 1.82, 2.828),
    0.033,
    0.027,
    cut,
    8,
    Material.Timber
  );
  box(1.456, 1.815, 2.861, 0.237, 0.056, 0.075, cut, Material.Timber, 0.175);
}
