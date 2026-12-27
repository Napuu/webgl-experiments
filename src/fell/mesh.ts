// Coordinates are in metres, with Y up and the camera facing negative Z.
export type Vec = [number, number, number];
export const up: Vec = [0, 1, 0];
export const add = (a: Vec, b: Vec, s = 1): Vec => [
  a[0] + s * b[0],
  a[1] + s * b[1],
  a[2] + s * b[2],
];
export const scale = (a: Vec, s: number): Vec => [s * a[0], s * a[1], s * a[2]];
export const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const unit = (a: Vec) => scale(a, 1 / (Math.hypot(...a) || 1));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number) => Math.max(0, Math.min(x, 1));
export const tau = Math.PI * 2;

let seed = 54236;
export function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

const values = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
function hash(x: number, z: number) {
  return values[(x & 255) + ((z & 255) << 8)];
}
const smooth = (x: number) => x * x * (3 - 2 * x);
export function noise(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z),
    u = smooth(x - i),
    v = smooth(z - j);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}

export const enum Material {
  Matte,
  Snow,
  Timber,
  Glass,
  Plank,
  Ground,
  Log,
  EndGrain,
  Cordwood,
}

// Build indexed parametric surfaces in one interleaved buffer.
export class Mesh {
  static readonly stride = 12;
  private vertices = new Float32Array(Mesh.stride * 16384);
  private indices = new Uint32Array(98304);
  private size = 0;
  count = 0;
  data() {
    return this.vertices.subarray(0, this.size);
  }
  elements() {
    return this.indices.subarray(0, this.count);
  }

  vertex(p: Vec, n: Vec, c: Vec, m: Material, u = 0, v = 0) {
    if (this.size === this.vertices.length) {
      const next = new Float32Array(this.size * 2);
      next.set(this.vertices);
      this.vertices = next;
    }
    const i = this.size;
    this.vertices.set(p, i);
    this.vertices.set(n, i + 3);
    this.vertices.set(c, i + 6);
    this.vertices[i + 9] = m;
    this.vertices[i + 10] = u;
    this.vertices[i + 11] = v;
    this.size += Mesh.stride;
    return i / Mesh.stride;
  }

  triangle(a: number, b: number, c: number) {
    if (this.count === this.indices.length) {
      const next = new Uint32Array(this.count * 2);
      next.set(this.indices);
      this.indices = next;
    }
    this.indices[this.count++] = a;
    this.indices[this.count++] = b;
    this.indices[this.count++] = c;
  }

  grid(w: number, h: number, sample: (u: number, v: number) => void) {
    let i = this.size / Mesh.stride;
    for (let y = 0; y <= h; y++)
      for (let x = 0; x <= w; x++, i++) {
        sample(x / w, y / h);
        if (x && y) {
          this.triangle(i - w - 2, i - 1, i);
          this.triangle(i - w - 2, i, i - w - 1);
        }
      }
  }

  // Tapered logs, boughs and twigs. Supply an end colour for sawn faces.
  pole(a: Vec, b: Vec, r: number, t: number, c: Vec, sides = 6, m = Material.Matte, end?: Vec) {
    const axis = unit(add(b, a, -1));
    const across = unit(cross(axis, Math.abs(axis[1]) > 0.9 ? [1, 0, 0] : up));
    const vertical = cross(axis, across);
    const ring = (u: number) => add(scale(across, Math.cos(u * tau)), vertical, Math.sin(u * tau));
    const wood = m === Material.Log || m === Material.Cordwood;
    // The top and bottom beds meet at a fixed course height. Variation in
    // the trunk diameter only affects how far the face stands proud.
    const section = (u: number, radius: number) => {
      const offset = scale(ring(u), radius);
      if (m === Material.Log) offset[1] = Math.max(-0.105, Math.min(0.105, offset[1]));
      return offset;
    };
    const length = wood ? Math.hypot(...add(b, a, -1)) : 0;
    const origin = wood ? Math.sin(a[1] * 412.7 + a[0] * 73.16) * 13 : 0;
    this.grid(sides, 1, (u, v) => {
      const n = ring(u);
      const offset = section(u, v ? t : r);
      this.vertex(add(v ? b : a, offset), n, c, m, origin + v * length, offset[1]);
    });
    if (end)
      for (const d of [-1, 1]) {
        const normal = scale(axis, d),
          center = d > 0 ? b : a;
        const face = wood ? Material.EndGrain : m;
        const first = this.vertex(center, normal, end, face);
        for (let j = 0; j <= sides; j++) {
          const u = j / sides;
          const i = this.vertex(
            add(center, section(u, d > 0 ? t : r)),
            normal,
            end,
            face,
            Math.cos(u * tau),
            Math.sin(u * tau)
          );
          if (j) this.triangle(first, i - 1, i);
        }
      }
  }

  // Flattened snow pillows, optionally drooping along a branch.
  pillow(p: Vec, r: Vec, c: Vec, angle = 0, slope = 0, sides = 10, m = Material.Snow) {
    const cs = Math.cos(angle),
      sn = Math.sin(angle);
    const rotate = (x: number, y: number, z: number): Vec => [x * cs - z * sn, y, z * cs + x * sn];
    this.grid(sides, Math.ceil(sides * 0.55), (u, v) => {
      const lat = (v - 0.5) * Math.PI;
      const x = Math.cos(lat) * Math.cos(tau * u),
        z = Math.cos(lat) * Math.sin(tau * u),
        y = Math.sin(lat);
      const normal = unit(rotate(x / r[0] - (slope * y) / r[1], y / r[1], z / r[2]));
      this.vertex(add(p, rotate(x * r[0], y * r[1] + slope * x * r[0], z * r[2])), normal, c, m);
    });
  }
}
