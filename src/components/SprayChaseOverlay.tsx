import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface SprayChaseOverlayProps {
  enabled: boolean;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function clamp01(v: number) {
  return clamp(v, 0, 1);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * clamp01(t);
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number) {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function unwrapAngle(angle: number, reference: number) {
  let a = angle;
  while (a - reference > 180) a -= 360;
  while (a - reference < -180) a += 360;
  return a;
}

interface RoachPoint {
  xVw: number;
  yVh: number;
  opacity: number;
}

function getRoachPoint(p: number): RoachPoint {
  if (p < 0.2) {
    const t = p / 0.2;
    return {
      xVw: lerp(95.5, 89, easeOutCubic(t)),
      yVh: lerp(75, 51, t) + Math.sin(t * Math.PI * 2) * 1.0,
      opacity: 1,
    };
  }
  if (p < 0.3) {
    const t = (p - 0.2) / 0.1;
    return {
      xVw: lerp(89, 90.5, smoothstep(0, 1, t)),
      yVh: lerp(51, 53.5, smoothstep(0, 1, t)) - Math.sin(t * Math.PI) * 1.1,
      opacity: 1,
    };
  }
  if (p < 0.7) {
    const t = (p - 0.3) / 0.4;
    return {
      xVw: lerp(90.5, 89, t) + Math.sin(t * Math.PI * 3) * 3.6,
      yVh: lerp(53.5, 76.5, t),
      opacity: 1,
    };
  }
  const t = (p - 0.7) / 0.3;
  const accel = 0.5 * t + 0.5 * t * t;
  return {
    xVw: lerp(89, 111, accel),
    yVh: lerp(76.5, 84, t) - Math.sin(t * Math.PI) * 2.4,
    opacity: t > 0.65 ? lerp(1, 0, (t - 0.65) / 0.35) : 1,
  };
}

function getRoachTangentAngle(p: number, vw: number, vh: number): number {
  const eps = 0.003;
  const p0 = clamp01(p - eps);
  const p1 = clamp01(p + eps);
  const a = getRoachPoint(p0);
  const b = getRoachPoint(p1);
  const dx = ((b.xVw - a.xVw) / 100) * vw;
  const dy = ((b.yVh - a.yVh) / 100) * vh;
  if (Math.hypot(dx, dy) < 1e-4) return -30;
  return (Math.atan2(dx, -dy) * 180) / Math.PI;
}

function getRoachAngle(p: number, vw: number, vh: number): number {
  if (p < 0.2) {
    return getRoachTangentAngle(p, vw, vh);
  }
  if (p < 0.3) {
    const startAngle = getRoachTangentAngle(0.197, vw, vh);
    const endAngle = unwrapAngle(getRoachTangentAngle(0.305, vw, vh), 140);
    const t = smoothstep(0.2, 0.3, p);
    return lerp(startAngle, endAngle, t);
  }
  if (p < 0.7) {
    return unwrapAngle(getRoachTangentAngle(p, vw, vh), 175);
  }
  const endZig = unwrapAngle(getRoachTangentAngle(0.695, vw, vh), 175);
  const boltAngle = unwrapAngle(getRoachTangentAngle(Math.max(0.705, p), vw, vh), 120);
  const blend = smoothstep(0.7, 0.76, p);
  return lerp(endZig, boltAngle, blend);
}

function getContinuousGaitPhase(p: number): number {
  const slowFreq = 42;
  const fastFreq = 155;
  if (p <= 0.2) {
    return p * slowFreq;
  }
  const p20 = 0.2 * slowFreq;
  if (p <= 0.3) {
    const dt = p - 0.2;
    const accel = (fastFreq - slowFreq) / 0.1;
    return p20 + slowFreq * dt + 0.5 * accel * dt * dt;
  }
  const p30 = p20 + 0.5 * (slowFreq + fastFreq) * 0.1;
  return p30 + (p - 0.3) * fastFreq;
}

function computeAimAngle(
  canX: number,
  canY: number,
  targetX: number,
  targetY: number,
  canWidthPx: number,
  facingLeft = false,
  minAngle = 14,
  maxAngle = 62
): number {
  const scale = canWidthPx / 110;
  const ox = (facingLeft ? -9 : 9) * scale;
  const oy = -62 * scale;
  let theta = facingLeft ? -25 : 36;
  for (let i = 0; i < 2; i += 1) {
    const rad = (theta * Math.PI) / 180;
    const nozzleX = canX + ox * Math.cos(rad) - oy * Math.sin(rad);
    const nozzleY = canY + ox * Math.sin(rad) + oy * Math.cos(rad);
    const dx = targetX - nozzleX;
    const dy = targetY - nozzleY;
    const raw = facingLeft
      ? (Math.atan2(-dy, -dx) * 180) / Math.PI
      : (Math.atan2(dy, dx) * 180) / Math.PI;
    theta = clamp(raw, minAngle, maxAngle);
  }
  return theta;
}

interface ManualRoachState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  gaitPhase: number;
  scared: boolean;
  directHit: boolean;
}

export function SprayChaseOverlay({ enabled }: SprayChaseOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    vw: typeof window !== 'undefined' ? window.innerWidth : 1280,
    vh: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));

  // Manual drag state
  const [isDragging, setIsDragging] = useState(false);
  const [manualCanPos, setManualCanPos] = useState<{ x: number; y: number } | null>(null);
  const [manualRoach, setManualRoach] = useState<ManualRoachState | null>(null);

  const rafRef = useRef<number | null>(null);
  const autoRafRef = useRef<number | null>(null);
  const lastScrollYRef = useRef<number>(typeof window !== 'undefined' ? window.scrollY : 0);

  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const dragPosRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);
  const roachPhysRef = useRef<ManualRoachState | null>(null);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  useEffect(() => {
    dragPosRef.current = manualCanPos;
  }, [manualCanPos]);

  useEffect(() => {
    if (!enabled) return;

    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const curY = window.scrollY;
      if (Math.abs(curY - lastScrollYRef.current) > 3 && !isDraggingRef.current) {
        setManualCanPos(null);
        setManualRoach(null);
        roachPhysRef.current = null;
      }
      lastScrollYRef.current = curY;

      const next = clamp01(curY / maxScroll);
      setProgress(next);
      setViewport({ vw: window.innerWidth, vh: window.innerHeight });
      rafRef.current = null;
    };

    const onScrollOrResize = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  useEffect(() => {
    if (!autoPlaying) return;
    const stopAuto = () => {
      if (autoRafRef.current !== null) {
        window.cancelAnimationFrame(autoRafRef.current);
        autoRafRef.current = null;
      }
      setAutoPlaying(false);
    };
    window.addEventListener('wheel', stopAuto, { passive: true });
    window.addEventListener('touchstart', stopAuto, { passive: true });
    return () => {
      window.removeEventListener('wheel', stopAuto);
      window.removeEventListener('touchstart', stopAuto);
    };
  }, [autoPlaying]);

  // Real-time cockroach physics loop while in manual drag mode
  useEffect(() => {
    if (!enabled || !manualCanPos) return;

    let simRaf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const phys = roachPhysRef.current;
      const can = dragPosRef.current;
      if (phys && can) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const dx = phys.x - can.x;
        const dy = phys.y - can.y;
        const dist = Math.hypot(dx, dy);

        const sprayingNow = isDraggingRef.current;
        const directHit = sprayingNow && dist < 88;
        const scared = sprayingNow && dist < 210;

        if (scared) {
          const nx = dist > 1 ? dx / dist : Math.cos(now * 0.01);
          const ny = dist > 1 ? dy / dist : Math.sin(now * 0.01);
          // Perpendicular dodge weave so it scurries organically
          const wiggle = Math.sin(now * 0.012) * 0.45;
          const dirX = nx - ny * wiggle;
          const dirY = ny + nx * wiggle;
          const speed = directHit ? 250 : 185;
          phys.vx = lerp(phys.vx, dirX * speed, Math.min(1, dt * 10));
          phys.vy = lerp(phys.vy, dirY * speed, Math.min(1, dt * 10));
        } else {
          const damp = Math.exp(-6 * dt);
          phys.vx *= damp;
          phys.vy *= damp;
        }

        phys.x += phys.vx * dt;
        phys.y += phys.vy * dt;

        // Keep cockroach inside viewport bounds
        const minX = 42;
        const maxX = vw - 42;
        const minY = 86;
        const maxY = vh - 52;
        if (phys.x < minX) {
          phys.x = minX;
          phys.vx = Math.abs(phys.vx) * 0.7;
        } else if (phys.x > maxX) {
          phys.x = maxX;
          phys.vx = -Math.abs(phys.vx) * 0.7;
        }
        if (phys.y < minY) {
          phys.y = minY;
          phys.vy = Math.abs(phys.vy) * 0.7;
        } else if (phys.y > maxY) {
          phys.y = maxY;
          phys.vy = -Math.abs(phys.vy) * 0.7;
        }

        const speedMag = Math.hypot(phys.vx, phys.vy);
        if (speedMag > 12) {
          const targetAngle = (Math.atan2(phys.vx, -phys.vy) * 180) / Math.PI;
          const unwrapped = unwrapAngle(targetAngle, phys.angle);
          phys.angle = lerp(phys.angle, unwrapped, Math.min(1, dt * 14));
          phys.gaitPhase += (speedMag * 0.095 + (directHit ? 12 : 4)) * dt;
        } else if (directHit) {
          phys.gaitPhase += 28 * dt;
        }

        phys.scared = scared;
        phys.directHit = directHit;
        setManualRoach({ ...phys });
      }

      simRaf = window.requestAnimationFrame(tick);
    };

    simRaf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(simRaf);
  }, [enabled, manualCanPos !== null]);

  const triggerAutoDemo = () => {
    if (autoRafRef.current !== null) {
      window.cancelAnimationFrame(autoRafRef.current);
    }
    setIsDragging(false);
    setManualCanPos(null);
    setManualRoach(null);
    roachPhysRef.current = null;

    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    lastScrollYRef.current = 0;
    setAutoPlaying(true);

    const duration = 5000;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = clamp01((now - startTime) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const nextTop = eased * maxScroll;
      lastScrollYRef.current = nextTop;
      window.scrollTo({ top: nextTop, behavior: 'instant' as ScrollBehavior });
      if (t < 1) {
        autoRafRef.current = window.requestAnimationFrame(step);
      } else {
        setAutoPlaying(false);
        autoRafRef.current = null;
      }
    };
    autoRafRef.current = window.requestAnimationFrame(step);
  };

  if (!enabled) return null;

  const { vw, vh } = viewport;
  const isMobile = vw <= 640;
  const canWidthPx = isMobile
    ? clamp(vw * 0.165, 64, 82)
    : clamp(vw * 0.082, 88, 128);

  // Scroll-driven positions (baseline)
  const roachPt = getRoachPoint(progress);
  const scrollRoachX = (roachPt.xVw / 100) * vw;
  const scrollRoachY = (roachPt.yVh / 100) * vh;
  const scrollRoachAngle = getRoachAngle(progress, vw, vh);
  const scrollRoachOpacity = roachPt.opacity;

  const chaseOffsetX = isMobile ? clamp(vw * 0.19, 68, 96) : clamp(vw * 0.135, 96, 170);
  const chaseOffsetY = isMobile ? clamp(vh * 0.11, 66, 94) : clamp(vh * 0.145, 76, 125);

  const getChaseCanPos = (p: number) => {
    const r = getRoachPoint(p);
    const rx = (r.xVw / 100) * vw;
    const ry = (r.yVh / 100) * vh;
    const cx = clamp(rx - chaseOffsetX, canWidthPx * 0.65, vw - canWidthPx * 1.45);
    const cy = clamp(ry - chaseOffsetY, 82, vh - 92);
    return { x: cx, y: cy, rx, ry };
  };

  const scrollSpraying = progress >= 0.17 && progress <= 0.7;
  const scrollSprayIntensity = scrollSpraying
    ? Math.sin(((progress - 0.17) / 0.53) * Math.PI)
    : 0;

  let scrollCanX: number;
  let scrollCanY: number;
  let scrollCanRotate: number;
  let scrollCanOpacity: number;

  if (progress < 0.18) {
    const t = progress / 0.18;
    const ready = getChaseCanPos(0.18);
    const readyAngle = computeAimAngle(ready.x, ready.y, ready.rx, ready.ry, canWidthPx);
    const startX = isMobile ? vw - 44 : Math.min(vw * 0.93, vw - 58);
    const startY = isMobile ? clamp(vh * 0.16, 98, 134) : clamp(vh * 0.25, 118, vh * 0.34);
    const eased = easeOutCubic(t);
    scrollCanX = lerp(startX, ready.x, eased);
    scrollCanY = lerp(startY, ready.y, eased);
    scrollCanRotate = lerp(12, readyAngle, smoothstep(0.15, 1, t));
    scrollCanOpacity = 1;
  } else if (progress <= 0.72) {
    const pos = getChaseCanPos(progress);
    const recoil = scrollSprayIntensity * Math.sin(progress * 90) * 2.5;
    scrollCanX = pos.x - recoil * 0.6;
    scrollCanY = pos.y + recoil * 0.4;
    scrollCanRotate = computeAimAngle(scrollCanX, scrollCanY, pos.rx, pos.ry, canWidthPx);
    scrollCanOpacity = 1;
  } else {
    const t = smoothstep(0.72, 0.94, progress);
    const lastPos = getChaseCanPos(0.72);
    const lastAngle = computeAimAngle(
      lastPos.x,
      lastPos.y,
      lastPos.rx,
      lastPos.ry,
      canWidthPx
    );
    const parkX = isMobile ? vw - 58 : Math.min(vw * 0.89, vw - 86);
    const parkY = isMobile ? clamp(vh * 0.74, 140, vh - 96) : clamp(vh * 0.61, 140, vh - 110);
    scrollCanX = lerp(lastPos.x, parkX, t);
    scrollCanY = lerp(lastPos.y, parkY, t);
    scrollCanRotate = lerp(lastAngle, 0, t);
    scrollCanOpacity = lerp(1, 0.96, smoothstep(0.88, 1, progress));
  }

  // Resolve active state (manual drag overrides scroll state)
  const isManual = manualCanPos !== null;
  const roachX = manualRoach ? manualRoach.x : scrollRoachX;
  const roachY = manualRoach ? manualRoach.y : scrollRoachY;
  const roachAngle = manualRoach ? manualRoach.angle : scrollRoachAngle;
  const roachOpacity = manualRoach ? 1 : scrollRoachOpacity;

  const canX = manualCanPos ? manualCanPos.x : scrollCanX;
  const canY = manualCanPos ? manualCanPos.y : scrollCanY;
  const facingLeft = isManual && roachX < canX - 18;
  const canRotate = manualCanPos
    ? isDragging
      ? facingLeft
        ? computeAimAngle(canX, canY, roachX, roachY, canWidthPx, true, -58, 25)
        : computeAimAngle(canX, canY, roachX, roachY, canWidthPx, false, -25, 58)
      : 0
    : scrollCanRotate;
  const canOpacity = manualCanPos ? 1 : scrollCanOpacity;

  const isSpraying = isManual ? isDragging : scrollSpraying;
  const sprayIntensity = isManual ? (isDragging ? 1 : 0) : scrollSprayIntensity;

  const isDirectHit = Boolean(manualRoach?.directHit);
  const isStartled = isManual
    ? Boolean(manualRoach?.scared)
    : progress >= 0.19 && progress <= 0.34;
  const isEscaping = isManual ? Boolean(manualRoach?.scared) : progress > 0.25;
  const isCleared = !isManual && progress >= 0.86;

  const scrollGaitPhase = getContinuousGaitPhase(progress);
  const gaitPhase = manualRoach ? manualRoach.gaitPhase : scrollGaitPhase;
  const gaitAmp = manualRoach
    ? manualRoach.scared
      ? 16
      : 7
    : lerp(6.5, 15.5, smoothstep(0.18, 0.3, progress));
  const legSwingA = Math.sin(gaitPhase) * gaitAmp;
  const legSwingB = Math.cos(gaitPhase) * gaitAmp;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    if (autoRafRef.current !== null) {
      window.cancelAnimationFrame(autoRafRef.current);
      autoRafRef.current = null;
      setAutoPlaying(false);
    }

    const startCanX = canX;
    const startCanY = canY;
    dragOffsetRef.current = {
      dx: e.clientX - startCanX,
      dy: e.clientY - startCanY,
    };

    if (!roachPhysRef.current) {
      const visibleRoachX =
        scrollRoachOpacity > 0.25 && scrollRoachX < vw - 30 ? scrollRoachX : vw * 0.86;
      const visibleRoachY =
        scrollRoachOpacity > 0.25 && scrollRoachX < vw - 30 ? scrollRoachY : vh * 0.65;
      roachPhysRef.current = {
        x: visibleRoachX,
        y: visibleRoachY,
        vx: 0,
        vy: 0,
        angle: scrollRoachOpacity > 0.25 ? scrollRoachAngle : -30,
        gaitPhase: scrollGaitPhase,
        scared: false,
        directHit: false,
      };
      setManualRoach({ ...roachPhysRef.current });
    }

    const pos = {
      x: clamp(startCanX, 28, vw - 28),
      y: clamp(startCanY, 28, vh - 28),
    };
    dragPosRef.current = pos;
    setManualCanPos(pos);
    isDraggingRef.current = true;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const nextPos = {
      x: clamp(e.clientX - dragOffsetRef.current.dx, 24, vw - 24),
      y: clamp(e.clientY - dragOffsetRef.current.dy, 24, vh - 24),
    };
    dragPosRef.current = nextPos;
    setManualCanPos(nextPos);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const statusLabel = isDirectHit
    ? 'Direct Hit!'
    : isDragging
    ? 'Manual Spray!'
    : isCleared
    ? 'Perimeter Cleared ✓'
    : isSpraying
    ? 'Spraying Mist!'
    : isEscaping
    ? 'Intruder Fleeing!'
    : isManual
    ? 'Drag Can Anytime'
    : 'Scroll or Drag Can';

  return (
    <>
      <div className="spray-stage" aria-hidden="true">
        <div
          className={`roach-wrap ${isDirectHit ? 'is-hit' : ''}`}
          style={{
            transform: `translate3d(${roachX.toFixed(1)}px, ${roachY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${roachAngle.toFixed(1)}deg)`,
            opacity: roachOpacity,
          }}
        >
          {isStartled && (
            <div
              className="roach-alert"
              style={{ transform: `translateX(-50%) rotate(${(-roachAngle).toFixed(1)}deg)` }}
            >
              !
            </div>
          )}

          <svg viewBox="0 0 90 90" className="roach-svg">
            <g stroke="#16201d" strokeWidth="2.6" strokeLinecap="round" fill="none">
              <path
                d={`M36 34 L${18 + legSwingA * 0.35} ${24 - legSwingA * 0.3} L${10 + legSwingA * 0.25} ${18 - legSwingA * 0.22}`}
              />
              <path
                d={`M34 45 L${15 - legSwingB * 0.35} ${45 + legSwingB * 0.35} L${8 - legSwingB * 0.22} ${49 + legSwingB * 0.25}`}
              />
              <path
                d={`M36 56 L${20 + legSwingA * 0.35} ${68 + legSwingA * 0.3} L${13 + legSwingA * 0.25} ${77 + legSwingA * 0.22}`}
              />
              <path
                d={`M54 34 L${72 - legSwingB * 0.35} ${24 + legSwingB * 0.3} L${80 - legSwingB * 0.25} ${18 + legSwingB * 0.22}`}
              />
              <path
                d={`M56 45 L${75 + legSwingA * 0.35} ${45 - legSwingA * 0.35} L${82 + legSwingA * 0.22} ${49 - legSwingA * 0.25}`}
              />
              <path
                d={`M54 56 L${70 - legSwingB * 0.35} ${68 - legSwingB * 0.3} L${77 - legSwingB * 0.25} ${77 - legSwingB * 0.22}`}
              />
            </g>

            <path
              d={`M41 20 Q30 6 ${19 + legSwingA * 0.22} ${4 + legSwingB * 0.12}`}
              stroke="#16201d"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M49 20 Q60 6 ${71 - legSwingB * 0.22} ${4 - legSwingA * 0.12}`}
              stroke="#16201d"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            <ellipse
              cx="45"
              cy="51"
              rx="14"
              ry="22"
              fill="#92400e"
              stroke="#16201d"
              strokeWidth="2.4"
            />
            <path d="M45 34 V71" stroke="#16201d" strokeWidth="1.5" opacity="0.65" />
            <ellipse
              cx="45"
              cy="29"
              rx="10.5"
              ry="7.5"
              fill="#78350f"
              stroke="#16201d"
              strokeWidth="2.2"
            />
            <circle cx="45" cy="20" r="5.2" fill="#16201d" />
          </svg>
        </div>

        <div
          className={`spray-can-wrap ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          title="Hold left mouse button and drag anywhere"
          style={{
            transform: `translate3d(${canX.toFixed(1)}px, ${canY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${canRotate.toFixed(1)}deg)`,
            opacity: canOpacity,
            pointerEvents: canOpacity > 0.15 ? 'auto' : 'none',
          }}
        >
          <svg viewBox="0 0 110 170" className="spray-can-svg">
            <defs>
              <linearGradient id="sg-mist-grad" x1="0" y1="0.5" x2="1" y2="0.5">
                <stop offset="0%" stopColor="#1b8a6b" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#6ee7b7" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#d1fae5" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={facingLeft ? 'translate(110, 0) scale(-1, 1)' : undefined}>
              {isSpraying && (
                <g
                  className="spray-mist"
                  style={{ opacity: Math.min(1, sprayIntensity * 1.45) }}
                >
                  <path d="M68 23 L178 -16 L186 64 Z" fill="url(#sg-mist-grad)" opacity="0.82" />
                  <g className="spray-mist-particles">
                    <circle cx="90" cy="22" r="3.6" fill="#16201d" />
                    <circle cx="106" cy="11" r="2.8" fill="#1b8a6b" />
                    <circle cx="111" cy="34" r="3" fill="#16201d" />
                    <circle cx="130" cy="18" r="3.8" fill="#1b8a6b" opacity="0.88" />
                    <circle cx="136" cy="41" r="2.8" fill="#1b8a6b" opacity="0.74" />
                    <circle cx="152" cy="27" r="3.2" fill="#16201d" opacity="0.55" />
                    <circle cx="164" cy="13" r="2.5" fill="#1b8a6b" opacity="0.45" />
                  </g>
                  <text
                    x={facingLeft ? 0 : 84}
                    y={facingLeft ? 0 : -2}
                    transform={facingLeft ? 'translate(84, -2) scale(-1, 1)' : undefined}
                    textAnchor={facingLeft ? 'end' : 'start'}
                    fill="#16201d"
                    fontSize="12"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    PSHHH!
                  </text>
                </g>
              )}

              {/* Nozzle Button */}
              <g transform={`translate(0, ${isSpraying ? 4 : 0})`}>
                <rect
                  x="40"
                  y="14"
                  width="24"
                  height="18"
                  rx="4"
                  fill="#e5a93c"
                  stroke="#16201d"
                  strokeWidth="2.5"
                />
                <circle cx="64" cy="23" r="3.2" fill="#16201d" />
              </g>

              <path
                d="M26 52 C26 36 38 32 52 32 C66 32 78 36 78 52 Z"
                fill="#f4efe0"
                stroke="#16201d"
                strokeWidth="2.8"
              />
              <rect
                x="24"
                y="52"
                width="56"
                height="96"
                rx="10"
                fill="#1b8a6b"
                stroke="#16201d"
                strokeWidth="2.8"
              />
              <rect
                x="31"
                y="72"
                width="42"
                height="54"
                rx="5"
                fill="#f4efe0"
                stroke="#16201d"
                strokeWidth="2"
              />
              <path
                d="M52 79 L63 84 V94 C63 101 58 106 52 108 C46 106 41 101 41 94 V84 Z"
                fill="#1b8a6b"
              />
              <path
                d="M48 93 L51 96 L57 90"
                stroke="#ffffff"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="52"
                y="119"
                textAnchor="middle"
                transform={facingLeft ? 'translate(104, 0) scale(-1, 1)' : undefined}
                fill="#16201d"
                fontSize="7"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                SHIELD
              </text>
            </g>
          </svg>

          {isCleared && <div className="spray-can__cleared">SECTOR CLEARED ✓</div>}
        </div>
      </div>

      <div className="chase-hud" role="region" aria-label="Spray Chase Animation Control">
        <div className="chase-hud__status">
          <span
            className={`chase-hud__dot ${
              isSpraying ? 'is-spray' : isCleared ? 'is-clear' : ''
            }`}
          />
          <span>{statusLabel}</span>
        </div>
        <div className="chase-hud__bar" aria-hidden="true">
          <div className="chase-hud__fill" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
        <button
          type="button"
          className="chase-hud__btn"
          onClick={triggerAutoDemo}
          title="Play full scroll spray animation"
        >
          {progress > 0.85 ? <RotateCcw size={13} /> : <Play size={13} />}
          <span>{progress > 0.85 ? 'Replay' : 'Play'}</span>
        </button>
      </div>
    </>
  );
}
