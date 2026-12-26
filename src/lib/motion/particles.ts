/**
 * The particle scene: one WebGL2 draw call of up to 36,480 points, placed in
 * the drawing's 820 × 500 coordinate system. Loaded on demand, so the page
 * does not carry it until the drawing is about to move. It is written against
 * WebGL directly because a scene graph library would cost more bytes than the
 * rest of the home page's scripts.
 */
import type { Rgb } from "@/lib/color";
import { fieldPoints } from "./geometry";

// `ink` holds tone, diameter, opacity and distance along the strand.
const VERTEX = `#version 300 es
in vec3 position;
in vec3 target;
in vec4 oldInk;
in vec4 newInk;
uniform float progress, factor, paper, travelled;
uniform vec2 pointer;
uniform vec3 mainTone, otherTone;
out vec4 pigment;
void main() {
  float t = smoothstep(0.0, 1.0, clamp(progress * 1.17 - position.x / 820.0 * 0.16, 0.0, 1.0));
  vec3 p = mix(position, target, t);
  vec4 ink = mix(oldInk, newInk, t);
  float pulse = exp(-pow(abs(progress * 1.5 - 0.24 - ink.w) * 9.0, 2.0));
  float z = clamp(p.z / 110.0, -1.0, 1.0);
  // Near points pass first. Depth varies across a strand as well as between strands.
  float seed = fract(sin(float(gl_VertexID) * 0.17) * 1743.1);
  vec2 at = vec2(p.x / 410.0 - 1.0, 1.0 - p.y / 250.0) + pointer * (z + 0.25) * 0.045;
  float travel = travelled * travelled * (1.0 + seed * 2.8 + z * 0.8);
  at = at * (1.0 + travel) + vec2(0.14, -0.08) * travel;
  gl_Position = vec4(at, 0.0, 1.0);
  gl_PointSize = max(1.0, ink.y * factor * (1.0 + z * 0.13 + pulse * 0.25 + travel * 0.88));
  vec3 base = mix(mainTone, otherTone, ink.x);
  vec3 col = mix(base, vec3(paper), clamp(0.12 + z * 0.2 + pulse * 0.26, 0.0, 0.5));
  float edge = smoothstep(0.0, 0.13 + 0.28 * travelled, 1.0 - abs(at.x))
    * smoothstep(0.0, 0.024 + 0.32 * travelled, 1.0 - abs(at.y));
  pigment = vec4(col, edge * ink.z * (1.0 - 0.72 * smoothstep(0.1, 1.0, travel * 0.46)));
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec4 pigment;
out vec4 colour;
void main() {
  colour = vec4(pigment.rgb, pigment.a * (1.0 - smoothstep(0.30, 0.5, length(gl_PointCoord - 0.5))));
}`;

const ATTRIBUTES = [
  ["position", 3],
  ["target", 3],
  ["oldInk", 4],
  ["newInk", 4],
] as const;

type Name = (typeof ATTRIBUTES)[number][0];

export interface Field {
  /** Returns true when the point count changed and `fill` is needed again */
  resize: (width: number, height: number, phone: boolean) => boolean;
  /** Set the next form; `snap` jumps there, `scatter` starts from loose points */
  fill: (mask: number, snap?: boolean, scatter?: boolean) => void;
  /** Freeze a move half way so the next one starts from what is on screen */
  interrupt: (progress: number) => void;
  tint: (colours: { action: Rgb; second: Rgb; dark: boolean }) => void;
  draw: (progress: number, depth: number, x: number, y: number) => void;
  dispose: () => void;
}

