import { cells, starts, Move } from "./board";
// All 22 free polyiamonds, including every orientation, exported from
// hexas-v4 (12e5b8f) src/utils/piece-generator.ts:
// generateAllPieces(6).map(p => p.variants.map(v => v.map(({r,i}) => [r,i])))
import pieces from "./pieces.json";

const index = new Map(cells.map(({ r, i }, id) => [r * 64 + i, id]));
const home = starts.map(([r, i]) => index.get(r * 64 + i)!);
const edges: number[][] = [],
  corners: number[][] = [];
for (const a of cells) {
  const edge: number[] = [],
    corner: number[] = [];
  cells.forEach((b, id) => {
    const shared = a.vertices.filter(([x, y]) =>
      b.vertices.some(([u, v]) => u === x && v === y)
    ).length;
    if (shared === 2) edge.push(id);
    if (shared === 1) corner.push(id);
  });
  edges.push(edge);
  corners.push(corner);
}

// Index every in-bounds placement under each cell it covers. Any triangle
// of a piece can be the contact point, including on the opening move.
type Placement = { piece: number; ids: number[] };
const covering: Placement[][] = cells.map(() => []);
pieces.forEach((variants, piece) => {
  for (const shape of variants) {
    for (const { r, i, up } of cells) {
      if (up !== (shape[0][1] === 0)) continue;
      const ids = shape.map(
        ([dr, di]) => index.get((r + dr) * 64 + i + di - shape[0][1]) ?? -1
      );
      if (ids.includes(-1)) continue;
      const placement = { piece, ids };
      for (const id of ids) covering[id].push(placement);
    }
  }
});

interface Seat {
  used: Set<number>;
  blocked: Set<number>;
  contacts: Set<number>;
}
function* legalMoves(seat: Seat) {
  for (const contact of seat.contacts) {
    if (seat.blocked.has(contact)) continue;
    for (const move of covering[contact]) {
      if (
        !seat.used.has(move.piece) &&
        !move.ids.some((id) => seat.blocked.has(id))
      )
        yield move;
    }
  }
}

export function play(match: number): Move[] {
  const players = Array.from({ length: 4 }, () => ({
    used: new Set<number>(),
    blocked: new Set<number>(),
    contacts: new Set(home),
  }));
  const moves: Move[] = [];
  let passes = 0;
  // Inventory IDs run left to right across each row of the screen.
  const clockwise = [0, 1, 3, 2];
  for (let turn = 0; passes < clockwise.length; turn++) {
    const player = clockwise[(match + turn) % clockwise.length];
    const seat = players[player];
    let best: Placement | undefined,
      high = -Infinity;
    for (const move of legalMoves(seat)) {
      // Prefer big pieces, new avenues of expansion and contested corners.
      let score = move.ids.length * 3 + Math.random() * 5;
      for (const id of move.ids) {
        for (const other of players) {
          if (
            other !== seat &&
            other.contacts.has(id) &&
            !other.blocked.has(id)
          )
            score += 0.7;
        }
        for (const c of corners[id]) {
          if (!seat.blocked.has(c) && !seat.contacts.has(c)) score += 0.09;
        }
      }
      if (score > high) {
        high = score;
        best = move;
      }
    }
    if (!best) {
      passes++;
      continue;
    }
    passes = 0;
    if (!seat.used.size) seat.contacts.clear();
    seat.used.add(best.piece);

    for (const id of best.ids) {
      for (const other of players) other.blocked.add(id);
      for (const edge of edges[id]) seat.blocked.add(edge);
      for (const corner of corners[id]) seat.contacts.add(corner);
    }
    // A turn can close another player's last opening before their next turn.
    const blocked = players.map((p) => !!legalMoves(p).next().done);
    moves.push({ player, ...best, blocked });
  }
  return moves;
}
