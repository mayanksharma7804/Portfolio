// "The gate": requests stream left to right through a policy gate. Benign ones pass;
// attacks (labelled with real attack classes from the projects) are stopped and shatter.
// Pure canvas 2D, pauses off-screen / in background tabs, static frame for reduced motion.

const ATTACKS = [
  "tool poisoning",
  "rug pull",
  "invisible unicode",
  "ssrf → 169.254.169.254",
  "secret exfiltration",
  "command injection",
  "dns rebinding",
  "replayed signal request",
  "forged signature",
  "shell metacharacters",
  "cross-server taint flow",
  "cloud metadata probe",
];

type P = {
  x: number;
  y: number;
  v: number;
  r: number;
  bad: boolean;
  label: string;
  state: "fly" | "dead" | "passed";
  t: number; // time in current state
};
type Shard = { x: number; y: number; vx: number; vy: number; life: number };
type Tag = { y: number; text: string; life: number };
type Flash = { y: number; bad: boolean; life: number };

export function mountGate(canvas: HTMLCanvasElement, stats?: { seen: HTMLElement; blocked: HTMLElement }) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let gateX = 0;
  const ps: P[] = [];
  const shards: Shard[] = [];
  const tags: Tag[] = [];
  const flashes: Flash[] = [];
  let seen = 0;
  let blocked = 0;
  let spawnAcc = 0;
  let lastTag = -10;
  let clock = 0;
  let pointer: { x: number; y: number } | null = null;
  let colors = readColors();

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    const v = (n: string) => cs.getPropertyValue(n).trim();
    return { text: v("--text-2"), muted: v("--muted"), line: v("--line-2"), accent: v("--accent"), bad: v("--critical"), bg: v("--bg") };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, rect.width);
    H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    gateX = W < 640 ? W * 0.58 : W * 0.64;
  }

  function spawn() {
    const bad = Math.random() < 0.2;
    const pad = 14;
    ps.push({
      x: -20,
      y: pad + Math.random() * (H - pad * 2),
      v: (70 + Math.random() * 110) * Math.min(1.25, Math.max(0.7, W / 1300)),
      r: bad ? 2.4 : 1.6 + Math.random() * 0.8,
      bad,
      label: ATTACKS[Math.floor(Math.random() * ATTACKS.length)],
      state: "fly",
      t: 0,
    });
  }

  function step(dt: number) {
    clock += dt;
    const rate = W < 640 ? 5 : 9; // per second
    spawnAcc += dt * rate;
    while (spawnAcc >= 1) {
      spawn();
      spawnAcc -= 1;
    }
    for (const p of ps) {
      p.t += dt;
      if (p.state !== "fly" && p.state !== "passed") continue;
      let v = p.v;
      if (pointer) {
        const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (d < 90) v *= 0.35 + 0.65 * (d / 90); // the pointer is a magnifying glass
      }
      const nx = p.x + v * dt;
      if (p.state === "fly" && p.x < gateX && nx >= gateX) {
        seen++;
        if (p.bad) {
          blocked++;
          p.state = "dead";
          p.t = 0;
          p.x = gateX - 1;
          flashes.push({ y: p.y, bad: true, life: 1 });
          for (let i = 0; i < 9; i++) {
            const a = Math.PI * (0.5 + Math.random()); // spray backwards
            const s = 30 + Math.random() * 90;
            shards.push({ x: gateX - 2, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 });
          }
          if (clock - lastTag > 1.1) {
            tags.push({ y: p.y, text: `blocked: ${p.label}`, life: 1 });
            lastTag = clock;
          }
          continue;
        }
        p.state = "passed";
        flashes.push({ y: p.y, bad: false, life: 0.6 });
      }
      p.x = nx;
    }
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      if (p.x > W + 30 || (p.state === "dead" && p.t > 0.05)) ps.splice(i, 1);
    }
    for (let i = shards.length - 1; i >= 0; i--) {
      const s = shards[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.94;
      s.vy *= 0.94;
      s.life -= dt * 1.4;
      if (s.life <= 0) shards.splice(i, 1);
    }
    for (let i = tags.length - 1; i >= 0; i--) {
      tags[i].life -= dt * 0.5;
      if (tags[i].life <= 0) tags.splice(i, 1);
    }
    for (let i = flashes.length - 1; i >= 0; i--) {
      flashes[i].life -= dt * 2.2;
      if (flashes[i].life <= 0) flashes.splice(i, 1);
    }
  }

  function draw() {
    const c = ctx!;
    c.clearRect(0, 0, W, H);

    // gate: a column of short segments + label
    c.save();
    c.strokeStyle = colors.line;
    c.lineWidth = 1;
    for (let y = 4; y < H - 4; y += 7) {
      c.beginPath();
      c.moveTo(gateX, y);
      c.lineTo(gateX, y + 3.5);
      c.stroke();
    }
    for (const f of flashes) {
      c.strokeStyle = f.bad ? colors.bad : colors.accent;
      c.globalAlpha = Math.max(0, f.life);
      c.lineWidth = f.bad ? 2 : 1.5;
      c.beginPath();
      c.moveTo(gateX, f.y - (f.bad ? 14 : 8));
      c.lineTo(gateX, f.y + (f.bad ? 14 : 8));
      c.stroke();
    }
    c.restore();

    // particles with motion trails
    for (const p of ps) {
      const len = Math.min(70, p.v * 0.32);
      const col = p.bad ? colors.bad : colors.text;
      const g = c.createLinearGradient(p.x - len, 0, p.x, 0);
      g.addColorStop(0, "transparent");
      g.addColorStop(1, col);
      c.globalAlpha = p.state === "passed" ? Math.max(0.15, 1 - (p.x - gateX) / (W - gateX + 1)) : p.bad ? 0.95 : 0.55;
      c.strokeStyle = g;
      c.lineWidth = p.r;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(p.x - len, p.y);
      c.lineTo(p.x, p.y);
      c.stroke();
      c.fillStyle = col;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;

    for (const s of shards) {
      c.globalAlpha = Math.max(0, s.life);
      c.fillStyle = colors.bad;
      c.fillRect(s.x, s.y, 1.8, 1.8);
    }
    c.globalAlpha = 1;

    // labels for blocked attacks, to the right of the gate
    c.font = `500 11px "Geist Mono Variable", ui-monospace, monospace`;
    c.textBaseline = "middle";
    for (const t of tags) {
      const a = Math.min(1, t.life * 2.2);
      c.globalAlpha = a;
      const y = Math.min(H - 10, Math.max(10, t.y));
      const x = gateX + 12;
      const w = c.measureText(t.text).width;
      c.fillStyle = colors.bg;
      c.fillRect(x - 5, y - 9, w + 10, 18);
      c.fillStyle = colors.bad;
      c.fillText(t.text, x, y + 0.5);
    }
    c.globalAlpha = 1;

    // gate caption
    c.font = `500 12px "Geist Variable", ui-sans-serif, system-ui, sans-serif`;
    c.fillStyle = colors.muted;
    c.textBaseline = "top";
    const cap = "policy gate";
    const cw = c.measureText(cap).width;
    c.fillStyle = colors.bg;
    c.fillRect(gateX - cw / 2 - 6, 2, cw + 12, 17);
    c.fillStyle = colors.muted;
    c.fillText(cap, gateX - cw / 2, 4);
  }

  let raf = 0;
  let last = 0;
  let running = false;
  function frame(t: number) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    step(dt);
    draw();
    if (stats && (Math.floor(t / 250) !== Math.floor((t - dt * 1000) / 250))) {
      stats.seen.textContent = seen.toLocaleString("en-IN");
      stats.blocked.textContent = blocked.toLocaleString("en-IN");
    }
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduce) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  resize();
  if (reduce) {
    // a still, mid-stream frame
    for (let i = 0; i < 240; i++) step(1 / 30);
    tags.length = 0;
    tags.push({ y: H * 0.42, text: "blocked: ssrf → 169.254.169.254", life: 0.5 });
    draw();
    if (stats) {
      stats.seen.textContent = String(seen);
      stats.blocked.textContent = String(blocked);
    }
  } else {
    for (let i = 0; i < 300; i++) step(1 / 30); // start mid-stream, not empty
    tags.length = 0;
    draw(); // never blank, even before it scrolls into view
  }

  new ResizeObserver(() => {
    resize();
    if (reduce) draw();
  }).observe(canvas);

  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), {
    threshold: 0,
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (canvas.getBoundingClientRect().bottom > 0) start();
  });

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  canvas.addEventListener("pointerleave", () => (pointer = null));
  window.addEventListener("themechange", () => {
    requestAnimationFrame(() => {
      colors = readColors();
      if (reduce) draw();
    });
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    colors = readColors();
    if (reduce) draw();
  });
}
