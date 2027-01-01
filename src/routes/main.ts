import { network } from "./network";

const canvas = document.querySelector("canvas")!;
const ctx = canvas.getContext("2d")!;
// Extent of the road extract in metres (see scripts/routes.py).
const mapWidth = 36200,
  mapHeight = 26700;
const smooth = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};

function start(roads: ReturnType<typeof network>) {
  const { x, y, count, links } = roads;
  const streets = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
  for (let i = 0; i < links.length; i += 2) {
    const path = streets[links[i] >>> 30];
    const a = links[i] & 0x3fffffff,
      b = links[i + 1] & 0x7fffffff;
    path.moveTo(x(a), y(a));
    path.lineTo(x(b), y(b));
  }

  function cycle() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.scale(dpr, dpr);
    ctx.lineCap = ctx.lineJoin = "round";

    // Zoom in slightly so the viewport can follow the trip without ever
    // showing past the edge of the road extract.
    const cover = Math.max(w / mapWidth, h / mapHeight);
    const minScale = cover * 1.1;
    const marginX = (mapWidth - (w / minScale) * 0.84) / 2;
    const marginY = (mapHeight - (h / minScale) * 0.8) / 2;
    // Pick endpoints only from the interior that fits in such a viewport.
    const random = () => {
      for (;;) {
        const i = Math.floor(Math.random() * count);
        if (
          x(i) > marginX &&
          x(i) < mapWidth - marginX &&
          y(i) > marginY &&
          y(i) < mapHeight - marginY
        )
          return i;
      }
    };
    // Favor trips across town, with room for both endpoints on narrow screens.
    const from = random();
    let goal = random();
    for (let tries = 0; tries < 100; tries++) {
      const distance = roads.distance(from, goal);
      if (
        distance > 8000 &&
        distance < 24000 &&
        (w >= h || Math.abs(x(from) - x(goal)) < 10000)
      )
        break;
      goal = random();
    }
    const { parent, order, route, cost } = roads.search(from, goal);
    let left = x(from),
      right = left,
      top = y(from),
      bottom = top;
    for (const i of route) {
      left = Math.min(left, x(i));
      right = Math.max(right, x(i));
      top = Math.min(top, y(i));
      bottom = Math.max(bottom, y(i));
    }
    const scale = Math.max(
      cover,
      Math.min(
        minScale,
        (w * 0.84) / (right - left),
        (h * 0.8) / (bottom - top)
      )
    );
    // Center the regional map unless doing so would cut off the trip, while
    // keeping the whole viewport within the extract.
    function offset(view: number, extent: number, min: number, max: number) {
      const center = (view - extent * scale) / 2;
      const desired = Math.max(
        view * 0.08 - min * scale,
        Math.min(center, view * 0.92 - max * scale)
      );
      return Math.min(0, Math.max(view - extent * scale, desired));
    }
    const dx = offset(w, mapWidth, left, right),
      dy = offset(h, mapHeight, top, bottom);
    const X = (i: number) => dx + x(i) * scale;
    const Y = (i: number) => dy + y(i) * scale;

    const base = document.createElement("canvas");
    base.width = canvas.width;
    base.height = canvas.height;
    const map = base.getContext("2d")!;
    map.scale(dpr, dpr);
    map.fillStyle = "#142035";
    map.fillRect(0, 0, w, h);
    map.save();
    map.translate(dx, dy);
    map.scale(scale, scale);
    map.lineCap = "round";
    for (const [i, color, width] of [
      [1, "#323c56", 0.75],
      [2, "#4c526e", 1],
      [3, "#71657e", 1.3],
    ] as const) {
      map.lineWidth = width / scale;
      map.strokeStyle = color;
      map.stroke(streets[i]);
    }
    map.restore();
    // Accumulate the explored branches once, without re-stroking the map.
    const explored = document.createElement("canvas");
    explored.width = canvas.width;
    explored.height = canvas.height;
    const ink = explored.getContext("2d")!;
    ink.scale(dpr, dpr);
    ink.lineWidth = 1.35;
    // Map progress across the trip to the warm hues of particles1.
    const gradient = ink.createLinearGradient(
      X(from),
      Y(from),
      X(goal),
      Y(goal)
    );
    gradient.addColorStop(0, "#ff27c4");
    gradient.addColorStop(0.35, "#ff285d");
    gradient.addColorStop(0.68, "#ff8146");
    gradient.addColorStop(1, "#ffe264");
    ink.strokeStyle = gradient;
    ink.lineCap = "round";
    let visited = 1;
    function branches(c: CanvasRenderingContext2D, first: number, end: number) {
      c.beginPath();
      for (let j = first; j < end; j++) {
        const i = order[j];
        c.moveTo(X(parent[i]), Y(parent[i]));
        c.lineTo(X(i), Y(i));
      }
      c.stroke();
    }
    const pin = new Path2D(
      "M0 0 C-2 -3 -10 -11 -10 -17 A10 10 0 1 1 10 -17 C10 -11 2 -3 0 0 Z"
    );
    function marker(i: number, color: string) {
      ctx.save();
      ctx.translate(X(i), Y(i));
      const size = Math.min(0.68, Y(i) / 29);
      ctx.scale(size, size);
      ctx.strokeStyle = "#10192c";
      ctx.lineWidth = 3;
      ctx.stroke(pin);
      ctx.fillStyle = color;
      ctx.fill(pin);
      ctx.fillStyle = "#142035";
      ctx.beginPath();
      ctx.arc(0, -17, 4, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
    return (ms: number) => {
      const search = smooth((ms - 650) / 8500);
      const trace = smooth((ms - 9150) / 4300);
      const end = 1 + Math.floor((order.length - 1) * search);
      if (end > visited) branches(ink, visited, end);
      visited = end;
      ctx.drawImage(base, 0, 0, w, h);
      ctx.globalAlpha = 0.78 - 0.57 * smooth(trace * 3);
      ctx.drawImage(explored, 0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.save();
      ctx.globalAlpha = 1 - smooth(trace * 5);
      ctx.shadowBlur = 6 * dpr;
      ctx.shadowColor = "#ff3683";
      ctx.strokeStyle = "#ffe5ce";
      ctx.lineWidth = 1.8;
      branches(ctx, Math.max(1, end - Math.ceil(order.length * 0.017)), end);
      ctx.restore();
      if (trace > 0) {
        const length = cost[goal] * trace;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(X(from), Y(from));
        for (let j = 1; j < route.length; j++) {
          const a = route[j - 1],
            b = route[j];
          if (cost[b] > length) {
            const f = (length - cost[a]) / (cost[b] - cost[a]);
            ctx.lineTo(X(a) + (X(b) - X(a)) * f, Y(a) + (Y(b) - Y(a)) * f);
            break;
          }
          ctx.lineTo(X(b), Y(b));
        }
        ctx.shadowBlur = 10 * dpr;
        ctx.shadowColor = "#ff6276";
        ctx.lineWidth = 4;
        ctx.strokeStyle = gradient;
        ctx.stroke();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = "#fff2c7";
        ctx.stroke();
        ctx.restore();
      }
      marker(from, "#ff9ada");
      marker(goal, "#ffe267");
      canvas.style.opacity = String(smooth(Math.min(ms, 17200 - ms) / 1100));
    };
  }
  let draw: ReturnType<typeof cycle>;
  let since = 0;
  function animate(now: number) {
    if (!draw || now - since >= 17200) {
      draw = cycle();
      since = now;
    }
    draw(now - since);
    requestAnimationFrame(animate);
  }
  new ResizeObserver(() => {
    since = -Infinity;
  }).observe(canvas);
  requestAnimationFrame(animate);
}

const loading = document.querySelector<HTMLElement>("#loading")!;
const fill = loading.querySelector<HTMLElement>(".fill")!;

function setProgress(fraction: number) {
  const percent = Math.min(1, Math.max(0, fraction)) * 100;
  fill.style.width = `${percent}%`;
  loading.setAttribute("aria-valuenow", String(Math.round(percent)));
}

function hideLoading() {
  loading.classList.add("done");
  loading.setAttribute("aria-hidden", "true");
  setTimeout(() => loading.remove(), 800);
}

async function loadRoads(): Promise<ArrayBuffer> {
  const response = await fetch("./roads.bin");
  if (!response.ok) throw new Error("Road data unavailable");
  // A compressed response's Content-Length is the compressed size, which
  // doesn't match the decompressed bytes read from the stream.
  const total = response.headers.get("content-encoding")
    ? 0
    : Number(response.headers.get("content-length")) || 0;
  if (!response.body) return response.arrayBuffer();
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    if (total) setProgress(received / total);
  }
  const buffer = new ArrayBuffer(received);
  const data = new Uint8Array(buffer);
  let offset = 0;
  for (const chunk of chunks) {
    data.set(chunk, offset);
    offset += chunk.length;
  }
  return buffer;
}

loadRoads()
  .then(async (data) => {
    setProgress(1);
    // Let the finished progress paint before parsing and building the paths.
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    start(network(data));
    hideLoading();
  })
  .catch(() => {
    hideLoading();
    document.body.append("Unable to load the Helsinki road network.");
  });
