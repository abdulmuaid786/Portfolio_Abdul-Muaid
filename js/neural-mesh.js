// Neural fiber mesh canvas
const canvas = document.getElementById("neural-canvas");
const ctx = canvas.getContext("2d");

let W = window.innerWidth;
let H = window.innerHeight;
const dpr = Math.min(window.devicePixelRatio || 1, 2);

let nodes = [];
let fibers = [];
let sparks = [];
let pulses = [];
let ambient = [];

let pointer = { x: -9999, y: -9999, px: -9999, py: -9999, vx: 0, vy: 0, active: false };
let cutEnabled = true;
const CUT_RADIUS = 88;
const REKNIT_MS = 2400;

function buildNetwork() {
  nodes = [];
  fibers = [];
  sparks = [];

  const isMobile = W < 700;
  const count = isMobile ? 42 : 68;
  // Spread synaptic hubs organically, weighting nicely into the right-center visual field
  const hubCenters = isMobile
    ? [{ x: W * 0.5, y: H * 0.35 }]
    : [
        { x: W * 0.56, y: H * 0.32 },
        { x: W * 0.24, y: H * 0.26 },
        { x: W * 0.72, y: H * 0.22 },
        { x: W * 0.44, y: H * 0.58 }
      ];

  hubCenters.forEach(c => {
    nodes.push({
      x: c.x, y: c.y, hx: c.x, hy: c.y, vx: 0, vy: 0, r: 2.9, hub: true, glow: 0.35,
      phaseX: Math.random() * Math.PI * 2, phaseY: Math.random() * Math.PI * 2,
      amp: 14 + Math.random() * 12, freq: 0.00045 + Math.random() * 0.00025
    });
  });

  for (let i = hubCenters.length; i < count; i++) {
    const x = (0.04 + Math.random() * 0.92) * W;
    const y = (0.06 + Math.random() * 0.88) * H;
    nodes.push({
      x, y, hx: x, hy: y, vx: 0, vy: 0, r: Math.random() * 1.4 + 0.9, hub: false, glow: 0,
      phaseX: Math.random() * Math.PI * 2, phaseY: Math.random() * Math.PI * 2,
      amp: 10 + Math.random() * 18, freq: 0.00038 + Math.random() * 0.00038
    });
  }

  // Ambient drifting depth particles
  ambient = [];
  const ambCount = isMobile ? 28 : 56;
  for (let i = 0; i < ambCount; i++) {
    ambient.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.32,
      a: Math.random() * 0.28 + 0.08
    });
  }

  const maxDist = isMobile ? 165 : 230;
  const seen = new Set();

  for (let i = 0; i < nodes.length; i++) {
    // Connect each node to nearest 2–4 neighbors for sleek neural branching
    const dists = [];
    for (let j = 0; j < nodes.length; j++) {
      if (i === j) continue;
      const d = Math.hypot(nodes[j].hx - nodes[i].hx, nodes[j].hy - nodes[i].hy);
      if (d < maxDist) dists.push({ j, d });
    }
    dists.sort((a, b) => a.d - b.d);
    const take = nodes[i].hub ? 6 : 3;
    for (let k = 0; k < Math.min(take, dists.length); k++) {
      const j = dists[k].j;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) continue;
      seen.add(key);

      // Each main neural link carries 1–3 ultra-fine parallel metallic fiber strands (Bio-Grid Console signature)
      const isBundle = (nodes[i].hub || nodes[j].hub || Math.random() < 0.28);
      fibers.push({
        a: i,
        b: j,
        d0: dists[k].d,
        strands: isBundle ? 3 : 1,
        curve: (Math.random() - 0.5) * 34,
        severed: false,
        severedAt: 0,
        alpha: 1
      });
    }
  }

  // Seed continuously traveling neural signal pulses along random fibers
  pulses = [];
  const pulseCount = Math.min(isMobile ? 12 : 24, fibers.length);
  for (let i = 0; i < pulseCount; i++) {
    pulses.push({
      fi: Math.floor(Math.random() * fibers.length),
      t: Math.random(),
      speed: 0.0045 + Math.random() * 0.0065,
      dir: Math.random() < 0.5 ? 1 : -1,
      emerald: Math.random() < 0.58
    });
  }
}

function resize() {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  buildNetwork();
}

window.addEventListener("resize", () => {
  clearTimeout(window.__rsT);
  window.__rsT = setTimeout(resize, 130);
});

function reconnectAll() {
  fibers.forEach(f => { f.severed = false; f.severedAt = 0; f.alpha = 1; });
  nodes.forEach(n => { n.vx += (n.hx - n.x) * 0.14; n.vy += (n.hy - n.y) * 0.14; n.glow = 0.7; });
  showToast("ALL SYNAPSES RECONNECTED");
}

