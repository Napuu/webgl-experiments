import { generate, search, pathTo } from "./search";

const canvases = Array.from(document.querySelectorAll("canvas"));

const colors = { dfs: "#36e4ff", bfs: "#ff9959", astar: "#68f59f" };

const fadeMs = 850;
const holdMs = 1800;
const highlightMs = 1200;

function smooth(t: number) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

function createMaze(cols: number, rows: number) {
  const graph = generate(cols, rows);
  const x = (i: number) => (i % cols) + 0.5;
  const y = (i: number) => Math.floor(i / cols) + 0.5;
  const walls = new Path2D();
  walls.rect(0, 0, cols, rows);
  graph.forEach((neighbors, i) => {
    const right = x(i) + 0.5;
    const bottom = y(i) + 0.5;
    if (right < cols && !neighbors.includes(i + 1)) {
      walls.moveTo(right, bottom - 1);
      walls.lineTo(right, bottom);
    }
    if (bottom < rows && !neighbors.includes(i + cols)) {
      walls.moveTo(right - 1, bottom);
      walls.lineTo(right, bottom);
    }
  });

  function setup(canvas: HTMLCanvasElement, algorithm: keyof typeof colors) {
    const ctx = canvas.getContext("2d")!;
    const accent = colors[algorithm];
    const goal = graph.length - 1;
    const { parent, frames } = search(graph, 0, goal, algorithm, cols);
    const scale = Math.min(2, devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    ctx.setTransform(
      (canvas.width - 4) / cols,
      0,
      0,
      (canvas.height - 4) / rows,
      2,
      2
    );
    ctx.lineCap = ctx.lineJoin = "round";

    // Give all searches the same cell budget. A wide BFS layer takes
    // longer to draw, with all its branches growing together.
    const tree = new Path2D();
    let layer = 0;
    let visited = 1;
    const steps = frames.reduce((sum, frame) => sum + frame.length, 0) - 1;
    const travelMs = (steps * 18000) / graph.length;
    const rampMs = Math.min(900, travelMs);
    const duration = travelMs + rampMs;
    const solution = pathTo(parent, goal);
    const trace = new Path2D();
    for (const cell of solution.reverse()) trace.lineTo(x(cell), y(cell));

    // Integrate a linear speed ramp at either end of the search.
    function budgetAt(time: number) {
      const t = Math.max(0, Math.min(time, duration));
      const remaining = duration - t;
      const distance =
        t < rampMs
          ? (t * t) / (2 * rampMs)
          : remaining < rampMs
          ? travelMs - (remaining * remaining) / (2 * rampMs)
          : t - rampMs / 2;
      return 1 + steps * (distance / travelMs);
    }

    let settled = false;
    function segment(path: Path2D, cell: number, fraction: number) {
      const from = parent[cell];
      path.moveTo(x(from), y(from));
      path.lineTo(
        x(from) + (x(cell) - x(from)) * fraction,
        y(from) + (y(cell) - y(from)) * fraction
      );
    }
    function draw(time: number) {
      if (settled) return true;
      const budget = budgetAt(time);
      const highlight = smooth((time - duration) / highlightMs);
      while (
        layer + 1 < frames.length &&
        visited + frames[layer + 1].length <= budget
      ) {
        layer++;
        for (const cell of frames[layer]) segment(tree, cell, 1);
        visited += frames[layer].length;
      }
      const finished = layer === frames.length - 1;
      const next = frames[layer + 1] ?? [];
      const fraction = finished ? 0 : (budget - visited) / next.length;
      ctx.fillStyle = "#101621";
      ctx.fillRect(0, 0, cols, rows);
      ctx.strokeStyle = "#61728c";
      ctx.lineWidth = 0.08;
      ctx.stroke(walls);

      const depthFirst = algorithm === "dfs";
      ctx.shadowColor = accent;
      ctx.lineWidth = 0.16;
      ctx.strokeStyle = accent;
      ctx.globalAlpha = depthFirst ? 0.38 : 1 - 0.62 * highlight;
      ctx.stroke(tree);
      ctx.globalAlpha = 1;

      const active = new Path2D();
      if (depthFirst) {
        const cell = finished ? goal : frames[layer][0];
        for (const i of pathTo(parent, cell)) active.lineTo(x(i), y(i));
      }
      for (const cell of next) segment(active, cell, fraction);
      ctx.strokeStyle = ctx.fillStyle = accent;
      ctx.lineWidth = depthFirst ? 0.22 : 0.16;
      ctx.shadowBlur = 4 * scale;
      ctx.stroke(active);
      ctx.beginPath();
      for (const cell of next) {
        const from = parent[cell];
        const cx = x(from) + (x(cell) - x(from)) * fraction;
        const cy = y(from) + (y(cell) - y(from)) * fraction;
        ctx.moveTo(cx + 0.24, cy);
        ctx.arc(cx, cy, 0.24, 0, Math.PI * 2);
      }
      ctx.fill();
      if (finished) {
        // Trace the solution back from the goal as the other branches dim.
        ctx.save();
        const length = solution.length - 1;
        ctx.setLineDash([length, length]);
        ctx.lineDashOffset = length * (1 - highlight);
        ctx.strokeStyle = depthFirst ? "#d9fbff" : accent;
        ctx.globalAlpha = depthFirst
          ? Math.sin(Math.PI * highlight)
          : highlight;
        ctx.lineWidth = 0.22;
        ctx.stroke(trace);
        ctx.restore();
      }
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#101621";
      ctx.lineWidth = 0.13;
      ctx.strokeStyle = "white";
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.translate(cols - 0.5, rows - 0.5);
      const pulse = 1 + 0.45 * Math.sin(Math.PI * highlight);
      ctx.scale(pulse, pulse);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = "#ffe26a";
      ctx.fillRect(-0.25, -0.25, 0.5, 0.5);
      ctx.strokeRect(-0.25, -0.25, 0.5, 0.5);
      ctx.restore();
      settled = highlight === 1;
      return settled;
    }
    return draw;
  }
  const dfs = setup(canvases[0], "dfs");
  const bfs = setup(canvases[1], "bfs");
  const astar = setup(canvases[2], "astar");
  return (elapsed: number) => {
    const time = elapsed - fadeMs * 0.6;
    const dfsDone = dfs(time);
    const bfsDone = bfs(time);
    const astarDone = astar(time);
    return dfsDone && bfsDone && astarDone;
  };
}

let draw: ReturnType<typeof createMaze>;
let start = 0;
let restart = Infinity;
function reset(now: number) {
  const { clientWidth: w, clientHeight: h } = canvases[0];
  const pitch = Math.max(12, Math.min(w, h) / 38);
  draw = createMaze(
    Math.max(2, Math.round(w / pitch)),
    Math.max(2, Math.round(h / pitch))
  );
  start = now;
  restart = Infinity;
}
function animate(now: number) {
  if (!draw || now >= restart) reset(now);
  const elapsed = now - start;
  if (restart === Infinity && draw(elapsed)) restart = now + holdMs + fadeMs;
  const opacity = smooth(Math.min(elapsed, restart - now) / fadeMs);
  for (const canvas of canvases) canvas.style.opacity = String(opacity);
  requestAnimationFrame(animate);
}
new ResizeObserver(() => {
  restart = 0;
}).observe(canvases[0]);
requestAnimationFrame(animate);
