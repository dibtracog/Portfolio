import { useEffect, useRef } from 'react';

interface FirefliesProps {
  enabled: boolean;
  mode: 'stream' | 'ambient';
}

type FireflyKind = 'river' | 'roam';
type FireflyState = 'flow' | 'approach' | 'cluster' | 'startle';

interface Point {
  x: number;
  y: number;
}

interface Firefly {
  kind: FireflyKind;
  state: FireflyState;
  x: number;
  y: number;
  theta: number;
  speed: number;
  cruiseSpeed: number;
  omega: number;
  // River-stream coordinates
  riverT: number;
  riverSpeed: number;
  lane: number;
  lanePhase: number;
  laneFreq: number;
  // Roam oscillators
  freq1: number;
  freq2: number;
  phase1: number;
  phase2: number;
  // Visuals
  pulseSpeed: number;
  pulsePhase: number;
  coreRadius: number;
  glowRadius: number;
  rgb: [number, number, number];
  fgMix: number;
  // Cluster orbit
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  wobblePhase: number;
  wobbleSpeed: number;
  // Startle escape
  startleTimer: number;
  startleDuration: number;
  startleCurl: number;
  trail: Point[];
}

interface Filament {
  lane: number;
  freq: number;
  phase: number;
  amp: number;
  alpha: number;
  width: number;
  speed: number;
  foreground: boolean;
  tone: string;
}

const PALETTE: [number, number, number][] = [
  [245, 208, 97],  // #F5D061
  [253, 232, 148], // #FDE894
  [242, 198, 72],  // #F2C648
  [230, 178, 56],  // #E6B238
];

const TRAIL_LENGTH = 8;
const STILL_JITTER_PX = 8;
const MOVE_STARTLE_PX = 14;
const STILL_DELAY_MS = 450;
const FIRST_RECRUIT_MS = 420;
const RECRUIT_INTERVAL_MS = 380;
const EDGE_MARGIN = 96;

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function gauss(): number {
  return (Math.random() + Math.random() + Math.random() - 1.5) * 0.9;
}

