import { useEffect, useRef } from 'react';

interface FirefliesProps {
  enabled: boolean;
}

type FireflyState = 'roam' | 'approach' | 'cluster' | 'startle';

interface Point {
  x: number;
  y: number;
}

interface Firefly {
  x: number;
  y: number;
  theta: number;
  speed: number;
  cruiseSpeed: number;
  omega: number;
  freq1: number;
  freq2: number;
  phase1: number;
  phase2: number;
  pulseSpeed: number;
  pulsePhase: number;
  coreRadius: number;
  glowRadius: number;
  rgb: [number, number, number];
  state: FireflyState;
  fgMix: number; // 0 = behind content (back canvas), 1 = above content (front canvas)
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  wobblePhase: number;
  wobbleSpeed: number;
  startleTimer: number;
  startleDuration: number;
  startleCurl: number;
  trail: Point[];
}

const PALETTE: [number, number, number][] = [
  [242, 201, 76],  // #F2C94C
  [251, 227, 138], // #FBE38A
  [246, 213, 107], // #F6D56B
  [232, 185, 58],  // #E8B93A
];

const TRAIL_LENGTH = 9;
const EDGE_MARGIN = 110;
const STILL_JITTER_PX = 8;
const MOVE_STARTLE_PX = 14;
const STILL_DELAY_MS = 450;
const FIRST_RECRUIT_MS = 450;
const SECOND_RECRUIT_MS = 900;
const RECRUIT_INTERVAL_MS = 650;

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function wrapAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function createFirefly(width: number, height: number): Firefly {
  const x = rand(EDGE_MARGIN * 0.5, Math.max(EDGE_MARGIN * 0.5 + 1, width - EDGE_MARGIN * 0.5));
  const y = rand(EDGE_MARGIN * 0.5, Math.max(EDGE_MARGIN * 0.5 + 1, height - EDGE_MARGIN * 0.5));
  const cruiseSpeed = rand(26, 48);
  const rgb = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? PALETTE[0];

  return {
    x,
    y,
    theta: rand(-Math.PI, Math.PI),
    speed: cruiseSpeed,
    cruiseSpeed,
    omega: 0,
    freq1: rand(0.35, 0.72),
    freq2: rand(0.75, 1.35),
    phase1: rand(0, Math.PI * 2),
    phase2: rand(0, Math.PI * 2),
    pulseSpeed: rand(0.9, 1.7),
    pulsePhase: rand(0, Math.PI * 2),
    coreRadius: rand(1.3, 2.3),
    glowRadius: rand(10, 22),
    rgb,
    state: 'roam',
    fgMix: 0,
    orbitRadius: 24,
    orbitAngle: rand(0, Math.PI * 2),
    orbitSpeed: (Math.random() < 0.5 ? -1 : 1) * rand(0.45, 0.95),
    wobblePhase: rand(0, Math.PI * 2),
    wobbleSpeed: rand(1.1, 2.1),
    startleTimer: 0,
    startleDuration: 1,
    startleCurl: 0,
    trail: [{ x, y }],
  };
}

