import * as T from "three";
import { Move, verticesFor } from "./board";
import shapes from "./pieces.json";

const total = shapes.reduce((sum, v) => sum + v[0].length, 0);
export function inventories(playerCount: number) {
  const seats = Array.from({ length: playerCount }, () => ({
    remaining: total,
    blocked: false,
    winner: false,
    wins: 0,
    dim: 0,
    clock: 0,
  }));
  function reset() {
    for (const seat of seats) {
      seat.remaining = total;
      seat.blocked = seat.winner = false;
      seat.dim = 0;
    }
  }
  function place(move: Move, finished: boolean) {
    seats[move.player].remaining -= move.ids.length;
    const low = Math.min(...seats.map((s) => s.remaining));
    seats.forEach((seat, i) => {
      seat.winner = finished && seat.remaining === low;
      if (seat.winner) seat.wins++;
      seat.blocked = move.blocked[i];
    });
  }
  function update(dt: number) {
    for (const seat of seats) {
      seat.dim = T.MathUtils.damp(
        seat.dim,
        seat.blocked && !seat.winner ? 1 : 0,
        3,
        dt
      );
      seat.clock += dt * (1 - 0.88 * seat.dim);
    }
  }
  return { reset, place, update, seats };
}

// Reserve 7% on each side and 4% above and below. A sphere around the local origin
// covers the bevels at any rotation, including while a piece flies in.
export function keepInFrame(
  camera: T.PerspectiveCamera,
  position: T.Vector3,
  radius: number
) {
  const m = camera.projectionMatrix.elements;
  position.applyMatrix4(camera.matrixWorldInverse);
  const depth = -position.z;
  // Signed distance to each inset frustum plane must exceed the radius.
  function limit(focal: number, offset: number) {
    const slope = offset / focal;
    return slope * depth - radius * Math.hypot(1, slope);
  }
  position.x = T.MathUtils.clamp(
    position.x,
    -limit(m[0], 0.86),
    limit(m[0], 0.86)
  );
  position.y = T.MathUtils.clamp(
    position.y,
    -limit(m[5], 0.92 - m[9]),
    limit(m[5], 0.92 + m[9])
  );
  position.applyMatrix4(camera.matrixWorld);
}

// Unplayed pieces still belong to the inventory even if a game ends early.
export const spareShapes = shapes.map(([shape]) =>
  shape.map(([r, i]) => verticesFor(r, i))
);

const direction = new T.Vector3();
// Distribute pieces on a sunflower spiral, then bend it around the board.
// Project each point onto its own moving plane above the tabletop.
export function drift(
  camera: T.PerspectiveCamera,
  player: number,
  index: number,
  t: number,
  position: T.Vector3
) {
  const phase = index * 2.39996 + player * 1.72;
  const radius = Math.sqrt((index + 0.5) / shapes.length);
  const a = phase + 0.29 * Math.sin(0.46 * t + player);
  const u = radius * Math.cos(a) + 0.065 * Math.sin(t * 0.83 + phase * 3);
  const v = radius * Math.sin(a) + 0.065 * Math.cos(t * 0.74 + phase * 2);
  const landscape = camera.aspect >= 1.2;
  const x =
    (player % 2 ? -1 : 1) *
    (landscape ? -0.691 - 0.117 * u + 0.081 * v : -0.46 - 0.31 * u);
  const y =
    (player < 2 ? 1 : -1) *
    (landscape ? 0.525 + 0.328 * v : 0.76 + 0.099 * v - 0.064 * u);
  const h = 1.4 + 0.83 * Math.sin(t * 0.94 + phase);
  const focal = camera.projectionMatrix.elements[5];
  direction
    .set(
      (x * camera.aspect) / focal,
      (y + camera.projectionMatrix.elements[9]) / focal,
      -1
    )
    .applyQuaternion(camera.quaternion);
  // At low tilt the upper rays can reach or cross the horizon. Keep
  // those pieces just behind the board instead of projecting to infinity.
  const depthLimit = camera.position.length() * 1.15;
  const distance = Math.min(
    depthLimit,
    (camera.position.z - h) / Math.max(-direction.z, 0.001)
  );
  position.copy(camera.position).addScaledVector(direction, distance);
  const scale = landscape
    ? Math.min(0.032, 0.02 * camera.aspect)
    : Math.min(0.027, 0.047 * camera.aspect);
  return (distance * scale) / focal;
}
