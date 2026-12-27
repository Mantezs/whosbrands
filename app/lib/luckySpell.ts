import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, PerspectiveCamera,
  PlaneGeometry, Points, Scene, ShaderMaterial, Sprite, SpriteMaterial, SRGBColorSpace, Texture, TorusGeometry, Vector3, WebGLRenderer,
} from "three";
import { WHEEL_IDS } from "./luckyName";
import { RUNES, toLetters, type Cast } from "./luckyMagic";

// The big moment on the name checker: a 3D spell over the whole page. The letters burst out
// of the button, tumble past, circle a wheel of the eight birth days, fly to the day each
// belongs to, and it all collapses into the total. Loaded only when the checker is used.
// Every position is worked out from the time alone, so a slow phone drops frames, not steps.

const DAY_NAMES: Record<string, string> = { sun: "อาทิตย์", mon: "จันทร์", tue: "อังคาร", wed: "พุธ", sat: "เสาร์", thu: "พฤหัส", rahu: "พุธคืน", fri: "ศุกร์" };
const TAU = Math.PI * 2;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const out = (x: number) => 1 - (1 - x) ** 3;
const smooth = (x: number) => x * x * (3 - 2 * x);
const back = (x: number) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

const paint = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d")!);
  const t = new CanvasTexture(el);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

