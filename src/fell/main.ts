import { createProgram, makeBuffer } from "../webglBoilerplate";
import { Mesh } from "./mesh";
import { hut, chimney, pane } from "./hut";
import { landscape } from "./landscape";
import skyVertex from "./sky.vert";
import skyFragment from "./sky.frag";
import worldVertex from "./world.vert";
import worldFragment from "./world.frag";
import shadowVertex from "./shadow.vert";
import weatherVertex from "./weather.vert";
import weatherFragment from "./weather.frag";

function start(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
  const sky = createProgram(gl, skyVertex, skyFragment)!;
  const world = createProgram(gl, worldVertex, worldFragment)!;
  const weather = createProgram(gl, weatherVertex, weatherFragment)!;
  const shadow = createProgram(
    gl,
    shadowVertex,
    `#version 300 es
    precision highp float;
    void main(){}`
  )!;

  const mesh = new Mesh();
  hut(mesh);
  landscape(mesh);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  makeBuffer(gl, mesh.data(), gl.STATIC_DRAW);
  const stride = Mesh.stride * Float32Array.BYTES_PER_ELEMENT;
  for (let i = 0; i < 4; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, i === 3 ? 1 : 3, gl.FLOAT, false, stride, i * 12);
  }
  gl.enableVertexAttribArray(4);
  gl.vertexAttribPointer(4, 2, gl.FLOAT, false, stride, 40);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.elements(), gl.STATIC_DRAW);
  const count = mesh.count;
  function drawWorld() {
    gl.bindVertexArray(vao);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
    gl.bindVertexArray(null);
  }

  // With fixed sun and terrain we only need to render the shadow map once.
  const size = 2048;
  const depth = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, depth);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, size, size);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  gl.viewport(0, 0, size, size);
  gl.enable(gl.DEPTH_TEST);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.useProgram(shadow);
  drawWorld();
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(target);

  function uniforms(program: WebGLProgram) {
    const loc = (name: string) => gl.getUniformLocation(program, name);
    gl.useProgram(program);
    gl.uniform3fv(loc("chimney"), chimney);
    gl.uniform3fv(loc("pane"), pane);
    return {
      program,
      time: loc("time"),
      lens: loc("lens"),
      eye: loc("eye"),
      shift: loc("shift"),
      height: loc("height"),
    };
  }
  const passes = [world, sky, weather].map(uniforms);
  gl.depthFunc(gl.LEQUAL);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let pointerX = 0,
    pointerY = 0,
    x = 0,
    y = 0,
    last = 0,
    t = 0;
  canvas.onpointermove = (e) => {
    pointerX = e.clientX / innerWidth - 0.5;
    pointerY = 0.5 - e.clientY / innerHeight;
  };
  canvas.onpointerleave = () => {
    pointerX = pointerY = 0;
  };

  let pending = 0;
  function scheduleFrame() {
    if (!pending) pending = requestAnimationFrame(frame);
  }

  function frame(now: number) {
    pending = 0;
    if (gl.isContextLost()) return;
    const dt = Math.min(0.1, (now - last) * 0.001);
    last = now;
    const ratio = Math.min(devicePixelRatio, Math.sqrt(3200000 / (innerWidth * innerHeight)));
    const w = Math.round(innerWidth * ratio),
      h = Math.round(innerHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    if (!reduced.matches) {
      t += dt;
      x += (pointerX - x) * (1 - Math.exp(-dt * 2));
      y += (pointerY - y) * (1 - Math.exp(-dt * 2));
    }
    const aspect = w / h;
    const narrow = Math.min(1, Math.max(0, (1.48 - aspect) / 0.84));
    const halfY = Math.max(0.291, 0.342 / aspect);
    const pan = x * 0.86 + Math.sin(t * 0.138) * 0.23;
    const lift = y * 0.31 + 0.055 * Math.sin(t * 0.195);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const pass of passes) {
      gl.useProgram(pass.program);
      gl.uniform1f(pass.time, t);
      gl.uniform1f(pass.height, h);
      gl.uniform2f(pass.lens, halfY * aspect, halfY);
      gl.uniform3f(pass.eye, pan, 2.4 + lift, 23 + 0.24 * Math.cos(t * 0.124));
      gl.uniform2f(pass.shift, (narrow * 1.58 - pan) / 23, -0.052 - lift / 23);
      if (pass.program === sky) {
        // Keep the expensive sky shader behind all opaque surfaces.
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (pass.program === world) {
        drawWorld();
      } else {
        gl.depthMask(false);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.drawArrays(gl.POINTS, 0, 1);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.drawArrays(gl.POINTS, 1, 3780);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
    }
    if (!reduced.matches) scheduleFrame();
  }
  // With reduced motion a single render is enough until the view changes.
  reduced.onchange = scheduleFrame;
  window.onresize = scheduleFrame;
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      cancelAnimationFrame(pending);
      reduced.onchange = null;
      window.onresize = null;
      canvas.addEventListener("webglcontextrestored", () => start(canvas, gl), { once: true });
    },
    { once: true }
  );
  scheduleFrame();
}

const canvas = document.querySelector("canvas")!;
const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
if (gl) start(canvas, gl);
else canvas.replaceWith("This scene needs a browser with WebGL 2 enabled.");
