// A slab of thick glass, drawn with WebGL. Each frame the patch of the scene under
// it is painted to a small 2D canvas, then a shader bends that picture: clear in
// the middle, stretched along the rounded rim, with colours splitting slightly.

type Ctx = CanvasRenderingContext2D;
/** Paints the scene, in its own pixels, onto a context that is already in position. */
export type Paint = (ctx: Ctx) => void;

const VERT = `attribute vec2 a; varying vec2 v; void main(){ v = a * vec2(.5, -.5); gl_Position = vec4(a, 0., 1.); }`;
const FRAG = `precision highp float;
varying vec2 v; uniform sampler2D scene; uniform float px; uniform vec3 shade;
const float RADIUS = .27, BEZEL = .2, BEND = .108;
void main(){
  vec2 q = abs(v) - .5 + RADIUS, c = max(q, 0.);
  float corner = length(c);
  float depth = RADIUS - corner - min(max(q.x, q.y), 0.); // distance in from the rim
  vec2 n = (q.x > 0. && q.y > 0.) ? q / corner : (q.x > q.y ? vec2(1., 0.) : vec2(0., 1.));
  n *= vec2(v.x < 0. ? -1. : 1., v.y < 0. ? -1. : 1.);
  float e = clamp(1. - depth / BEZEL, 0., 1.);

  vec3 col = vec3(0.), sum = vec3(0.);
  for (int i = 0; i < 9; i++) {
    float w = float(i) / 8.;
    vec3 part = vec3(max(0., 1. - 2. * w), 1. - abs(2. * w - 1.), max(0., 2. * w - 1.));
    col += part * texture2D(scene, v - n * e * e * BEND * (.93 + .16 * w) + .5).rgb;
    sum += part;
  }
  col /= sum;

  col = mix(col, shade, .3 * e * e * e);
  vec2 light = normalize(vec2(-.8, -.6));
  float facing = dot(n, light), band = (depth - .062) / .024;
  col = mix(col, vec3(1.), .92 * pow(max(facing, 0.), 14.) * exp(-band * band));
  col = mix(col, vec3(1.), .35 * pow(max(-facing, 0.), 10.) * exp(-band * band));
  col = mix(col, vec3(.93, .97, 1.), .85 * smoothstep(.009, .002, depth));
  float a = smoothstep(0., px * 1.5, depth);
  gl_FragColor = vec4(col * a, a);
}`;

export function createGlass(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  const source = document.createElement("canvas");
  const ctx = source.getContext("2d");
  if (!gl || !ctx) return null;

  const program = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(program, "a"));
  gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
    gl.texParameteri(gl.TEXTURE_2D, k, value);
  const px = gl.getUniformLocation(program, "px"), shade = gl.getUniformLocation(program, "shade");

  let sized = 0;

  /** Shows the scene around (x, y), magnified. `size` is the slab's width in CSS pixels. */
  return (x: number, y: number, size: number, zoom: number, tint: string, dark: boolean, paint: Paint) => {
    const n = Math.min(1100, Math.round(size * Math.min(2, window.devicePixelRatio)));
    if (!n) return;
    gl.useProgram(program); // the canvas may have been set up more than once
    if (sized !== n) {
      sized = n;
      canvas.width = canvas.height = source.width = source.height = n;
      gl.viewport(0, 0, n, n);
      gl.uniform1f(px, 1 / n);
    }
    const k = (n * zoom) / size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, n, n);
    ctx.setTransform(k, 0, 0, k, n / 2 - x * k, n / 2 - y * k);
    paint(ctx);
    gl.uniform3fv(shade, dark ? [0.55, 0.4, 0.43] : [0.5, 0.02, 0.08]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

/** Draws text with (x, y) as the middle of its line box, the way CSS places it. */
export function lineText(ctx: Ctx, text: string, x: number, y: number) {
  const m = ctx.measureText(text);
  ctx.fillText(text, x, y + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
}