// Distance from point P to segment AB
function ptSegDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { d: Math.hypot(px - x1, py - y1), mx: x1, my: y1 };
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const mx = x1 + t * dx, my = y1 + t * dy;
  return { d: Math.hypot(px - mx, py - my), mx, my };
}

const reticle = document.getElementById("reticle");
const hudCoords = document.getElementById("hud-coords");
const hudStatus = document.getElementById("hud-status");
const hudContainer = document.getElementById("reticle-hud");
const synapseStat = document.getElementById("synapse-stat");

window.addEventListener("pointermove", (e) => {
  pointer.px = pointer.active ? pointer.x : e.clientX;
  pointer.py = pointer.active ? pointer.y : e.clientY;
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.vx = pointer.x - pointer.px;
  pointer.vy = pointer.y - pointer.py;
  pointer.active = true;

  if (reticle) {
    reticle.style.left = e.clientX + "px";
    reticle.style.top = e.clientY + "px";
    hudCoords.textContent = `CROSSHAIR // ${Math.round(e.clientX)}, ${Math.round(e.clientY)}`;
  }
}, { passive: true });

window.addEventListener("pointerleave", () => { pointer.active = false; });

canvas.addEventListener("pointerdown", (e) => {
  for (const n of nodes) {
    const dx = n.x - e.clientX, dy = n.y - e.clientY;
    const d = Math.hypot(dx, dy);
    if (d < 230 && d > 1) {
      const s = (1 - d / 230) * 11;
      n.vx += (dx / d) * s;
      n.vy += (dy / d) * s;
      n.glow = Math.min(1, n.glow + 0.8);
    }
  }
});

const cutBtn = document.getElementById("cut-toggle-btn");
const cutLabel = document.getElementById("cut-label");
cutBtn.addEventListener("click", () => {
  cutEnabled = !cutEnabled;
  cutLabel.textContent = cutEnabled ? "ON" : "OFF";
  if (!cutEnabled) reconnectAll();
});
document.getElementById("reknit-btn").addEventListener("click", reconnectAll);

