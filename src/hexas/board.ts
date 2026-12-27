// Hexas-v4 grid. Vertex coordinates use half-base and triangle-height units.
export const height = Math.sqrt(3) / 2;
export const starts = [
  [3, 17],
  [6, 25],
  [11, 25],
  [14, 17],
  [11, 9],
  [6, 9],
];
export function verticesFor(r: number, i: number) {
  const x = i - 17,
    y = 9 - r;
  return (r + i) % 2 === 0
    ? [
        [x, y],
        [x - 1, y - 1],
        [x + 1, y - 1],
      ]
    : [
        [x, y - 1],
        [x + 1, y],
        [x - 1, y],
      ];
}
export const cells = Array.from({ length: 18 }, (_, r) => {
  const offset = Math.max(8 - r, r - 9);
  return Array.from({ length: 35 - 2 * offset }, (_, k) => {
    const i = k + offset;
    return { r, i, up: (r + i) % 2 === 0, vertices: verticesFor(r, i) };
  });
}).flat();
export type Move = {
  player: number;
  piece: number;
  ids: number[];
  blocked: boolean[];
};
