import { lineText } from "./glass";

// Redraws the opening scene on a 2D canvas for the glass to look at. It follows
// the same 3D transforms as the CSS (globals.css, "Hero"), so the two line up.

type Ctx = CanvasRenderingContext2D;
type V3 = [number, number, number];
type Box = { x: number; y: number; w: number; h: number };
/** What changes from frame to frame. Angles in degrees. */
export type Pose = { mx: number; my: number; ex: number; ey: number; coin: number; ring: number; lift: number[] };

const rad = Math.PI / 180;
const rotX = ([x, y, z]: V3, a: number): V3 => {
  const c = Math.cos(a * rad), s = Math.sin(a * rad);
  return [x, y * c - z * s, y * s + z * c];
};
const rotY = ([x, y, z]: V3, a: number): V3 => {
  const c = Math.cos(a * rad), s = Math.sin(a * rad);
  return [x * c + z * s, y, -x * s + z * c];
};
const EYE = 1100;
const see = ([x, y, z]: V3, cx: number, cy: number) => {
  const k = EYE / (EYE - z);
  return [cx + x * k, cy + y * k];
};
/** Draws in the plane `at` describes. Returns false when we'd see it from behind. */
function onPlane(ctx: Ctx, at: (u: number, v: number) => number[], draw: () => void) {
  const o = at(0, 0), u = at(4, 0), v = at(0, 4);
  const a = (u[0] - o[0]) / 4, b = (u[1] - o[1]) / 4, c = (v[0] - o[0]) / 4, d = (v[1] - o[1]) / 4;
  if (a * d - b * c <= 0) return false;
  ctx.save();
  ctx.transform(a, b, c, d, o[0], o[1]);
  draw();
  ctx.restore();
  return true;
}
const disc = (ctx: Ctx, x: number, y: number, r: number) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
};

const SLICES = 40, EDGES = 22, DEPTH = 0.2;

