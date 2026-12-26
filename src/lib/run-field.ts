import {
  Camera,
  DataTexture,
  DoubleSide,
  Float32BufferAttribute,
  FloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  type IUniform,
  Mesh,
  RGBAFormat,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { BLEED, HEIGHT, LENGTH, makeRuns, ROUTES, sampleRuns } from "./runs";

/**
 * The live hero drawing. The curves come from runs.ts, sampled once into a
 * texture, so a frame is one time uniform and two draw calls.
 *
 * Loaded on demand by system-canvas.tsx. Nothing else may import this file, so
 * three.js stays out of the main bundle.
 */
const SAMPLES = 400;

const SHARED = /* glsl */ `
uniform sampler2D uPoints;
uniform vec2 uSize;
uniform vec2 uUnit;
uniform float uTime, uDpr;
uniform vec3 uRoutes[${ROUTES}];
attribute vec4 aRun; // row, length, route, phase
varying vec3 vColor;

vec2 pointAt(float t) {
  float s = clamp(t, 0., 1.) * ${SAMPLES - 1}.;
  int i = int(min(floor(s), ${SAMPLES - 2}.));
  int row = int(aRun.x + .5);
  vec2 p = mix(texelFetch(uPoints, ivec2(i, row), 0).xy, texelFetch(uPoints, ivec2(i + 1, row), 0).xy, s - float(i));
  return vec2(p.x * uUnit.x, p.y * uUnit.y + uSize.y * .5);
}
vec4 toClip(vec2 p) { return vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.); }
/** How far along its run, in drawing units, the request is. */
float headAt() {
  float lap = aRun.y + 260.;
  return mod(uTime * (120. + 70. * fract(aRun.w * 13.7)) + aRun.w * lap, lap);
}`;

const LINE_VERTEX = `${SHARED}
varying float vSide, vHalf;
void main() {
  float t = position.x, d = 1. / ${SAMPLES - 1}.;
  vec2 along = pointAt(t + d) - pointAt(t - d);
  along = normalize(along + vec2(1e-5, 0.));
  float behind = headAt() - t * aRun.y;
  float glow = behind > 0. ? exp(-behind / 60.) : 0.;
  // The still drawing's stroke is 1.15 wide. See hero.css
  vHalf = .575 + glow * 1.1;
  vSide = position.y * (vHalf + .6 / uDpr);
  vColor = uRoutes[int(aRun.z + .5)];
  gl_Position = toClip(pointAt(t) + vec2(-along.y, along.x) * vSide);
}`;

const LINE_FRAGMENT = /* glsl */ `
uniform float uDpr;
varying vec3 vColor;
varying float vSide, vHalf;
void main() {
  float soft = .5 / uDpr;
  float edge = 1. - smoothstep(vHalf - soft, vHalf + soft, abs(vSide));
  gl_FragColor = vec4(vColor, edge);
}`;

const HEAD_VERTEX = `${SHARED}
varying vec2 vAt;
varying float vShown;
void main() {
  float h = headAt();
  vAt = position.xy;
  vShown = smoothstep(0., 40., h) * (1. - step(aRun.y + 2., h));
  vColor = uRoutes[int(aRun.z + .5)];
  gl_Position = toClip(pointAt(h / aRun.y) + position.xy * 3.6);
}`;

const HEAD_FRAGMENT = /* glsl */ `
varying vec3 vColor;
varying vec2 vAt;
varying float vShown;
void main() {
  gl_FragColor = vec4(vColor, (1. - smoothstep(.6, 1., length(vAt))) * vShown);
}`;

function instances(
  corners: number[],
  index: number[],
  runs: InstancedBufferAttribute,
) {
  const geometry = new InstancedBufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(corners, 3));
  geometry.setIndex(index);
  geometry.setAttribute("aRun", runs);
  geometry.instanceCount = runs.count;
  return geometry;
}

export function createRunField(
  canvas: HTMLCanvasElement,
  {
    count,
    seed,
    keepBuffer,
  }: { count: number; seed: number; keepBuffer: boolean },
) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: keepBuffer,
  });
  renderer.setClearColor(0, 0);

  const runs = makeRuns(count, seed);
  const { points, lengths } = sampleRuns(runs, SAMPLES);
  const texture = new DataTexture(
    points,
    SAMPLES,
    count,
    RGBAFormat,
    FloatType,
  );
  texture.needsUpdate = true;

  const uniforms = {
    uPoints: { value: texture },
    uSize: { value: new Vector2(1, 1) },
    uUnit: { value: new Vector2(1, 1) },
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uRoutes: { value: Array.from({ length: ROUTES }, () => new Vector3()) },
  } satisfies Record<string, IUniform>;

  // Golden-ratio phases, in drawing order, keep the requests spread out
  const attribute = new InstancedBufferAttribute(
    new Float32Array(
      runs.flatMap((run, i) => [i, lengths[i], run.route, (i * 0.618034) % 1]),
    ),
    4,
  );
  const strip: number[] = [];
  const index: number[] = [];
  for (let i = 0; i < SAMPLES; i++) {
    strip.push(i / (SAMPLES - 1), -1, 0, i / (SAMPLES - 1), 1, 0);
    if (i < SAMPLES - 1) {
      const k = i * 2;
      index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const material = (vertexShader: string, fragmentShader: string) =>
    new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: DoubleSide,
    });
  const meshes = [
    new Mesh(
      instances(strip, index, attribute),
      material(LINE_VERTEX, LINE_FRAGMENT),
    ),
    new Mesh(
      instances(
        [-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0],
        [0, 1, 2, 1, 3, 2],
        attribute,
      ),
      material(HEAD_VERTEX, HEAD_FRAGMENT),
    ),
  ];
  const scene = new Scene();
  const camera = new Camera();
  meshes.forEach((mesh, order) => {
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    scene.add(mesh);
  });

  return {
    /** `long` is the length on screen of the whole drawing, bleed included. */
    resize(width: number, height: number, long: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      uniforms.uDpr.value = dpr;
      uniforms.uSize.value.set(width, height);
      uniforms.uUnit.value.set(long / (LENGTH + BLEED), height / HEIGHT);
    },
    /** sRGB, 0 to 1. Written to the canvas as they are. */
    setColors(colors: [number, number, number][]) {
      colors.forEach((color, i) => {
        uniforms.uRoutes.value[i].set(...color);
      });
    },
    draw(time: number) {
      uniforms.uTime.value = time;
      renderer.render(scene, camera);
    },
    dispose() {
      for (const mesh of meshes) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      texture.dispose();
      renderer.dispose();
      // Otherwise the browser keeps the context until it runs out of them
      renderer.forceContextLoss();
    },
  };
}