function wrapAngle(a: number): number {
  let out = a;
  while (out > Math.PI) out -= Math.PI * 2;
  while (out < -Math.PI) out += Math.PI * 2;
  return out;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getRiverCurve(t: number, w: number, h: number) {
  const isPortrait = w < 900;
  const p0 = isPortrait ? { x: w * 0.14, y: -h * 0.06 } : { x: -w * 0.06, y: h * 0.74 };
  const p1 = isPortrait ? { x: w * 0.98, y: h * 0.28 } : { x: w * 0.24, y: h * 0.90 };
  const p2 = isPortrait ? { x: w * 0.04, y: h * 0.68 } : { x: w * 0.57, y: h * 0.16 };
  const p3 = isPortrait ? { x: w * 0.88, y: h * 1.06 } : { x: w * 1.06, y: h * 0.22 };

  const u = 1 - t;
  const x = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
  const y = u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y;

  const dx =
    3 * u * u * (p1.x - p0.x) +
    6 * u * t * (p2.x - p1.x) +
    3 * t * t * (p3.x - p2.x);
  const dy =
    3 * u * u * (p1.y - p0.y) +
    6 * u * t * (p2.y - p1.y) +
    3 * t * t * (p3.y - p2.y);
  const len = Math.hypot(dx, dy) || 1;
  return { x, y, tx: dx / len, ty: dy / len, nx: -dy / len, ny: dx / len };
}

function createFirefly(kind: FireflyKind, w: number, h: number): Firefly {
  const riverT = Math.random();
  const base = getRiverCurve(riverT, w, h);
  const laneSpread = w < 900 ? Math.min(82, w * 0.2) : clamp(w * 0.055, 65, 118);
  const lane = gauss() * laneSpread;

  const x = kind === 'river' ? base.x + base.nx * lane : rand(60, Math.max(61, w - 60));
  const y = kind === 'river' ? base.y + base.ny * lane : rand(60, Math.max(61, h - 60));
  const cruiseSpeed = rand(26, 46);
  const rgb = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? PALETTE[0];

  return {
    kind,
    state: 'flow',
    x,
    y,
    theta: kind === 'river' ? Math.atan2(base.ty, base.tx) : rand(-Math.PI, Math.PI),
    speed: cruiseSpeed,
    cruiseSpeed,
    omega: 0,
    riverT,
    riverSpeed: rand(0.022, 0.052),
    lane,
    lanePhase: rand(0, Math.PI * 2),
    laneFreq: rand(1.4, 2.8),
    freq1: rand(0.35, 0.72),
    freq2: rand(0.75, 1.35),
    phase1: rand(0, Math.PI * 2),
    phase2: rand(0, Math.PI * 2),
    pulseSpeed: rand(0.95, 1.85),
    pulsePhase: rand(0, Math.PI * 2),
    coreRadius: kind === 'river' ? 0.9 + Math.pow(Math.random(), 2) * 1.9 : rand(1.3, 2.2),
    glowRadius: kind === 'river' ? rand(8, 19) : rand(11, 22),
    rgb,
    fgMix: 0,
    orbitRadius: 24,
    orbitAngle: rand(0, Math.PI * 2),
    orbitSpeed: (Math.random() < 0.5 ? -1 : 1) * rand(0.55, 1.15),
    wobblePhase: rand(0, Math.PI * 2),
    wobbleSpeed: rand(1.2, 2.3),
    startleTimer: 0,
    startleDuration: 1,
    startleCurl: 0,
    trail: [{ x, y }],
  };
}

function createFilaments(w: number): Filament[] {
  const spread = w < 900 ? 110 : 185;
  const count = w < 900 ? 18 : 26;
  return Array.from({ length: count }, (_, i) => {
    const foreground = i >= count - 6;
    return {
      lane: (i / Math.max(1, count - 1) - 0.5) * spread,
      freq: rand(2.0, 4.2),
      phase: rand(0, Math.PI * 2),
      amp: rand(12, 32),
      alpha: foreground ? rand(0.025, 0.048) : rand(0.032, 0.088),
      width: foreground ? rand(0.7, 1.2) : rand(0.7, 2.1),
      speed: rand(0.18, 0.42),
      foreground,
      tone: Math.random() > 0.32 ? '245, 208, 97' : '226, 170, 52',
    };
  });
}

function drawFirefly(
  ctx: CanvasRenderingContext2D,
  f: Firefly,
  brightness: number,
  layerAlpha: number
) {
  if (layerAlpha <= 0.01) return;
  const [r, g, b] = f.rgb;

  // Delicate curved motion trail
  const len = f.trail.length;
  if (len > 1) {
    for (let i = 1; i < len; i++) {
      const prev = f.trail[i - 1];
      const curr = f.trail[i];
      if (Math.hypot(curr.x - prev.x, curr.y - prev.y) > 48) continue;
      const ratio = i / (len - 1);
      const alpha = ratio * ratio * 0.16 * brightness * layerAlpha;
      if (alpha <= 0.004) continue;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
      ctx.lineWidth = Math.max(0.55, f.coreRadius * 0.72 * ratio);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  const glowR = f.glowRadius * (0.76 + 0.36 * brightness);
  const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glowR);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(0.64 * brightness * layerAlpha).toFixed(4)})`);
  grad.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${(0.24 * brightness * layerAlpha).toFixed(4)})`);
  grad.addColorStop(0.68, `rgba(218, 158, 38, ${(0.06 * brightness * layerAlpha).toFixed(4)})`);
  grad.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(f.x, f.y, glowR, 0, Math.PI * 2);
  ctx.fill();

  const coreAlpha = Math.min(1, (0.48 + 0.52 * brightness) * layerAlpha);
  ctx.fillStyle = `rgba(255, 250, 226, ${coreAlpha.toFixed(4)})`;
  ctx.beginPath();
  ctx.arc(f.x, f.y, f.coreRadius * (0.85 + 0.25 * brightness), 0, Math.PI * 2);
  ctx.fill();
}