function drawFirefly(
  ctx: CanvasRenderingContext2D,
  f: Firefly,
  brightness: number,
  layerAlpha: number
) {
  if (layerAlpha <= 0.01) return;

  const [r, g, b] = f.rgb;

  // Subtle fading trail showing curved flight paths
  const trailLen = f.trail.length;
  if (trailLen > 1) {
    for (let i = 1; i < trailLen; i++) {
      const prev = f.trail[i - 1];
      const curr = f.trail[i];
      const ratio = i / (trailLen - 1);
      const alpha = ratio * ratio * 0.13 * brightness * layerAlpha;
      if (alpha <= 0.004) continue;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
      ctx.lineWidth = Math.max(0.5, f.coreRadius * 0.72 * ratio);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  // Soft multi-stop radial glow
  const glowR = f.glowRadius * (0.78 + 0.34 * brightness);
  const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glowR);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(0.58 * brightness * layerAlpha).toFixed(4)})`);
  grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${(0.24 * brightness * layerAlpha).toFixed(4)})`);
  grad.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, ${(0.06 * brightness * layerAlpha).toFixed(4)})`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(f.x, f.y, glowR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp luminous core
  const coreAlpha = Math.min(1, (0.45 + 0.55 * brightness) * layerAlpha);
  ctx.fillStyle = `rgba(255, 250, 224, ${coreAlpha.toFixed(4)})`;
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
  const outerR = 135 * breath;
  const outer = ctx.createRadialGradient(x, y, 0, x, y, outerR);
  outer.addColorStop(0, `rgba(246, 206, 130, ${(0.085 * intensity).toFixed(4)})`);
  outer.addColorStop(0.45, `rgba(246, 206, 130, ${(0.025 * intensity).toFixed(4)})`);
  outer.addColorStop(1, 'rgba(246, 206, 130, 0)');

  ctx.fillStyle = outer;
  ctx.beginPath();
  ctx.arc(x, y, outerR, 0, Math.PI * 2);
  ctx.fill();

  const innerR = 44 * breath;
  const inner = ctx.createRadialGradient(x, y, 0, x, y, innerR);
  inner.addColorStop(0, `rgba(253, 230, 138, ${(0.13 * intensity).toFixed(4)})`);
  inner.addColorStop(0.55, `rgba(246, 206, 130, ${(0.03 * intensity).toFixed(4)})`);
  inner.addColorStop(1, 'rgba(246, 206, 130, 0)');

  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.arc(x, y, innerR, 0, Math.PI * 2);
  ctx.fill();
}

export function Fireflies({ enabled }: FirefliesProps) {
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!enabled || !backCanvas || !frontCanvas) {
      if (backCanvas) {
        const ctx = backCanvas.getContext('2d');
        ctx?.clearRect(0, 0, backCanvas.width, backCanvas.height);
      }
      if (frontCanvas) {
        const ctx = frontCanvas.getContext('2d');
        ctx?.clearRect(0, 0, frontCanvas.width, frontCanvas.height);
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

      const targetCount = width >= 768 ? 20 : 11;
      if (fireflies.length === 0) {
        fireflies = Array.from({ length: targetCount }, () => createFirefly(width, height));
      } else {
        while (fireflies.length < targetCount) {
          fireflies.push(createFirefly(width, height));
        }
        if (fireflies.length > targetCount) {
          fireflies.length = targetCount;
        }
        for (const f of fireflies) {
          f.x = clamp(f.x, 8, Math.max(8, width - 8));
          f.y = clamp(f.y, 8, Math.max(8, height - 8));
        }
      }
    };

    resize();

    // Pointer & stillness tracking
    let pointerActive = false;
    let pointerType = 'mouse';
    let lastPointerX = width * 0.5;
    let lastPointerY = height * 0.5;
    let stillAnchorX = lastPointerX;
    let stillAnchorY = lastPointerY;
    let stillStartMs = 0;
    let recruitedCount = 0;
    let nextRecruitMs = FIRST_RECRUIT_MS;
    let lightIntensity = 0;
    let drawLightX = stillAnchorX;
    let drawLightY = stillAnchorY;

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
        f.startleDuration = rand(1.05, 1.5);
        f.startleTimer = f.startleDuration;
        f.speed = rand(130, 195);
        f.startleCurl = (Math.random() < 0.5 ? -1 : 1) * rand(2.0, 3.6);
      }
    };

    const hasActiveCluster = () =>
      fireflies.some((f) => f.state === 'cluster' || f.state === 'approach');

    const onPointerMove = (e: PointerEvent) => {
      pointerType = e.pointerType || 'mouse';
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      if (pointerType === 'touch') {
        return;
      }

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
        if (lightIntensity > 0.12 || hasActiveCluster()) {
          triggerStartle(stillAnchorX, stillAnchorY);
        } else {
          // Subtle curving deflection when sweeping past roaming fireflies
          for (const f of fireflies) {
            if (f.state !== 'roam') continue;
            const dx = f.x - e.clientX;
            const dy = f.y - e.clientY;
            const d = Math.hypot(dx, dy);
            if (d < 90 && d > 1) {
              const away = Math.atan2(dy, dx);
              const diff = wrapAngle(away - f.theta);
              f.theta += diff * 0.25;
              f.omega += (Math.random() < 0.5 ? -1 : 1) * 0.7;
              f.speed = Math.min(95, f.speed + 26);
            }
          }
        }

        stillAnchorX = e.clientX;
        stillAnchorY = e.clientY;
        stillStartMs = performance.now();
        recruitedCount = 0;
        nextRecruitMs = FIRST_RECRUIT_MS;
      } else if (distFromAnchor > STILL_JITTER_PX) {
        // Gentle anchor update without breaking stillness
        stillAnchorX = e.clientX;
        stillAnchorY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        triggerStartle(e.clientX, e.clientY, 160);
      }
    };

    const onPointerLeave = () => {
      if (lightIntensity > 0.12 || hasActiveCluster()) {
        triggerStartle(stillAnchorX, stillAnchorY);
      }
      pointerActive = false;
      recruitedCount = 0;
      nextRecruitMs = FIRST_RECRUIT_MS;
    };

    const recruitClosestFirefly = () => {
      const maxCluster = Math.min(16, fireflies.length);
      const currentCluster = fireflies.filter(
        (f) => f.state === 'cluster' || f.state === 'approach'
      ).length;
      if (currentCluster >= maxCluster) return;

      let closest: Firefly | null = null;
      let closestDist = Infinity;
      for (const f of fireflies) {
        if (f.state !== 'roam') continue;
        const d = Math.hypot(f.x - stillAnchorX, f.y - stillAnchorY);
        if (d < closestDist) {
          closestDist = d;
          closest = f;
        }
      }
      if (!closest) return;

      const slotIndex = currentCluster;
      const radiusFactor = slotIndex / Math.max(1, maxCluster - 1);
      closest.orbitRadius = 14 + Math.pow(radiusFactor, 0.85) * 48 + rand(-4, 6);
      closest.orbitAngle = rand(0, Math.PI * 2);
      closest.orbitSpeed = (Math.random() < 0.5 ? -1 : 1) * rand(0.45, 0.95);
      closest.state = 'approach';
      recruitedCount += 1;
    };

    let rafId = 0;
    let lastTs = performance.now();
    let elapsedSec = 0;
    let running = !document.hidden;

    const frame = (ts: number) => {
      if (!running) return;

      const rawDt = (ts - lastTs) / 1000;
      lastTs = ts;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      elapsedSec += dt;

      const isMouseStill =
        pointerActive && pointerType !== 'touch' && ts - stillStartMs >= STILL_DELAY_MS;

      if (isMouseStill) {
        drawLightX += (stillAnchorX - drawLightX) * Math.min(1, dt * 8);
        drawLightY += (stillAnchorY - drawLightY) * Math.min(1, dt * 8);
        lightIntensity = Math.min(1, lightIntensity + dt / 0.85);

        const stillMs = ts - stillStartMs;
        if (stillMs >= nextRecruitMs) {
          recruitClosestFirefly();
          if (recruitedCount <= 1) {
            nextRecruitMs = SECOND_RECRUIT_MS;
          } else {
            nextRecruitMs += RECRUIT_INTERVAL_MS;
          }
        }
      } else {
        lightIntensity = Math.max(0, lightIntensity - dt / 0.22);
      }

      // Clear both canvases
      backCtx.clearRect(0, 0, width, height);
      frontCtx.clearRect(0, 0, width, height);

      // Draw blurry dim warm cursor light on Front canvas only when still
      drawCursorLight(frontCtx, drawLightX, drawLightY, lightIntensity, elapsedSec);

      const centerX = width * 0.5;
      const centerY = height * 0.5;

      for (const f of fireflies) {
        if (f.state === 'roam') {
          const targetOmega =
            Math.sin(elapsedSec * f.freq1 + f.phase1) * 0.95 +
            Math.sin(elapsedSec * f.freq2 + f.phase2) * 0.55;
          f.omega += (targetOmega - f.omega) * Math.min(1, dt * 2.2);
          f.theta = wrapAngle(f.theta + f.omega * dt);

          // Soft inward steering near viewport edges so paths curve gracefully back on screen
          const nearEdge =
            f.x < EDGE_MARGIN ||
            f.x > width - EDGE_MARGIN ||
            f.y < EDGE_MARGIN ||
            f.y > height - EDGE_MARGIN;
          if (nearEdge) {
            const distLeft = f.x;
            const distRight = width - f.x;
            const distTop = f.y;
            const distBottom = height - f.y;
            const minEdge = Math.min(distLeft, distRight, distTop, distBottom);
            const strength = clamp(1 - minEdge / EDGE_MARGIN, 0, 1);
            const toCenter = Math.atan2(centerY - f.y, centerX - f.x);
            const delta = wrapAngle(toCenter - f.theta);
            f.theta = wrapAngle(f.theta + delta * (1.2 + strength * 2.6) * dt);
          }

          f.speed += (f.cruiseSpeed - f.speed) * Math.min(1, dt * 2.5);
          f.x += Math.cos(f.theta) * f.speed * dt;
          f.y += Math.sin(f.theta) * f.speed * dt;
          f.fgMix = Math.max(0, f.fgMix - dt * 3.5);
        } else if (f.state === 'approach') {
          f.orbitAngle += f.orbitSpeed * dt;
          const wobble = Math.sin(elapsedSec * f.wobbleSpeed + f.wobblePhase) * 4;
          const slotR = f.orbitRadius + wobble;
          const targetX = stillAnchorX + Math.cos(f.orbitAngle) * slotR;
          const targetY = stillAnchorY + Math.sin(f.orbitAngle) * slotR;

          const dx = targetX - f.x;
          const dy = targetY - f.y;
          const distToSlot = Math.hypot(dx, dy);
          const distToCursor = Math.hypot(stillAnchorX - f.x, stillAnchorY - f.y);

          // Add slight tangential offset so incoming flight always curves organically
          const tangentAngle = f.orbitAngle + (f.orbitSpeed >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
          const lead = Math.min(28, distToSlot * 0.35);
          const aimX = targetX + Math.cos(tangentAngle) * lead;
          const aimY = targetY + Math.sin(tangentAngle) * lead;
          const desired = Math.atan2(aimY - f.y, aimX - f.x);
          const angleDiff = wrapAngle(desired - f.theta);
          const maxTurn = 3.4 * dt;
          f.theta = wrapAngle(f.theta + clamp(angleDiff, -maxTurn, maxTurn));

          const desiredSpeed = clamp(52 + distToSlot * 0.48, 52, 138);
          f.speed += (desiredSpeed - f.speed) * Math.min(1, dt * 3.2);
          f.x += Math.cos(f.theta) * f.speed * dt;
          f.y += Math.sin(f.theta) * f.speed * dt;

          // Rise smoothly above content once close to the dim cursor light
          const fgTarget = distToCursor < 210 ? clamp(1 - (distToCursor - 90) / 120, 0, 1) : 0;
          f.fgMix += (fgTarget - f.fgMix) * Math.min(1, dt * 5);

          if (distToSlot < 26) {
            f.state = 'cluster';
          }
        } else if (f.state === 'cluster') {
          f.orbitAngle += f.orbitSpeed * dt;
          const wobble = Math.sin(elapsedSec * f.wobbleSpeed + f.wobblePhase) * 5;
          const slotR = f.orbitRadius + wobble;
          const targetX = stillAnchorX + Math.cos(f.orbitAngle) * slotR;
          const targetY = stillAnchorY + Math.sin(f.orbitAngle) * slotR;

          const prevX = f.x;
          const prevY = f.y;
          const spring = Math.min(1, dt * 3.8);
          f.x += (targetX - f.x) * spring;
          f.y += (targetY - f.y) * spring;
          const vx = (f.x - prevX) / dt;
          const vy = (f.y - prevY) / dt;
          if (Math.hypot(vx, vy) > 1) {
            f.theta = Math.atan2(vy, vx);
          }

          f.fgMix = Math.min(1, f.fgMix + dt * 4.5);
        } else {
          // startle: burst outward in a sweeping curved arc, diving behind content
          f.startleTimer -= dt;
          const lifeRatio = clamp(f.startleTimer / f.startleDuration, 0, 1);
          f.theta = wrapAngle(f.theta + f.startleCurl * lifeRatio * dt);
          f.speed += (f.cruiseSpeed - f.speed) * Math.min(1, dt * 2.1);
          f.x += Math.cos(f.theta) * f.speed * dt;
          f.y += Math.sin(f.theta) * f.speed * dt;
          f.fgMix = Math.max(0, f.fgMix - dt * 4.2);

          if (f.startleTimer <= 0) {
            f.state = 'roam';
          }
        }

        // Update fading flight trail
        f.trail.push({ x: f.x, y: f.y });
        if (f.trail.length > TRAIL_LENGTH) {
          f.trail.shift();
        }

        // Asymmetric warm bioluminescent pulse
        const wave = 0.5 + 0.5 * Math.sin(elapsedSec * f.pulseSpeed + f.pulsePhase);
        let brightness = 0.32 + 0.68 * Math.pow(wave, 2.1);
        if (f.state === 'cluster') {
          brightness = Math.max(0.55, brightness);
        } else if (f.state === 'startle') {
          brightness = Math.max(0.62, brightness);
        }

        drawFirefly(backCtx, f, brightness, 1 - f.fgMix);
        drawFirefly(frontCtx, f, brightness, f.fgMix);
      }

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

    if (running) {
      rafId = window.requestAnimationFrame(frame);
    }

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
  }, [enabled]);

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