export function heroScene(first: HTMLElement, ringText: string) {
  const css = (el: Element) => getComputedStyle(el);
  const color = (name: string) => css(first).getPropertyValue(name).trim();
  // Layout position inside the scene, ignoring transforms.
  const box = (el: HTMLElement): Box => {
    let x = 0, y = 0;
    for (let e: HTMLElement | null = el; e && e !== first; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  // Screen rectangle to scene pixels.
  const local = (r: DOMRect): Box => {
    const f = first.getBoundingClientRect(), k = f.width / first.offsetWidth || 1;
    return { x: (r.left - f.left) / k, y: (r.top - f.top) / k, w: r.width / k, h: r.height / k };
  };

  const letterEls = [...first.querySelectorAll<HTMLElement>(".letter3d")];
  const badgeEls = [...first.querySelectorAll<HTMLElement>(".badges i")];
  const grab = first.querySelector<HTMLElement>(".grab")!;

  // ---- Everything that only changes with layout, theme or text ----
  const measure = () => {
    const words = [...first.querySelectorAll<HTMLElement>(".word3d")].map(box);
    const logo = css(letterEls[0]).fontFamily;
    const letters = letterEls.map((el) => ({
      text: el.textContent!, box: box(el), word: words[[...first.querySelectorAll(".word3d")].indexOf(el.parentElement!)], size: parseFloat(css(el).fontSize),
    }));
    const badges = badgeEls.filter((b) => b.offsetWidth).map((el) => ({ el, box: box(el) }));

    // Small text, split into the lines it wraps to, and the pills behind it.
    const lines: { text: string; x: number; y: number; font: string; color: string; spacing: string }[] = [];
    const pills: (Box & { fill: string; stroke: string })[] = [];
    first.querySelectorAll<HTMLElement>(".hero-intro, .hero-foot").forEach((area) => {
      area.querySelectorAll<HTMLElement>(".chip, .pill").forEach((el) => {
        if (el.offsetWidth) pills.push({ ...local(el.getBoundingClientRect()), fill: css(el).backgroundColor, stroke: css(el).borderTopColor });
      });
      const walk = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walk.nextNode()) {
        const node = walk.currentNode as Text, s = css(node.parentElement!);
        let from = 0, line: DOMRect | null = null;
        const flush = (to: number) => {
          if (!line) return;
          const b = local(line);
          lines.push({ text: node.data.slice(from, to), x: b.x, y: b.y + b.h / 2, font: `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, color: s.color, spacing: s.letterSpacing });
        };
        for (let i = 0; i < node.length; i++) {
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const r = range.getBoundingClientRect();
          if (!r.height) continue;
          if (line && Math.abs(r.top - line.top) > r.height / 2) { flush(i); from = i; line = null; }
          line ??= r;
        }
        flush(node.length);
      }
    });

    // The names as one flat strip, front and back, to be wrapped round the coin.
    const coin = box(grab), d = coin.w, r = d * 0.82, length = r * Math.PI * 2;
    const family = css(first).fontFamily, q = 2;
    const strip = (fill: string) => {
      const c = document.createElement("canvas"), x = c.getContext("2d")!;
      x.font = `600 100px ${family}`;
      const size = (length / x.measureText(ringText).width) * 100;
      c.width = Math.ceil(length * q);
      c.height = Math.ceil(size * 1.6 * q);
      x.scale(q, q);
      x.font = `600 ${size}px ${family}`;
      x.fillStyle = fill;
      lineText(x, ringText, 0, size * 0.8);
      return c;
    };
    const ink = color("--ink");
    return {
      letters, badges, lines, pills, logo, coin, r, length, q,
      front: strip(ink), back: strip("#f0929c"),
      accent: color("--accent"), side: color("--side"),
      tint: document.documentElement.dataset.theme === "dark" ? "#1b1416" : "#fff3f4",
      dark: document.documentElement.dataset.theme === "dark",
    };
  };

  let m = measure();

  const paint = (ctx: Ctx, pose: Pose, x: number, y: number, reach: number) => {
    const { mx, my, ex, ey } = pose;
    const near = (b: Box, extra = 0) => Math.abs(b.x + b.w / 2 - x) < reach + b.w / 2 + extra && Math.abs(b.y + b.h / 2 - y) < reach + b.h / 2 + extra;
    ctx.textBaseline = "alphabetic";

    ctx.textAlign = "center";
    for (const { el, box: b } of m.badges) {
      if (!near(b, 40)) continue;
      const t = new DOMMatrix(css(el).transform), e = b.w;
      ctx.save();
      ctx.translate(b.x + e / 2, b.y + e / 2);
      ctx.transform(t.a, t.b, t.c, t.d, t.e, t.f);
      ctx.fillStyle = "#f28c97";
      for (let i = 12; i > 0; i -= 2) disc(ctx, ex * 0.01 * i * e, ey * 0.01 * i * e, e / 2);
      ctx.fillStyle = "#ffb8c0";
      disc(ctx, 0, 0, e / 2);
      ctx.fillStyle = "#e8353f";
      ctx.font = `400 ${e * 0.6}px ${m.logo}`;
      lineText(ctx, "?", 0, 0);
      ctx.restore();
    }

    m.letters.forEach(({ text, box: b, word, size }, i) => {
      if (!near(b, size * 0.2)) return;
      const up = pose.lift[i] || 0;
      const wx = word.x + word.w / 2, wy = word.y + word.h / 2;
      const lx = b.x + b.w / 2 - wx, ly = b.y + b.h / 2 - wy;
      onPlane(ctx, (u, v) => {
        const s = 1 + 0.05 * up;
        let p = rotX([u * s, v * s, 0], -12 * up);
        p = [p[0] + lx, p[1] + ly - 0.06 * size * up, p[2] + 70 * up];
        return see(rotX(rotY(p, mx * 9), my * -8), wx, wy);
      }, () => {
        ctx.textAlign = "left";
        ctx.font = `400 ${size}px ${m.logo}`;
        ctx.fillStyle = m.side;
        for (let j = 14; j > 0; j--) {
          const o = (j / 14) * 0.075 * size;
          lineText(ctx, text, -b.w / 2 + ex * o, ey * o);
        }
        ctx.fillStyle = m.accent;
        lineText(ctx, text, -b.w / 2, 0);
        if (up > 0.01) {
          ctx.globalAlpha = up;
          ctx.fillStyle = "#ff6b75";
          lineText(ctx, text, -b.w / 2, 0);
        }
      });
    });

    // ---- Coin and its ring of names ----
    if (near(m.coin, m.r)) {
      const d = m.coin.w, cx = m.coin.x + d / 2, cy = m.coin.y + d / 2;
      const world = (p: V3) => see(rotX(rotY(p, mx * 12), -16 - my * 10), cx, cy);
      const arc = m.length / SLICES;
      const ring = (behind: boolean) => {
        for (let n = 0; n < SLICES; n++) {
          const angle = (n / SLICES) * 360 + pose.ring;
          if (Math.cos(angle * rad) < 0 !== behind) continue;
          const at = (flip: number) => (u: number, v: number) => {
            const p = rotY([u * flip, v, m.r], angle);
            return world([p[0], p[1] + d * 0.14, p[2]]);
          };
          const slice = (img: HTMLCanvasElement, i: number) => () => {
            const w = Math.min(arc + 0.6, m.length - i * arc);
            ctx.drawImage(img, i * arc * m.q, 0, w * m.q, img.height, -arc / 2, -img.height / m.q / 2, w, img.height / m.q);
          };
          if (!onPlane(ctx, at(1), slice(m.front, n))) onPlane(ctx, at(-1), slice(m.back, SLICES - 1 - n));
        }
      };
      const turn = -20 + mx * 28 + pose.coin, lean = 18 - my * 16;
      const inCoin = (z: number, flip = 1) => (u: number, v: number) => world(rotX(rotY([u * flip, v, z * d], turn), lean));

      ring(true);
      const heads = onPlane(ctx, inCoin(0), () => {}) ? 1 : -1;
      ctx.fillStyle = m.side;
      for (let i = 0; i < EDGES; i++) onPlane(ctx, inCoin(heads * (i / (EDGES - 1) - 0.5) * DEPTH * 0.98, heads), () => disc(ctx, 0, 0, d / 2));
      onPlane(ctx, inCoin((heads * DEPTH) / 2, heads), () => {
        ctx.fillStyle = "#ffd1d6";
        disc(ctx, 0, 0, d / 2);
        ctx.fillStyle = "#e8353f";
        disc(ctx, 0, 0, d * 0.465);
      });
      ctx.textAlign = "center";
      ctx.font = `400 ${d * 0.66}px ${m.logo}`;
      for (let i = 0; i < 5; i++) onPlane(ctx, inCoin(heads * (DEPTH / 2 + 0.012 + i * 0.012), heads), () => {
        ctx.fillStyle = i === 4 ? "#fff" : m.side;
        lineText(ctx, "?", 0, 0);
      });
      ring(false);
    }

    ctx.textAlign = "left";
    for (const p of m.pills) {
      if (!near(p)) continue;
      ctx.beginPath();
      ctx.roundRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1, p.h / 2);
      ctx.fillStyle = p.fill;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = p.stroke;
      ctx.stroke();
    }
    for (const l of m.lines) {
      if (Math.abs(l.y - y) > reach + 60) continue;
      ctx.font = l.font;
      ctx.letterSpacing = l.spacing === "normal" ? "0px" : l.spacing;
      ctx.fillStyle = l.color;
      lineText(ctx, l.text, l.x, l.y);
    }
    ctx.letterSpacing = "0px";
  };

  return { paint, measure: () => { m = measure(); }, get tint() { return m.tint; }, get dark() { return m.dark; }, letterEls };
}