function drawCursorLight(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  intensity: number,
  elapsedSec: number
) {
  if (intensity <= 0.01) return;
  const breath = 1 + Math.sin(elapsedSec * 1.45) * 0.06;

  const outerR = 148 * breath;
  const outer = ctx.createRadialGradient(x, y, 0, x, y, outerR);
  outer.addColorStop(0, `rgba(248, 214, 114, ${(0.125 * intensity).toFixed(4)})`);
  outer.addColorStop(0.45, `rgba(242, 198, 72, ${(0.042 * intensity).toFixed(4)})`);
  outer.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = outer;
  ctx.beginPath();
  ctx.arc(x, y, outerR, 0, Math.PI * 2);
  ctx.fill();

  const innerR = 46 * breath;
  const inner = ctx.createRadialGradient(x, y, 0, x, y, innerR);
  inner.addColorStop(0, `rgba(255, 238, 168, ${(0.2 * intensity).toFixed(4)})`);
  inner.addColorStop(0.55, `rgba(245, 208, 97, ${(0.05 * intensity).toFixed(4)})`);
  inner.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.arc(x, y, innerR, 0, Math.PI * 2);
  ctx.fill();
}

function drawFilaments(
  ctx: CanvasRenderingContext2D,
  filaments: Filament[],
  foregroundPass: boolean,
  w: number,
  h: number,
  elapsedSec: number
) {
  const steps = w < 900 ? 64 : 96;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  if (!foregroundPass) {
    // Soft atmospheric glow ribbon behind fireflies
    const glowSteps = 44;
    for (let i = 0; i <= glowSteps; i++) {
      const t = i / glowSteps;
      const p = getRiverCurve(t, w, h);
      const r = (w < 900 ? 90 : 140) + Math.sin(t * Math.PI * 2.1 + elapsedSec * 0.25) * 20;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, 'rgba(242, 198, 72, 0.022)');
      g.addColorStop(0.55, 'rgba(218, 162, 42, 0.008)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (const fl of filaments) {
    if (fl.foreground !== foregroundPass) continue;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = getRiverCurve(t, w, h);
      const pinch = 0.65 + 0.55 * Math.sin(t * Math.PI);
      const wave = Math.sin(t * Math.PI * fl.freq + fl.phase - elapsedSec * fl.speed) * fl.amp;
      const off = fl.lane * pinch + wave;
      const x = p.x + p.nx * off;
      const y = p.y + p.ny * off;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${fl.tone}, ${fl.alpha.toFixed(4)})`;
    ctx.lineWidth = fl.width;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  ctx.restore();
}

export function Fireflies({ enabled, mode }: FirefliesProps) {
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!enabled || !backCanvas || !frontCanvas) {
      if (backCanvas) {
        const c = backCanvas.getContext('2d');
        c?.clearRect(0, 0, backCanvas.width, backCanvas.height);
      }
      if (frontCanvas) {
        const c = frontCanvas.getContext('2d');
        c?.clearRect(0, 0, frontCanvas.width, frontCanvas.height);
      }
      return;
    }

    const backCtx = backCanvas.getContext('2d');
    const frontCtx = frontCanvas.getContext('2d');
    if (!backCtx || !frontCtx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let fireflies: Firefly[] = [];
    let filaments: Filament[] = [];

    const populate = () => {
      fireflies = [];
      if (mode === 'stream') {
        const riverCount = width >= 900 ? 185 : 85;
        const roamCount = width >= 900 ? 22 : 10;
        for (let i = 0; i < riverCount; i++) fireflies.push(createFirefly('river', width, height));
        for (let i = 0; i < roamCount; i++) fireflies.push(createFirefly('roam', width, height));
        filaments = createFilaments(width);
      } else {
        const roamCount = width >= 900 ? 20 : 10;
        for (let i = 0; i < roamCount; i++) fireflies.push(createFirefly('roam', width, height));
        filaments = [];
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (const canvas of [backCanvas, frontCanvas]) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (fireflies.length === 0) {
        populate();
      } else if (mode === 'stream') {
        filaments = createFilaments(width);
      }
    };

    resize();

    let pointerActive = false;
    let pointerType = 'mouse';
    let stillAnchorX = width * 0.5;
    let stillAnchorY = height * 0.5;
    let drawLightX = stillAnchorX;
    let drawLightY = stillAnchorY;
    let stillStartMs = 0;
    let recruitedCount = 0;
    let nextRecruitMs = FIRST_RECRUIT_MS;
    let lightIntensity = 0;

    const maxCluster = () => (mode === 'stream' ? Math.min(32, fireflies.length) : Math.min(14, fireflies.length));

    const hasActiveCluster = () =>
      fireflies.some((f) => f.state === 'cluster' || f.state === 'approach');

    const triggerStartle = (originX: number, originY: number, radiusOnly?: number) => {
      for (const f of fireflies) {
        const dx = f.x - originX;
        const dy = f.y - originY;
        const dist = Math.hypot(dx, dy);

        const isClusterMember = f.state === 'cluster' || f.state === 'approach';
        const isInRadius = radiusOnly !== undefined && dist <= radiusOnly;
        if (!isClusterMember && !isInRadius) continue;

        const outAngle = dist > 1 ? Math.atan2(dy, dx) : rand(-Math.PI, Math.PI);
        f.theta = outAngle + rand(-0.55, 0.55);
        f.state = 'startle';
        f.startleDuration = rand(0.95, 1.45);
        f.startleTimer = f.startleDuration;
        f.speed = rand(140, 210);
        f.startleCurl = (Math.random() < 0.5 ? -1 : 1) * rand(2.1, 3.6);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerType = e.pointerType || 'mouse';
      if (pointerType === 'touch') return;

      if (!pointerActive) {
        pointerActive = true;
        stillAnchorX = e.clientX;
        stillAnchorY = e.clientY;
        drawLightX = e.clientX;
        drawLightY = e.clientY;
        stillStartMs = performance.now();
        recruitedCount = 0;
        nextRecruitMs = FIRST_RECRUIT_MS;
        return;
      }

      const distFromAnchor = Math.hypot(e.clientX - stillAnchorX, e.clientY - stillAnchorY);
      if (distFromAnchor > MOVE_STARTLE_PX) {
        if (lightIntensity > 0.1 || hasActiveCluster()) {
          triggerStartle(stillAnchorX, stillAnchorY);
        }
        stillAnchorX = e.clientX;
        stillAnchorY = e.clientY;
        stillStartMs = performance.now();
        recruitedCount = 0;
        nextRecruitMs = FIRST_RECRUIT_MS;
      } else if (distFromAnchor > STILL_JITTER_PX) {
        stillAnchorX = e.clientX;
        stillAnchorY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        triggerStartle(e.clientX, e.clientY, 150);
      }
    };

    const onPointerLeave = () => {
      if (lightIntensity > 0.1 || hasActiveCluster()) {
        triggerStartle(stillAnchorX, stillAnchorY);
      }
      pointerActive = false;
      recruitedCount = 0;
      nextRecruitMs = FIRST_RECRUIT_MS;
    };

    const recruitClosestFirefly = () => {
      const cap = maxCluster();
      const activeCount = fireflies.filter(
        (f) => f.state === 'cluster' || f.state === 'approach'
      ).length;
      if (activeCount >= cap) return;

      let closest: Firefly | null = null;
      let closestDist = Infinity;
      for (const f of fireflies) {
        if (f.state !== 'flow') continue;
        const d = Math.hypot(f.x - stillAnchorX, f.y - stillAnchorY);
        if (d < closestDist) {
          closestDist = d;
          closest = f;
        }
      }
      if (!closest) return;

      const factor = activeCount / Math.max(1, cap - 1);
      closest.orbitRadius = 12 + Math.pow(factor, 0.8) * 62 + rand(-5, 7);
      closest.orbitAngle = rand(0, Math.PI * 2);
      closest.orbitSpeed = (Math.random() < 0.5 ? -1 : 1) * rand(0.55, 1.15);
      closest.state = 'approach';
      recruitedCount += 1;
    };

    let rafId = 0;
    let lastTs = performance.now();
    let elapsedSec = 0;
    let running = !document.hidden;

    const frame = (ts: number) => {
      if (!running) return;
      const dt = clamp((ts - lastTs) / 1000, 0.001, 0.05);
      lastTs = ts;
      elapsedSec += dt;

      const isMouseStill =
        pointerActive && pointerType !== 'touch' && ts - stillStartMs >= STILL_DELAY_MS;

      if (isMouseStill) {
        drawLightX += (stillAnchorX - drawLightX) * Math.min(1, dt * 8);
        drawLightY += (stillAnchorY - drawLightY) * Math.min(1, dt * 8);
        lightIntensity = Math.min(1, lightIntensity + dt / 0.78);

        if (ts - stillStartMs >= nextRecruitMs) {
          recruitClosestFirefly();
          nextRecruitMs += recruitedCount <= 1 ? 360 : RECRUIT_INTERVAL_MS;
        }
      } else {
        lightIntensity = Math.max(0, lightIntensity - dt / 0.2);
      }

      backCtx.clearRect(0, 0, width, height);
      frontCtx.clearRect(0, 0, width, height);

      if (mode === 'stream') {
        drawFilaments(backCtx, filaments, false, width, height, elapsedSec);
      }

      backCtx.save();
      backCtx.globalCompositeOperation = 'lighter';
      frontCtx.save();
      frontCtx.globalCompositeOperation = 'lighter';

      // Subtle foreground silk wisps weaving across display typography
      if (mode === 'stream') {
        frontCtx.restore();
        drawFilaments(frontCtx, filaments, true, width, height, elapsedSec);
        frontCtx.save();
        frontCtx.globalCompositeOperation = 'lighter';
      }

      // Blurry dim warm cursor light (Front canvas only)
      drawCursorLight(frontCtx, drawLightX, drawLightY, lightIntensity, elapsedSec);

      const centerX = width * 0.5;
      const centerY = height * 0.5;

      for (const f of fireflies) {
        if (f.state === 'flow') {
          if (f.kind === 'river' && mode === 'stream') {
            f.riverT += f.riverSpeed * dt;
            if (f.riverT > 1.03) {
              f.riverT -= 1.06;
              f.trail = [];
            }
            const p = getRiverCurve(clamp(f.riverT, 0, 1), width, height);
            const pinch = 0.65 + 0.55 * Math.sin(clamp(f.riverT, 0, 1) * Math.PI);
            const wave = Math.sin(elapsedSec * f.laneFreq + f.lanePhase) * 18;
            const targetX = p.x + p.nx * (f.lane * pinch + wave);
            const targetY = p.y + p.ny * (f.lane * pinch + wave);
            f.x += (targetX - f.x) * Math.min(1, dt * 4.2);
            f.y += (targetY - f.y) * Math.min(1, dt * 4.2);
            f.theta = Math.atan2(p.ty, p.tx);
            f.fgMix = Math.max(0, f.fgMix - dt * 3.5);
          } else {
            const targetOmega =
              Math.sin(elapsedSec * f.freq1 + f.phase1) * 0.95 +
              Math.sin(elapsedSec * f.freq2 + f.phase2) * 0.55;
            f.omega += (targetOmega - f.omega) * Math.min(1, dt * 2.2);
            f.theta = wrapAngle(f.theta + f.omega * dt);

            if (
              f.x < EDGE_MARGIN ||
              f.x > width - EDGE_MARGIN ||
              f.y < EDGE_MARGIN ||
              f.y > height - EDGE_MARGIN
            ) {
              const minEdge = Math.min(f.x, width - f.x, f.y, height - f.y);
              const strength = clamp(1 - minEdge / EDGE_MARGIN, 0, 1);
              const toCenter = Math.atan2(centerY - f.y, centerX - f.x);
              f.theta = wrapAngle(f.theta + wrapAngle(toCenter - f.theta) * (1.2 + strength * 2.4) * dt);
            }

            f.speed += (f.cruiseSpeed - f.speed) * Math.min(1, dt * 2.4);
            f.x += Math.cos(f.theta) * f.speed * dt;
            f.y += Math.sin(f.theta) * f.speed * dt;
            f.fgMix = Math.max(0, f.fgMix - dt * 3.5);
          }
        } else if (f.state === 'approach') {
          f.orbitAngle += f.orbitSpeed * dt;
          const wobble = Math.sin(elapsedSec * f.wobbleSpeed + f.wobblePhase) * 4;
          const slotR = f.orbitRadius + wobble;
          const tx = stillAnchorX + Math.cos(f.orbitAngle) * slotR;
          const ty = stillAnchorY + Math.sin(f.orbitAngle) * slotR;
          const distToSlot = Math.hypot(tx - f.x, ty - f.y);
          const distToCursor = Math.hypot(stillAnchorX - f.x, stillAnchorY - f.y);

          const tangent = f.orbitAngle + (f.orbitSpeed >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
          const lead = Math.min(34, distToSlot * 0.36);
          const aimX = tx + Math.cos(tangent) * lead;
          const aimY = ty + Math.sin(tangent) * lead;
          const desired = Math.atan2(aimY - f.y, aimX - f.x);
          f.theta = wrapAngle(f.theta + clamp(wrapAngle(desired - f.theta), -3.8 * dt, 3.8 * dt));

          const desiredSpeed = clamp(65 + distToSlot * 0.62, 65, 195);
          f.speed += (desiredSpeed - f.speed) * Math.min(1, dt * 3.8);
          f.x += Math.cos(f.theta) * f.speed * dt;
          f.y += Math.sin(f.theta) * f.speed * dt;

          const fgTarget = distToCursor < 240 ? clamp(1 - (distToCursor - 95) / 145, 0, 1) : 0;
          f.fgMix += (fgTarget - f.fgMix) * Math.min(1, dt * 5.2);

          if (distToSlot < 28) {
            f.state = 'cluster';
          }
        } else if (f.state === 'cluster') {
          f.orbitAngle += f.orbitSpeed * dt;
          const wobble = Math.sin(elapsedSec * f.wobbleSpeed + f.wobblePhase) * 5;
          const slotR = f.orbitRadius + wobble;
          const tx = stillAnchorX + Math.cos(f.orbitAngle) * slotR;
          const ty = stillAnchorY + Math.sin(f.orbitAngle) * slotR;

          const prevX = f.x;
          const prevY = f.y;
          f.x += (tx - f.x) * Math.min(1, dt * 4.2);
          f.y += (ty - f.y) * Math.min(1, dt * 4.2);
          if (Math.hypot(f.x - prevX, f.y - prevY) > 0.2) {
            f.theta = Math.atan2(f.y - prevY, f.x - prevX);
          }
          f.fgMix = Math.min(1, f.fgMix + dt * 4.8);
        } else {
          // startle: burst outward in sweeping curved arcs
          f.startleTimer -= dt;
          const life = clamp(f.startleTimer / f.startleDuration, 0, 1);
          f.theta = wrapAngle(f.theta + f.startleCurl * life * dt);
          f.speed += (f.cruiseSpeed - f.speed) * Math.min(1, dt * 2.2);
          f.x += Math.cos(f.theta) * f.speed * dt;
          f.y += Math.sin(f.theta) * f.speed * dt;
          f.fgMix = Math.max(0, f.fgMix - dt * 4.4);

          if (f.startleTimer <= 0) {
            f.state = 'flow';
          }
        }

        f.trail.push({ x: f.x, y: f.y });
        if (f.trail.length > TRAIL_LENGTH) f.trail.shift();

        const wave = 0.5 + 0.5 * Math.sin(elapsedSec * f.pulseSpeed + f.pulsePhase);
        let brightness = 0.34 + 0.66 * Math.pow(wave, 2.0);
        if (f.state === 'cluster') brightness = Math.max(0.6, brightness);
        else if (f.state === 'startle') brightness = Math.max(0.65, brightness);

        drawFirefly(backCtx, f, brightness, 1 - f.fgMix);
        drawFirefly(frontCtx, f, brightness, f.fgMix);
      }

      backCtx.restore();
      frontCtx.restore();

      rafId = window.requestAnimationFrame(frame);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(frame);
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (running) rafId = window.requestAnimationFrame(frame);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      backCtx.clearRect(0, 0, width, height);
      frontCtx.clearRect(0, 0, width, height);
    };
  }, [enabled, mode]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={backCanvasRef}
        aria-hidden="true"
        data-fireflies-layer="back"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <canvas
        ref={frontCanvasRef}
        aria-hidden="true"
        data-fireflies-layer="front"
        className="pointer-events-none fixed inset-0 z-40"
      />
    </>
  );
}
