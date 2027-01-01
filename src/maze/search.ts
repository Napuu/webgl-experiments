export type Edge = [number, number];

export function generate(cols: number, rows: number) {
  const count = cols * rows;
  const graph: number[][] = Array.from({ length: count }, () => []);
  const edges: Edge[] = [];
  const roots = graph.map((_, i) => i);
  function root(i: number): number {
    if (roots[i] !== i) roots[i] = root(roots[i]);
    return roots[i];
  }

  for (let i = 0; i < count; i++) {
    if (i % cols < cols - 1) edges.push([i, i + 1]);
    if (i + cols < count) edges.push([i, i + cols]);
  }
  // Randomized Kruskal, keeping a few cycles for alternative routes.
  for (let i = edges.length - 1; i >= 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const [a, b] = edges[j];
    edges[j] = edges[i];
    if (root(a) === root(b) && Math.random() > 0.06) continue;
    roots[root(a)] = root(b);
    graph[a].push(b);
    graph[b].push(a);
  }
  return graph;
}

export function search(
  graph: number[][],
  start: number,
  goal: number,
  algorithm: "dfs" | "bfs" | "astar",
  cols: number
) {
  const parent = new Int32Array(graph.length).fill(-1);
  const frames: number[][] = [];
  if (algorithm === "astar") {
    const distance = new Float64Array(graph.length).fill(Infinity);
    const estimate = graph.map(
      (_, cell) =>
        Math.abs((cell % cols) - (goal % cols)) +
        Math.abs(Math.floor(cell / cols) - Math.floor(goal / cols))
    );
    const open = new Set([start]);
    distance[start] = 0;
    parent[start] = start;
    while (open.size) {
      // Prefer cells nearer the goal when estimated total costs tie.
      let cell = -1;
      let best = Infinity;
      for (const candidate of open) {
        const cost = distance[candidate] + estimate[candidate];
        if (
          cost < best ||
          (cost === best && estimate[candidate] < estimate[cell])
        ) {
          best = cost;
          cell = candidate;
        }
      }
      open.delete(cell);
      frames.push([cell]);
      if (cell === goal) break;
      for (const next of graph[cell]) {
        if (distance[cell] + 1 >= distance[next]) continue;
        distance[next] = distance[cell] + 1;
        parent[next] = cell;
        open.add(next);
      }
    }
  } else if (algorithm === "dfs") {
    const stack: Edge[] = [[start, start]];
    while (stack.length) {
      const [cell, from] = stack.pop()!;
      if (parent[cell] !== -1) continue;
      parent[cell] = from;
      frames.push([cell]);
      if (cell === goal) break;
      for (const next of graph[cell]) {
        if (parent[next] === -1) stack.push([next, cell]);
      }
    }
  } else {
    // Each frame contains every cell at one distance from the start.
    parent[start] = start;
    let frontier = [start];
    while (frontier.length) {
      frames.push(frontier);
      if (frontier.includes(goal)) break;
      const next: number[] = [];
      for (const cell of frontier) {
        for (const neighbor of graph[cell]) {
          if (parent[neighbor] !== -1) continue;
          parent[neighbor] = cell;
          next.push(neighbor);
        }
      }
      frontier = next;
    }
  }
  return { frames, parent };
}

export function pathTo(parent: Int32Array, cell: number) {
  const path = [cell];
  while (parent[cell] !== cell) {
    cell = parent[cell];
    path.push(cell);
  }
  return path.reverse();
}
