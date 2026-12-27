import { WHEEL_IDS, groupOf } from "./luckyName";

// The magic on the name checker: stars that burst from the input while typing, and a
// ทักษา wheel that takes the name apart letter by letter. Decoration only. The result is
// written out as text below it, and with motion off the wheel is drawn once and holds still.

export type Cast = { name: string; reading: string; total: number; avoid: number[] };

const GOLD = "#ffd84d", PINK = "#ffb8c0", RED = "#ff4a55", GREEN = "#6fe3a1";
// Short names for the days, in wheel order. รา is ราหู, Wednesday night.
const LABEL: Record<string, string> = { sun: "อา", mon: "จ", tue: "อ", wed: "พ", sat: "ส", thu: "พฤ", rahu: "รา", fri: "ศ" };
export const RUNES = [..."กขคฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ"];
const TAU = Math.PI * 2;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const out = (x: number) => 1 - (1 - x) ** 3;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** A reading as separate letters, each with the day it belongs to. Marks can't stand alone, so they ride on อ. */
export const toLetters = (reading: string) =>
  [...reading].map((ch) => ({ text: /[ัาำิ-ฺ็]/.test(ch) ? `อ${ch}` : ch, group: groupOf(ch) })).filter((l) => l.group >= 0).slice(0, 40);

type Spark = { x: number; y: number; vx: number; vy: number; r: number; age: number; life: number; color: string; spin: number; text?: string; drag: number; fall: number };

const star = (c: CanvasRenderingContext2D, x: number, y: number, r: number, turn: number) => {
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = turn + (i / 8) * TAU, q = i % 2 ? r * 0.26 : r;
    c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  c.fill();
};

const step = (sparks: Spark[], dt: number) => {
  for (const s of sparks) {
    s.age += dt;
    s.vx *= s.drag ** (dt * 60);
    s.vy = s.vy * s.drag ** (dt * 60) + s.fall * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  return sparks.filter((s) => s.age < s.life);
};
const drawSparks = (c: CanvasRenderingContext2D, sparks: Spark[], font: string) => {
  for (const s of sparks) {
    const k = s.age / s.life;
    c.globalAlpha = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
    c.fillStyle = s.color;
    if (s.text) { c.font = `600 ${s.r}px ${font}`; c.fillText(s.text, s.x, s.y); }
    else star(c, s.x, s.y, s.r * (1 - k * 0.5), s.spin + s.age * 2);
  }
  c.globalAlpha = 1;
};

const fit = (canvas: HTMLCanvasElement) => {
  const d = Math.min(2, window.devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
  const c = canvas.getContext("2d")!;
  c.setTransform(d, 0, 0, d, 0, 0);
  return { c, w, h };
};

/** Sparks over the input, with the letter just typed floating up. x and y are in the canvas's own pixels. */
export function createDust(canvas: HTMLCanvasElement) {
  let sparks: Spark[] = [], raf = 0, last = 0;
  const font = getComputedStyle(canvas).fontFamily;
  // Darker than on the stage, so they show on the pale card.
  const colors = ["#e8353f", "#f5a800", "#ff7a86", "#d92632"];
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    sparks = step(sparks, dt);
    const { c, w, h } = fit(canvas);
    c.clearRect(0, 0, w, h);
    c.textAlign = "center";
    drawSparks(c, sparks, font);
    raf = sparks.length ? requestAnimationFrame(frame) : 0;
  };
  return {
    pop(x: number, y: number, letter: string, n = 9) {
      for (let i = 0; i < n; i++) {
        const a = rand(-Math.PI, 0), v = rand(50, 190);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(3, 9), age: 0, life: rand(0.5, 1.1), color: colors[i % 4], spin: rand(0, TAU), drag: 0.95, fall: 120 });
      }
      if (letter.trim()) sparks.push({ x, y: y - 14, vx: rand(-16, 16), vy: rand(-80, -55), r: 26, age: 0, life: 1.2, color: colors[0], spin: 0, text: letter, drag: 0.98, fall: 0 });
      if (sparks.length > 220) sparks = sparks.slice(-220);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    },
    stop() { cancelAnimationFrame(raf); },
  };
}