export function createField(
  canvas: HTMLCanvasElement,
  gl: WebGL2RenderingContext,
): Field {
  const program = gl.createProgram();
  const shaders = (
    [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const
  ).map(([type, source]) => {
    const shader = gl.createShader(type) as WebGLShader;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return shader;
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Shader link failed");
  }
  // biome-ignore lint/correctness/useHookAtTopLevel: a WebGL call, not a React hook
  gl.useProgram(program);

  const vertexArray = gl.createVertexArray();
  gl.bindVertexArray(vertexArray);
  const buffers = {} as Record<Name, WebGLBuffer>;
  const data = {} as Record<Name, Float32Array>;
  for (const [name, size] of ATTRIBUTES) {
    buffers[name] = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  }

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    progress: uniform("progress"),
    factor: uniform("factor"),
    paper: uniform("paper"),
    travelled: uniform("travelled"),
    pointer: uniform("pointer"),
    mainTone: uniform("mainTone"),
    otherTone: uniform("otherTone"),
  };

  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(
    gl.SRC_ALPHA,
    gl.ONE_MINUS_SRC_ALPHA,
    gl.ONE,
    gl.ONE_MINUS_SRC_ALPHA,
  );

  let phone: boolean | undefined;
  let count = 0;
  let core = 0;
  let branch = 0;

  function resize(width: number, height: number, compact: boolean) {
    const changed = phone !== compact;
    if (changed) {
      phone = compact;
      count = phone ? 15360 : 36480;
      branch = phone ? 1300 : 3000;
      core = count - 6 * branch;
      for (const [name, size] of ATTRIBUTES) {
        data[name] = new Float32Array(size * count);
      }
    }
    // A phone's stage is small, so near-native resolution costs few pixels and
    // keeps the icons crisp on a 3x screen
    const ratio = Math.min(devicePixelRatio, compact ? 2.5 : 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(u.factor, (canvas.width / 820) * (compact ? 1.42 : 1));
    return changed;
  }

  function upload() {
    for (const [name] of ATTRIBUTES) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
      gl.bufferData(gl.ARRAY_BUFFER, data[name], gl.DYNAMIC_DRAW);
    }
  }

  // Branch slots never move between areas. Idle points return to the stream.
  function fill(mask: number, snap = false, scatter = false) {
    const { position, target, oldInk, newInk } = data;
    const groups: ReturnType<typeof fieldPoints>[] = Array.from(
      { length: 7 },
      () => [],
    );
    for (const point of fieldPoints(mask, Boolean(phone))) {
      groups[point[6]].push(point);
    }
    let seed = 123;
    const noise = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let group = 0; group < 7; group++) {
      const points = groups[group];
      const first = group ? core + (group - 1) * branch : 0;
      const capacity = group ? branch : core;
      for (let j = 0; j < capacity; j++) {
        const i = first + j;
        if (j < points.length) {
          const [x, y, z, tone, size, opacity, , t] = points[j];
          target.set([x, y, z], i * 3);
          newInk.set([tone, size, opacity, t], i * 4);
        } else {
          const x = group
            ? 124 +
              219 * ((group - 1) % 3) +
              (group <= 3 ? 0 : 80) +
              120 * (noise() - 0.5)
            : 820 * noise();
          target.set([x, 250 + 40 * (noise() - 0.5), 0], i * 3);
          newInk.set([group <= 3 ? 0 : 1, 2, 0, noise()], i * 4);
        }
      }
    }
    if (snap) {
      position.set(target);
      oldInk.set(newInk);
      if (scatter) {
        for (let i = 0; i < core; i++) {
          position.set(
            [820 * noise(), 30 + 440 * noise(), 200 * (noise() - 0.5)],
            i * 3,
          );
          oldInk[i * 4 + 2] = i % 5 === 0 ? 0.6 : 0;
        }
      }
    }
    upload();
  }

  // Matches the easing in the vertex shader exactly.
  function interrupt(progress: number) {
    const { position, target, oldInk, newInk } = data;
    for (let i = 0; i < count; i++) {
      const p = Math.min(
        1,
        Math.max(0, progress * 1.17 - (position[i * 3] / 820) * 0.16),
      );
      const f = p * p * (3 - 2 * p);
      for (let k = i * 3; k < i * 3 + 3; k++) {
        position[k] += (target[k] - position[k]) * f;
      }
      for (let k = i * 4; k < i * 4 + 4; k++) {
        oldInk[k] += (newInk[k] - oldInk[k]) * f;
      }
    }
    upload();
  }

  return {
    resize,
    fill,
    interrupt,
    tint({ action, second, dark }) {
      gl.uniform3fv(u.mainTone, action);
      gl.uniform3fv(u.otherTone, second);
      gl.uniform1f(u.paper, dark ? 1 : 0);
    },
    draw(progress, depth, x, y) {
      gl.uniform1f(u.progress, progress);
      gl.uniform1f(u.travelled, depth);
      gl.uniform2f(u.pointer, x, y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose() {
      for (const [name] of ATTRIBUTES) gl.deleteBuffer(buffers[name]);
      for (const shader of shaders) gl.deleteShader(shader);
      gl.deleteVertexArray(vertexArray);
      gl.deleteProgram(program);
    },
  };
}