let rafId = null;
function tick(now) {
  ctx.clearRect(0, 0, W, H);

  // Slow ambient depth particles drifting upward
  for (const p of ambient) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -8) { p.y = H + 8; p.x = Math.random() * W; }
    if (p.x < -8) p.x = W + 8;
    if (p.x > W + 8) p.x = -8;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(186, 212, 202, ${p.a})`;
    ctx.fill();
  }

  let severedCount = 0;

  // Update nodes (continuous living orbital drift + elastic hover + recoil)
  for (const n of nodes) {
    const targetX = n.hx + Math.sin(now * n.freq + n.phaseX) * n.amp;
    const targetY = n.hy + Math.cos(now * n.freq * 0.85 + n.phaseY) * n.amp;
    if (pointer.active) {
      const dx = n.x - pointer.x, dy = n.y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < 130 && d > 0.5) {
        const t = 1 - d / 130;
        n.vx += (dx / d) * t * 1.4;
        n.vy += (dy / d) * t * 1.4;
        n.glow = Math.max(n.glow, t * 0.9);
      }
    }
    n.vx += (targetX - n.x) * 0.026;
    n.vy += (targetY - n.y) * 0.026;
    n.vx *= 0.88;
    n.vy *= 0.88;
    n.x += n.vx;
    n.y += n.vy;
    n.glow *= 0.95;
  }

  // Draw & sever synaptic fiber bundles
  for (const f of fibers) {
    const n1 = nodes[f.a], n2 = nodes[f.b];
    const dx = n2.x - n1.x, dy = n2.y - n1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len; // normal for curved bundle strands

    if (f.severed) {
      severedCount++;
      // Gracefully reconnect once cursor leaves and timer expires
      if (now - f.severedAt > REKNIT_MS) {
        const seg = ptSegDist(pointer.x, pointer.y, n1.x, n1.y, n2.x, n2.y);
        if (!pointer.active || seg.d > CUT_RADIUS * 1.25) {
          f.severed = false;
          f.alpha = 0.08;
        }
      }
      // Draw severed recoiled fiber stubs (classic Bio-Grid Console look!)
      if (f.severed) {
        const stub = 0.28;
        for (let s = 0; s < f.strands; s++) {
          const off = (s - (f.strands - 1) / 2) * 3.8;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n1.x + dx * stub + nx * off, n1.y + dy * stub + ny * off);
          ctx.strokeStyle = "rgba(186, 205, 198, 0.24)";
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(n2.x, n2.y);
          ctx.lineTo(n2.x - dx * stub + nx * off, n2.y - dy * stub + ny * off);
          ctx.strokeStyle = "rgba(186, 205, 198, 0.24)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      continue;
    }

    // Sever link cleanly when cursor cuts inside it
    if (cutEnabled && pointer.active) {
      const hit = ptSegDist(pointer.x, pointer.y, n1.x, n1.y, n2.x, n2.y);
      if (hit.d < CUT_RADIUS * 0.56) {
        f.severed = true;
        f.severedAt = now;
        severedCount++;
        // Kick both nodes apart subtly for elastic snap feeling
        n1.vx -= (dx / len) * 2.2;
        n1.vy -= (dy / len) * 2.2;
        n2.vx += (dx / len) * 2.2;
        n2.vy += (dy / len) * 2.2;
        for (let sp = 0; sp < 3; sp++) {
          sparks.push({
            x: hit.mx,
            y: hit.my,
            vx: (Math.random() - 0.5) * 2.4,
            vy: (Math.random() - 0.5) * 2.4,
            life: 1
          });
        }
        continue;
      }
    }

    if (f.alpha < 1) f.alpha = Math.min(1, f.alpha + 0.045);

    // Draw curved metallic silver parallel fiber strands
    const cxMid = (n1.x + n2.x) * 0.5 + nx * f.curve * 0.35;
    const cyMid = (n1.y + n2.y) * 0.5 + ny * f.curve * 0.35;

    for (let s = 0; s < f.strands; s++) {
      const off = (s - (f.strands - 1) / 2) * 3.2;
      const isCenter = s === Math.floor(f.strands / 2);
      ctx.beginPath();
      ctx.moveTo(n1.x, n1.y);
      ctx.quadraticCurveTo(cxMid + nx * off, cyMid + ny * off, n2.x, n2.y);
      ctx.strokeStyle = isCenter
        ? `rgba(202, 218, 212, ${0.22 * f.alpha})`
        : `rgba(148, 168, 160, ${0.13 * f.alpha})`;
      ctx.lineWidth = isCenter ? 0.95 : 0.65;
      ctx.stroke();
    }
  }

  // Draw crisp metallic synaptic junction nodes
  for (const n of nodes) {
    if (n.glow > 0.15 || n.hub) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + (n.hub ? 5.5 : 3), 0, Math.PI * 2);
      ctx.fillStyle = n.glow > 0.35
        ? `rgba(52, 211, 153, ${0.18 * n.glow})`
        : `rgba(200, 216, 210, ${n.hub ? 0.1 : 0.08})`;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = n.glow > 0.45 ? "#6ee7b7" : (n.hub ? "#e2eae6" : "#97a8a1");
    ctx.fill();
  }

  // Draw continuously traveling Neuralink electrical impulses along intact fibers
  for (const p of pulses) {
    if (fibers.length === 0) break;
    const f = fibers[p.fi];
    if (!f || f.severed) {
      p.fi = Math.floor(Math.random() * fibers.length);
      p.t = p.dir > 0 ? 0 : 1;
      continue;
    }
    p.t += p.speed * p.dir;
    if (p.t > 1 || p.t < 0) {
      p.fi = Math.floor(Math.random() * fibers.length);
      p.dir = Math.random() < 0.5 ? 1 : -1;
      p.t = p.dir > 0 ? 0 : 1;
      continue;
    }
    const n1 = nodes[f.a], n2 = nodes[f.b];
    const dx = n2.x - n1.x, dy = n2.y - n1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const cxMid = (n1.x + n2.x) * 0.5 + nx * f.curve * 0.35;
    const cyMid = (n1.y + n2.y) * 0.5 + ny * f.curve * 0.35;
    const u = 1 - p.t;
    const px = u * u * n1.x + 2 * u * p.t * cxMid + p.t * p.t * n2.x;
    const py = u * u * n1.y + 2 * u * p.t * cyMid + p.t * p.t * n2.y;

    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = p.emerald ? "rgba(52, 211, 153, 0.24)" : "rgba(226, 238, 232, 0.20)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 1.7, 0, Math.PI * 2);
    ctx.fillStyle = p.emerald ? "rgba(110, 231, 183, 0.95)" : "rgba(244, 248, 246, 0.92)";
    ctx.fill();
  }

  // Draw crisp emerald cut sparks
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.life -= 0.045;
    if (s.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(110, 231, 183, ${s.life})`;
    ctx.fill();
  }

  // Update live telemetry HUD
  if (severedCount > 0) {
    hudStatus.textContent = `LINK_SEVERED // ${severedCount} DISCONNECTED`;
    hudContainer.classList.add("severed");
    synapseStat.textContent = `SYNAPSE_CUT (${severedCount})`;
  } else {
    hudStatus.textContent = "SYNAPSE_STABLE";
    hudContainer.classList.remove("severed");
    synapseStat.textContent = "SYS_ACTIVE";
  }

  rafId = requestAnimationFrame(tick);
}

resize();
if (rafId) cancelAnimationFrame(rafId);
rafId = requestAnimationFrame(tick);