/** Text as a texture cut to its own shape, with how wide it is for its height. */
function textTexture(text: string, font: string, from: string, to: string) {
  const size = text.length > 12 ? 120 : 200, h = size * 1.7;
  const probe = document.createElement("canvas").getContext("2d")!;
  probe.font = `700 ${size}px ${font}`;
  const w = Math.min(2048, Math.ceil(probe.measureText(text).width + size * 0.3));
  const map = paint(w, h, (c) => {
    c.font = `700 ${size}px ${font}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    const g = c.createLinearGradient(0, h * 0.2, 0, h * 0.8);
    g.addColorStop(0, from);
    g.addColorStop(1, to);
    c.fillStyle = g;
    c.fillText(text, w / 2, h * 0.54, w * 0.98);
  });
  return { map, wide: w / h };
}

/** A stack of flat copies that reads as one thick, extruded letter: bright face, dark sides. */
function slab(layers: number, depth: number, wide = 1) {
  const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  for (let i = 0; i < layers; i++) {
    const z = (i / (layers - 1) - 0.5) * depth, face = i === layers - 1 || i === 0, n = i * 4;
    pos.push(-wide / 2, -0.5, z, wide / 2, -0.5, z, wide / 2, 0.5, z, -wide / 2, 0.5, z);
    uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    const k = 0.35 + 0.35 * (i / layers);
    for (let j = 0; j < 4; j++) col.push(...(face ? [1, 1, 1] : [k * 0.9, k * 0.22, k * 0.16]));
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
  g.setIndex(idx);
  return g;
}

const glowTexture = () => paint(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,.45)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});
const starTexture = () => paint(64, 64, (c) => {
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 16);
  g.addColorStop(0, "rgba(255,255,255,.9)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  c.fillStyle = "#fff";
  c.beginPath();
  for (let i = 0; i < 8; i++) c.lineTo(32 + Math.cos((i / 8) * TAU) * (i % 2 ? 6 : 31), 32 + Math.sin((i / 8) * TAU) * (i % 2 ? 6 : 31));
  c.fill();
});
const circleTexture = (font: string) => paint(1024, 1024, (c) => {
  c.translate(512, 512);
  c.strokeStyle = c.fillStyle = "#fff";
  c.textAlign = "center";
  c.textBaseline = "middle";
  for (const [r, w] of [[500, 5], [486, 2], [408, 4], [300, 2], [288, 5], [150, 3]]) { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); }
  c.font = `600 52px ${font}`;
  RUNES.forEach((ch, i) => { c.save(); c.rotate((i / RUNES.length) * TAU); c.fillText(ch, 0, -446); c.restore(); });
  c.lineWidth = 3;
  for (let s = 0; s < 2; s++) { c.beginPath(); for (let i = 0; i <= 8; i++) { const a = ((i * 3) / 8) * TAU + s * (TAU / 16); c.lineTo(Math.cos(a) * 288, Math.sin(a) * 288); } c.stroke(); }
  for (let i = 0; i < 48; i++) { c.save(); c.rotate((i / 48) * TAU); c.fillRect(-1.5, -404, 3, i % 6 ? 14 : 34); c.restore(); }
});
const rayTexture = () => paint(512, 512, (c) => {
  c.translate(256, 256);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU, w = i % 2 ? 0.045 : 0.085, g = c.createRadialGradient(0, 0, 20, 0, 0, 256);
    g.addColorStop(0, "rgba(255,255,255,.75)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 256, a - w, a + w); c.fill();
  }
});
const orbTexture = (label: string, font: string, fill: string, ink: string, rim: string) => paint(256, 256, (c) => {
  const g = c.createRadialGradient(96, 84, 10, 128, 128, 124);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.35, fill);
  g.addColorStop(1, rim);
  c.fillStyle = g;
  c.beginPath(); c.arc(128, 128, 118, 0, TAU); c.fill();
  c.lineWidth = 7;
  c.strokeStyle = "#ffe9a8";
  c.stroke();
  c.fillStyle = ink;
  c.font = `700 62px ${font}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(label, 128, 134, 212);
});

// Sparks whose whole life is worked out on the graphics card from when and how they start.
type Spark = { at: Vector3; v: Vector3; t0: number; life: number; size: number; color: Color };
function sparkCloud(sparks: Spark[], map: Texture, scale: number) {
  const n = sparks.length, at = new Float32Array(n * 3), v = new Float32Array(n * 3), c = new Float32Array(n * 3), x = new Float32Array(n * 3);
  sparks.forEach((s, i) => { s.at.toArray(at, i * 3); s.v.toArray(v, i * 3); s.color.toArray(c, i * 3); x.set([s.t0, s.life, s.size], i * 3); });
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(at, 3));
  g.setAttribute("v", new BufferAttribute(v, 3));
  g.setAttribute("tint", new BufferAttribute(c, 3));
  g.setAttribute("x", new BufferAttribute(x, 3));
  const m = new ShaderMaterial({
    uniforms: { t: { value: 0 }, map: { value: map }, scale: { value: scale } },
    vertexShader: `attribute vec3 v, tint, x; uniform float t, scale; varying vec4 c;
      void main() {
        float age = t - x.x, k = age / x.y;
        vec3 p = position + v * (1.0 - exp(-2.2 * max(age, 0.0))) / 2.2 - vec3(0.0, 0.55 * age * age, 0.0);
        vec4 m = modelViewMatrix * vec4(p, 1.0);
        float on = step(0.0, k) * step(k, 1.0);
        c = vec4(tint, on * (1.0 - k) * (0.65 + 0.35 * sin(age * 22.0 + position.x * 9.0 + v.x * 5.0)));
        gl_PointSize = on * min(120.0, x.z * scale * (1.0 - k * 0.5) / max(0.6, -m.z));
        gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: `uniform sampler2D map; varying vec4 c; void main() { gl_FragColor = vec4(c.rgb, c.a * texture2D(map, gl_PointCoord).a); }`,
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  });
  const p = new Points(g, m);
  p.frustumCulled = false;
  return p;
}

export type SpellOptions = { cast: Cast; verdict: string; tone: string; from: { x: number; y: number }; font: string; done: () => void };

/** Plays the spell on `canvas`, which covers the window. Returns a way to skip to the end. */
export function playSpell(canvas: HTMLCanvasElement, { cast, verdict, tone, from, font, done }: SpellOptions) {
  const W = window.innerWidth, H = window.innerHeight, small = W < 700;
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: !small, powerPreference: "high-performance" });
  const ratio = Math.min(small ? 1.75 : 1.5, window.devicePixelRatio || 1);
  gl.setPixelRatio(ratio);
  gl.setSize(W, H, false);
  const scene = new Scene(), cam = new PerspectiveCamera(50, W / H, 0.1, 120);
  const Z = 14, tall = 2 * Z * Math.tan((25 * Math.PI) / 180), wide = tall * (W / H);
  const u = Math.min(1, wide / 11.5); // everything shrinks to fit a phone
  const R = 4.5 * u;
  const start = new Vector3((from.x / W - 0.5) * wide, (0.5 - from.y / H) * tall, 0);
  const trash: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => { trash.push(x); return x; };

  // ---- When things happen, in seconds ----
  const letters = toLetters(cast.reading).slice(0, small ? 20 : 28);
  if (!letters.length) [...cast.name].filter((c) => c.trim()).slice(0, 20).forEach((text) => letters.push({ text, group: -1 }));
  const gap = Math.min(0.11, 1.15 / Math.max(1, letters.length));
  const SCATTER = 0.15, GATHER = 1.55, FLY = 2.35, HOP = 0.45;
  const COLLAPSE = FLY + letters.length * gap + HOP + 0.05, BOOM = COLLAPSE + 0.42, LEAVE = BOOM + 1.95, END = LEAVE + 0.45;

  // ---- The wheel ----
  const star = keep(starTexture()), glow = keep(glowTexture()), circle = keep(circleTexture(font));
  const gold = new Color("#ffc93c"), red = new Color("#ff3b48"), pink = new Color("#ff9aa5"), white = new Color("#fff6dc"), green = new Color("#5fe39a");
  const mat = (map: Texture, color: Color) => keep(new MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }));
  const wheel = new Group(), disc = new Group();
  const flat = keep(new PlaneGeometry(1, 1));
  const plates = [[2.62, 0, 0.9], [1.75, 0.5, 0.6], [3.7, -0.7, 0.35]].map(([s, z, o], i) => {
    const m = mat(circle, i === 1 ? red : gold);
    m.opacity = o;
    const p = new Mesh(flat, m);
    p.scale.setScalar(R * s);
    p.position.z = z * u;
    disc.add(p);
    return p;
  });
  const hoop = keep(new TorusGeometry(R * 1.42, 0.028 * u + 0.008, 8, 120));
  const hoops = [0, 1, 2].map((i) => { const h = new Mesh(hoop, keep(new MeshBasicMaterial({ color: i === 1 ? red : gold, transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false }))); wheel.add(h); return h; });
  const spriteMat = (map: Texture, o = 1, add = false, color = white) => keep(new SpriteMaterial({ map, color, transparent: true, opacity: o, depthWrite: false, ...(add ? { blending: AdditiveBlending } : {}) }));
  const orbs = WHEEL_IDS.map((id, i) => {
    const bad = cast.avoid.includes(i), a = Math.PI / 2 - (i / 8) * TAU, g = new Group();
    g.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    const halo = new Sprite(spriteMat(glow, 0.2, true, bad ? red : gold));
    const dark = new Sprite(spriteMat(keep(orbTexture(DAY_NAMES[id], font, "#6d1a25", "#ffe9c9", "#2a0a10"))));
    const lit = new Sprite(spriteMat(keep(orbTexture(DAY_NAMES[id], font, bad ? "#ff4a55" : "#ffd84d", bad ? "#fff" : "#1a0a0c", bad ? "#a30f1c" : "#e08a00")), 0));
    g.add(halo, dark, lit);
    disc.add(g);
    return { g, halo, dark, lit, bad };
  });
  const core = new Sprite(spriteMat(glow, 0, true, new Color("#ff6a4a")));
  wheel.add(disc, core);
  scene.add(wheel);

  // ---- The letters ----
  // A short name gets echoes of its letters, so the page fills up either way. They fade as the spell gathers.
  const crowd = [...letters.map((l) => ({ ...l, echo: false })), ...Array.from({ length: Math.max(0, (small ? 14 : 22) - letters.length) }, (_, i) => ({ text: letters[i % letters.length].text, group: -1, echo: true }))];
  const body = keep(slab(24, 0.32)), maps = new Map<string, Texture>();
  const pieces = crowd.map((l, i) => {
    if (!maps.has(l.text)) maps.set(l.text, keep(textTexture(l.text, font, "#fffbe8", "#ffbe2e").map));
    const map = maps.get(l.text)!, bad = l.group >= 0 && cast.avoid.includes(l.group), img = map.image as HTMLCanvasElement;
    const m = new Mesh(body, keep(new MeshBasicMaterial({ map, vertexColors: true, alphaTest: 0.5, side: DoubleSide })));
    scene.add(m);
    // Spread over the whole screen: a loose grid, some right up by the viewer.
    const cols = Math.max(2, Math.round(Math.sqrt(crowd.length * (W / H)))), rows = Math.ceil(crowd.length / cols);
    const cell = (i * (crowd.length % 7 ? 7 : 5)) % crowd.length; // mixes echoes in among the real ones
    const near = i % 3 === 0 ? rand(3.5, 7) : rand(-5, 2.5), reach = (Z - near) / Z;
    const spot = new Vector3((((cell % cols) + 0.5) / cols - 0.5 + rand(-0.06, 0.06)) * wide * 0.92 * reach, (0.5 - (Math.floor(cell / cols) + 0.5) / rows + rand(-0.07, 0.07)) * tall * 0.86 * reach, near);
    return { m, bad, l, spot, w: img.width / img.height, spin: new Vector3(rand(-3, 3), rand(-5, 5), rand(-1.6, 1.6)), land: l.echo ? FLY : FLY + i * gap + HOP };
  });

  // ---- The total ----
  const finale = new Group();
  const thick = (text: string, h: number, max: number, layers: number, a: string, b: string) => {
    const t = textTexture(text, font, a, b);
    keep(t.map);
    const s = Math.min(h, max / t.wide), m = new Mesh(keep(slab(layers, 0.2, t.wide)), keep(new MeshBasicMaterial({ map: t.map, vertexColors: true, alphaTest: 0.45, side: DoubleSide })));
    m.scale.setScalar(s);
    finale.add(m);
    return m;
  };
  const rays = new Mesh(flat, mat(keep(rayTexture()), new Color("#ffb43c")));
  rays.position.z = -3;
  finale.add(rays);
  const number = thick(cast.total ? String(cast.total) : cast.name, 9.5 * u, wide * 0.86, 22, "#fffdf0", "#ffb71f");
  const title = cast.total ? thick(cast.name, 2.3 * u + 0.35, wide * 0.84, 10, "#ffffff", "#ffd9dd") : null;
  const tag = verdict ? thick(verdict, 1.9 * u + 0.35, wide * 0.8, 8, tone === "care" ? "#ffd0d3" : "#e6ffef", tone === "care" ? "#ff5a66" : tone === "mixed" ? "#ffd84d" : "#5fe39a") : null;
  title?.position.set(0, 3.7 * u + 0.4, 0.4);
  tag?.position.set(0, -3.6 * u - 0.4, 0.4);
  finale.visible = false;
  scene.add(finale);

  // ---- Where the wheel is at a given time, so letters and sparks can meet it ----
  const pose = (t: number) => {
    const rise = back(part(t, 0.75, 1.75)), stand = smooth(part(t, 1.6, 3)), sink = part(t, COLLAPSE, BOOM);
    wheel.scale.setScalar(Math.max(0.0001, rise * (1 - sink ** 3)));
    wheel.position.set(0, (1 - out(part(t, 0.75, 1.75))) * -6, -1.5);
    wheel.rotation.set(-1.15 + stand * 0.78, Math.sin(t * 0.9) * 0.28, 0);
    disc.rotation.z = t * 0.35 + sink * sink * 9;
    plates[0].rotation.z = t * 0.25; plates[1].rotation.z = -t * 1.1; plates[2].rotation.z = -t * 0.18;
    hoops[0].rotation.set(t * 1.1, t * 0.5, 0); hoops[1].rotation.set(1.2 + t * 0.7, -t * 1.3, 0); hoops[2].rotation.set(t * -0.6, 1 + t * 0.9, 0.4);
    wheel.updateMatrixWorld(true);
  };
  const orbAt = (i: number, v = new Vector3()) => orbs[i].g.getWorldPosition(v);

  // ---- Sparks, all planned before the first frame ----
  const sparks: Spark[] = [], many = small ? 0.5 : 1;
  const burst = (at: Vector3, t0: number, n: number, speed: number, colors: Color[], size: number, life = 1.4) => {
    for (let i = 0; i < n * many; i++) {
      const v = new Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(speed * rand(0.2, 1));
      sparks.push({ at: at.clone(), v, t0: t0 + rand(0, 0.08), life: life * rand(0.5, 1.2), size: size * rand(0.4, 1.3), color: colors[i % colors.length] });
    }
  };
  for (let i = 0; i < 320 * many; i++) sparks.push({ at: new Vector3(rand(-1.4, 1.4) * wide, rand(-1.2, 1.2) * tall, rand(-22, 5)), v: new Vector3(rand(-0.3, 0.3), rand(0.4, 2.4), 0), t0: rand(-1, END - 1), life: rand(1.5, 4), size: rand(0.12, 0.42), color: [gold, white, pink][i % 3] });
  burst(start, 0, 260, 26, [gold, white, red, pink], 0.6);
  for (const p of pieces) if (p.l.group >= 0) { pose(p.land); burst(orbAt(p.l.group), p.land, 34, 9, p.bad ? [red, pink] : [gold, white], 0.5, 0.9); }
  burst(new Vector3(0, 0, -1), BOOM, 900, 42, [gold, white, pink, red, green], 0.75, 2.2);
  burst(new Vector3(0, 0, 2), BOOM + 0.25, 260, 20, [gold, white], 0.5, 2.2);
  const cloud = sparkCloud(sparks, star, (H * ratio) / 1.1);
  scene.add(cloud);

  // ---- One frame ----
  const a = new Vector3(), b = new Vector3();
  const frame = (t: number) => {
    pose(t);
    (cloud.material as ShaderMaterial).uniforms.t.value = t;

    const swing = Math.sin(t * 0.8) * 1.3, shake = t > BOOM ? Math.exp(-(t - BOOM) * 6) * 0.55 : 0;
    cam.position.set(swing + Math.sin(t * 71) * shake, 0.6 + Math.cos(t * 0.6) * 0.7 + Math.cos(t * 83) * shake, Z + 1.5 - out(part(t, 0, 2.4)) * 1.5);
    cam.lookAt(0, 0, 0);

    const count = Array(8).fill(0), last = Array(8).fill(-9);
    pieces.forEach((p, i) => {
      const s0 = SCATTER + (i % 7) * 0.035, k = part(t, s0, s0 + 0.75);
      p.m.visible = t > s0 && t < p.land;
      if (t >= p.land && p.l.group >= 0) { count[p.l.group]++; last[p.l.group] = Math.max(last[p.l.group], p.land); }
      if (!p.m.visible) return;
      // Out of the button to all over the page, with a little float at the end.
      const e = out(k);
      a.lerpVectors(start, p.spot, e);
      a.z += Math.sin(k * Math.PI) * 4;
      a.y += Math.sin(t * 2 + i) * 0.16;
      // Then into orbit round the wheel.
      const g = smooth(part(t, GATHER - 0.3 + (i % 5) * 0.05, FLY)), turn = (i / pieces.length) * TAU + t * 2.6;
      b.set(Math.cos(turn) * R * 1.75, Math.sin(turn * 2) * 0.5 * u + Math.sin(turn) * R * 0.5, Math.sin(turn) * R * 1.1 + 1);
      a.lerp(b, g);
      let size = (2.35 * (0.35 + 0.65 * e) * (1 - g * 0.3)) * (0.55 + 0.45 * u);
      if (p.l.echo) size *= 1 - g;
      const h = p.l.echo ? 0 : part(t, p.land - HOP, p.land);
      if (h > 0) {
        if (p.l.group >= 0) a.lerp(orbAt(p.l.group, b), h * h);
        else a.lerp(b.set(0, 0, 0), h * h);
        size *= 1 - 0.55 * h * h;
      }
      p.m.position.copy(a);
      const calm = 1 - g * 0.75;
      p.m.rotation.set(p.spin.x * (1 - e) * 2 + Math.sin(t * 1.4 + i) * 0.45 * calm, p.spin.y * (1 - e) * 2 + Math.sin(t * 1.1 + i * 2) * 0.7 * calm + h * TAU, p.spin.z * (1 - e) + Math.sin(t + i) * 0.2 * calm);
      p.m.scale.set(size * p.w, size, size);
      (p.m.material as MeshBasicMaterial).color.copy(white).lerp(red, p.bad ? smooth(part(t, FLY - 0.3, p.land - HOP * 0.4)) : 0);
    });

    orbs.forEach((o, i) => {
      const lit = count[i] > 0, kick = lit ? Math.exp(-(t - last[i]) * 5) : 0, s = 1.5 * u * (1 + kick * 0.7 + Math.min(4, count[i]) * 0.07);
      o.dark.scale.setScalar(s); o.lit.scale.setScalar(s);
      o.lit.material.opacity = lit ? 1 : 0;
      o.halo.scale.setScalar(s * (lit ? 3 + kick * 2.5 : 1.8));
      o.halo.material.opacity = lit ? 0.75 : o.bad ? 0.55 : 0.18;
    });
    const charge = part(t, FLY, BOOM);
    core.scale.setScalar(R * (1 + charge * 1.8));
    core.material.opacity = 0.35 + charge * 0.65;

    finale.visible = t > BOOM;
    if (finale.visible) {
      const k = t - BOOM, pop = back(part(k, 0, 0.5));
      const whirl = (1 - out(part(k, 0, 0.9))) * -TAU;
      finale.position.z = 0.5 + out(part(k, 0.3, 2.4)) * 1.2;
      const base = number.userData.s ??= number.scale.x;
      number.scale.setScalar(Math.max(0.001, base * pop));
      number.rotation.set(Math.sin(k * 1.7) * 0.12, whirl + Math.sin(k * 1.3) * 0.3, 0);
      for (const [m, at, side] of [[title, 0.22, 1], [tag, 0.42, -1]] as const) {
        if (!m) continue;
        const s = m.userData.s ??= m.scale.x;
        m.scale.setScalar(Math.max(0.001, s * back(part(k, at, at + 0.45))));
        m.rotation.set((1 - out(part(k, at, at + 0.6))) * 2.4 * side, Math.sin(k * 1.3 + 1) * 0.2, 0);
      }
      rays.scale.setScalar(26 * out(part(k, 0, 0.8)));
      rays.rotation.z = k * 0.35;
      (rays.material as MeshBasicMaterial).opacity = 0.85 * Math.max(0.4, 1 - k * 0.4);
    }
    // One soft white-gold flash, never a strobe.
    canvas.parentElement!.style.setProperty("--flash", (t > BOOM ? 0.75 * Math.exp(-(t - BOOM) * 5) : part(t, BOOM - 0.18, BOOM) * 0.75).toFixed(3));
    gl.render(scene, cam);
  };

  let raf = 0, ended = false, left = false;
  const t0 = performance.now();
  const leave = () => { if (!left) { left = true; canvas.parentElement!.classList.add("leaving"); } };
  const finish = () => {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    trash.forEach((x) => x.dispose());
    cloud.geometry.dispose();
    (cloud.material as ShaderMaterial).dispose();
    gl.dispose();
    gl.forceContextLoss();
    done();
  };
  // Browsers pause animation in a background tab. The result comes either way.
  const timer = window.setTimeout(finish, (END + 0.6) * 1000);
  const tick = (now: number) => {
    const t = (now - t0) / 1000;
    if (t > LEAVE) leave();
    if (t > END) return finish();
    frame(Math.max(0, t));
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return finish;
}