export function createWheel(canvas: HTMLCanvasElement, moving: () => boolean) {
  const font = getComputedStyle(canvas).fontFamily;
  const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: rand(0.6, 2.2), at: rand(0, TAU), v: rand(0.6, 2) }));
  let show: Cast = { name: "", reading: "", total: 0, avoid: [] };
  let letters: { text: string; group: number }[] = [];
  let sparks: Spark[] = [];
  let mode: "idle" | "cast" | "done" = "idle";
  let t0 = 0, last = 0, clock = 0, raf = 0, seen = true, flash = 0;
  let landed = 0, burstDone = false, timer = 0, finish: (() => void) | null = null;
  const pulse = Array(8).fill(0);

  const load = (cast: Cast) => {
    show = cast;
    letters = toLetters(cast.reading);
  };
  const GATHER = 0.75, FLY = 0.5;
  const gap = () => Math.min(0.11, 1.2 / Math.max(1, letters.length));
  const settle = () => GATHER + letters.length * gap() + FLY;
  const END = 1;

  const draw = (now: number) => {
    const { c, w, h } = fit(canvas);
    if (!w) return;
    const cx = w / 2, cy = h / 2, R = Math.min(w * 0.5 - 52, h * 0.5 - 62), node = Math.max(17, R * 0.155);
    const t = (now - t0) / 1000, casting = mode === "cast";
    const at = (i: number) => { const a = -Math.PI / 2 + (i / 8) * TAU; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; };
    c.clearRect(0, 0, w, h);
    c.textAlign = "center";
    c.textBaseline = "middle";

    for (const s of stars) {
      c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(clock * s.v + s.at));
      c.fillStyle = s.r > 1.7 ? GOLD : "#fff";
      if (s.r > 1.7) star(c, s.x * w, s.y * h, s.r * 2.2, 0);
      else { c.beginPath(); c.arc(s.x * w, s.y * h, s.r, 0, TAU); c.fill(); }
    }

    // Light behind the name, swelling as the spell builds.
    const heat = casting ? clamp(t / settle()) : mode === "done" ? 0.75 : show.name ? 0.4 : 0.18;
    const glow = c.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
    glow.addColorStop(0, `rgba(255,120,90,${0.55 * heat})`);
    glow.addColorStop(0.5, `rgba(232,53,63,${0.3 * heat})`);
    glow.addColorStop(1, "rgba(232,53,63,0)");
    c.globalAlpha = 1;
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    // Turning rings: Thai letters outside, an eight-pointed star inside.
    c.fillStyle = GOLD;
    c.font = `500 ${Math.max(11, R * 0.085)}px ${font}`;
    RUNES.forEach((r, i) => {
      const a = (i / RUNES.length) * TAU + clock * 0.11;
      c.save();
      c.translate(cx + Math.cos(a) * (R + node + 15), cy + Math.sin(a) * (R + node + 15));
      c.rotate(a + Math.PI / 2);
      c.globalAlpha = 0.3 + 0.35 * heat;
      c.fillText(r, 0, 0);
      c.restore();
    });
    c.strokeStyle = GOLD;
    c.lineWidth = 1;
    for (const [r, alpha] of [[R, 0.4], [R * 0.72, 0.28], [R + node + 3, 0.25]]) {
      c.globalAlpha = alpha;
      c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
    }
    c.globalAlpha = 0.22 + 0.3 * heat;
    for (const [n, dir] of [[0, 1], [1, 1], [2, -1]]) {
      c.beginPath();
      for (let i = 0; i <= 4; i++) {
        const a = clock * 0.16 * dir + (n * Math.PI) / 6 + (i / 4) * TAU;
        c.lineTo(cx + Math.cos(a) * R * 0.72, cy + Math.sin(a) * R * 0.72);
      }
      c.stroke();
    }

    // The eight days. A lit one holds letters from the name.
    const count = Array(8).fill(0);
    letters.forEach((l, i) => { if (mode === "done" || (casting && i < landed)) count[l.group]++; });
    WHEEL_IDS.forEach((id, i) => {
      const [x, y] = at(i), bad = show.avoid.includes(i), lit = count[i] > 0;
      const r = node * (1 + pulse[i] * 0.3);
      c.globalAlpha = 1;
      if (lit) {
        const g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 2.1);
        g.addColorStop(0, bad ? "rgba(255,74,85,.75)" : "rgba(255,216,77,.7)");
        g.addColorStop(1, "rgba(255,216,77,0)");
        c.fillStyle = g;
        c.beginPath(); c.arc(x, y, r * 2.1, 0, TAU); c.fill();
      }
      c.fillStyle = lit ? (bad ? RED : GOLD) : "#3a1218";
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      c.strokeStyle = bad ? RED : GOLD;
      c.globalAlpha = lit || bad ? 1 : 0.6;
      c.lineWidth = bad ? 2.5 : 1.2;
      c.setLineDash(bad && !lit ? [4, 4] : []);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
      c.fillStyle = lit ? (bad ? "#fff" : "#1a0a0c") : "#ffe9c9";
      c.font = `700 ${node * 0.86}px ${font}`;
      c.fillText(LABEL[id], x, y + 1);
      if (lit) {
        c.font = `700 ${node * 0.6}px ${font}`;
        c.fillStyle = bad ? RED : "#fff";
        const a = -Math.PI / 2 + (i / 8) * TAU;
        c.fillText(`×${count[i]}`, x - Math.cos(a) * node * 1.65, y - Math.sin(a) * node * 1.65);
      }
    });

    // The name in the middle, which breaks up while the letters fly.
    const words = show.name || "ชื่อของคุณ";
    const size = Math.min(R * 0.36, 44);
    c.font = `700 ${size}px ${font}`;
    const scale = Math.min(1, (R * 1.12) / c.measureText(words).width);
    c.save();
    c.translate(cx, cy - (mode === "done" ? size * 0.62 : 0));
    const swell = casting && t < GATHER ? 1 + 0.16 * Math.sin((t / GATHER) * Math.PI) : 1;
    c.scale(scale * swell, scale * swell);
    c.globalAlpha = !show.name ? 0.35 : casting ? 1 - 0.75 * clamp((t - GATHER) / 0.6) : 1;
    c.shadowColor = GOLD;
    c.shadowBlur = show.name ? 18 + 10 * Math.sin(clock * 3) : 0;
    c.fillStyle = "#fff";
    c.fillText(words, 0, 0);
    c.restore();

    if (casting) {
      const spin = t < GATHER ? out(t / GATHER) : 1;
      letters.forEach((l, i) => {
        const start = GATHER + i * gap(), k = clamp((t - start) / FLY);
        if (k >= 1) return;
        // First a swirl round the name, then off to the day it belongs to.
        const a = (i / letters.length) * TAU + t * 3.2, rr = R * 0.5 * spin;
        const sx = cx + Math.cos(a) * rr, sy = cy + Math.sin(a) * rr, [ex, ey] = at(l.group), e = k * k * (3 - 2 * k);
        const x = sx + (ex - sx) * e, y = sy + (ey - sy) * e - Math.sin(k * Math.PI) * R * 0.16;
        c.globalAlpha = spin;
        c.font = `700 ${R * 0.17 * (1 + 0.3 * Math.sin(k * Math.PI))}px ${font}`;
        c.fillStyle = k > 0 && show.avoid.includes(l.group) ? RED : GOLD;
        c.fillText(l.text, x, y);
        if (Math.random() < 0.35) sparks.push({ x, y, vx: rand(-14, 14), vy: rand(-14, 14), r: rand(2, 5), age: 0, life: 0.6, color: PINK, spin: 0, drag: 0.98, fall: 10 });
      });
    }
    if (mode === "done" || (casting && t > settle())) {
      const k = casting ? out(clamp((t - settle()) / 0.7)) : 1;
      c.globalAlpha = k;
      c.fillStyle = GOLD;
      c.font = `700 ${R * 0.46}px ${font}`;
      c.fillText(String(Math.round(show.total * k)), cx, cy + R * 0.24);
    }
    c.globalAlpha = 1;
    drawSparks(c, sparks, font);
    if (flash > 0.01) {
      c.globalAlpha = flash * 0.8;
      c.fillStyle = "#fff3d6";
      c.fillRect(0, 0, w, h);
      c.globalAlpha = 1;
    }
    return { cx, cy, R, at };
  };

  const burst = (x: number, y: number, n: number, v: number, colors: string[]) => {
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU), s = rand(v * 0.25, v);
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rand(3, 9), age: 0, life: rand(0.6, 1.5), color: colors[i % colors.length], spin: a, drag: 0.955, fall: 40 });
    }
  };
  const still = () => { cancelAnimationFrame(raf); raf = 0; sparks = []; flash = 0; draw(performance.now()); };
  const complete = () => {
    mode = "done";
    clearTimeout(timer);
    const f = finish;
    finish = null;
    f?.();
  };
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000), t = (now - t0) / 1000;
    last = now;
    clock += dt * (mode === "cast" ? 5 : 1);
    sparks = step(sparks, dt);
    flash *= 0.0008 ** dt;
    for (let i = 0; i < 8; i++) pulse[i] *= 0.02 ** dt;
    const g = draw(now);
    if (g && mode === "cast") {
      const n = Math.min(letters.length, Math.max(0, Math.floor((t - GATHER - FLY) / gap()) + 1));
      for (; landed < n; landed++) {
        const { group } = letters[landed], bad = show.avoid.includes(group), [x, y] = g.at(group);
        pulse[group] = 1;
        burst(x, y, 9, 130, bad ? [RED, PINK] : [GOLD, "#fff"]);
      }
      if (t > settle() && !burstDone) { burstDone = true; flash = 1; burst(g.cx, g.cy, 90, 420, [GOLD, "#fff", PINK, GREEN]); }
      if (t > settle() + END) complete();
    }
    raf = requestAnimationFrame(frame);
  };
  const run = () => {
    if (!moving()) { still(); if (mode === "cast") complete(); return; }
    if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    // Keep going through a spell even if the wheel is scrolled off, so the result still comes.
    if (!seen && mode !== "cast") { cancelAnimationFrame(raf); raf = 0; } else run();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { if (!raf) draw(performance.now()); });
  ro.observe(canvas);
  document.fonts.ready.then(() => { if (!raf) draw(performance.now()); });

  return {
    /** Show a name without the ceremony. */
    set(cast: Cast, done: boolean) {
      if (mode === "cast") { if (cast.name === show.name) return; finish = null; clearTimeout(timer); }
      load(cast);
      mode = done ? "done" : "idle";
      run();
    },
    cast(cast: Cast, then: () => void) {
      load(cast);
      landed = 0;
      finish = then;
      mode = "cast";
      if (!moving()) { complete(); still(); return; }
      t0 = performance.now();
      burstDone = false;
      // Browsers pause animation in a background tab. The result comes either way.
      clearTimeout(timer);
      timer = window.setTimeout(() => { if (mode === "cast") complete(); }, (settle() + END + 0.5) * 1000);
      if (!raf) { last = t0; raf = requestAnimationFrame(frame); }
    },
    skip() { if (mode === "cast") { sparks = []; flash = 0.6; complete(); } },
    run,
    stop() { cancelAnimationFrame(raf); clearTimeout(timer); io.disconnect(); ro.disconnect(); },
  };
}
