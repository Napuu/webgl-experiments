// Layout written by scripts/routes.py. Each pair of coordinates is in metres.
export function network(data: ArrayBuffer) {
  const count = new Uint32Array(data, 0, 1)[0];
  const xy = new Uint16Array(data, 4, count * 2);
  const links = new Uint32Array(data, 4 + count * 4);
  const x = (i: number) => xy[2 * i];
  const y = (i: number) => xy[2 * i + 1];
  const distance = (a: number, b: number) =>
    Math.hypot(x(a) - x(b), y(a) - y(b));
  const head = new Int32Array(count).fill(-1);
  const to = new Uint32Array(links.length);
  const next = new Int32Array(links.length);
  let edge = 0;
  function connect(a: number, b: number) {
    to[edge] = b;
    next[edge] = head[a];
    head[a] = edge++;
  }
  for (let i = 0; i < links.length; i += 2) {
    const a = links[i] & 0x3fffffff,
      b = links[i + 1] & 0x7fffffff;
    connect(a, b);
    if (!(links[i + 1] >>> 31)) connect(b, a);
  }

  function search(start: number, goal: number) {
    const parent = new Int32Array(count).fill(-1);
    const cost = new Float64Array(count).fill(Infinity);
    const closed = new Uint8Array(count);
    const order: number[] = [];
    const queue = new MinQueue();
    cost[start] = 0;
    queue.push(start, 0);
    while (queue.size) {
      const a = queue.pop();
      if (closed[a]) continue;
      closed[a] = 1;
      order.push(a);
      if (a === goal) break;
      for (let i = head[a]; i !== -1; i = next[i]) {
        const b = to[i];
        const candidate = cost[a] + distance(a, b);
        if (candidate >= cost[b]) continue;
        cost[b] = candidate;
        parent[b] = a;
        queue.push(b, candidate + distance(b, goal));
      }
    }
    const route: number[] = [];
    for (let i = goal; i !== -1; i = parent[i]) route.push(i);
    return { parent, order, route: route.reverse(), cost };
  }
  return { count, links, x, y, distance, search };
}

class MinQueue {
  private heap: { id: number; priority: number }[] = [];
  get size() {
    return this.heap.length;
  }
  push(id: number, priority: number) {
    const heap = this.heap;
    let i = heap.length;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p].priority <= priority) break;
      heap[i] = heap[p];
      i = p;
    }
    heap[i] = { id, priority };
  }
  pop() {
    const heap = this.heap;
    const id = heap[0].id;
    const last = heap.pop()!;
    if (heap.length) {
      let i = 0;
      while (i * 2 + 1 < heap.length) {
        let child = i * 2 + 1;
        if (
          child + 1 < heap.length &&
          heap[child + 1].priority < heap[child].priority
        )
          child++;
        if (heap[child].priority >= last.priority) break;
        heap[i] = heap[child];
        i = child;
      }
      heap[i] = last;
    }
    return id;
  }
}
