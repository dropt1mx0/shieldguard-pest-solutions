import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface SprayChaseOverlayProps {
  enabled: boolean;
}

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * clamp01(t);
}

export function SprayChaseOverlay({ enabled }: SprayChaseOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const rafRef = useRef<number | null>(null);
  const autoRafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const next = clamp01(window.scrollY / maxScroll);
      setProgress(next);
      rafRef.current = null;
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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

  const triggerAutoDemo = () => {
    if (autoRafRef.current !== null) {
      window.cancelAnimationFrame(autoRafRef.current);
    }
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setAutoPlaying(true);

    const duration = 5000;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = clamp01((now - startTime) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      window.scrollTo(0, eased * maxScroll);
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

  let canX = 88;
  let canY = -18;
  let canRotate = 18;
  let canOpacity = 0;

  if (progress < 0.16) {
    const t = progress / 0.16;
    canX = lerp(86, 88, t);
    canY = lerp(-14, 34, t);
    canRotate = lerp(10, 38, t);
    canOpacity = lerp(0, 1, t * 1.4);
  } else if (progress < 0.52) {
    const t = (progress - 0.16) / 0.36;
    canX = lerp(88, 90, t);
    canY = lerp(34, 46, t);
    canRotate = lerp(38, 48, t);
    canOpacity = 1;
  } else if (progress < 0.88) {
    const t = (progress - 0.52) / 0.36;
    canX = lerp(90, 91, t);
    canY = lerp(46, 58, t);
    canRotate = lerp(48, 12, t);
    canOpacity = 1;
  } else {
    const t = (progress - 0.88) / 0.12;
    canX = lerp(91, 92, t);
    canY = lerp(58, 62, t);
    canRotate = 0;
    canOpacity = lerp(1, 0.94, t);
  }

  const isSpraying = progress >= 0.17 && progress <= 0.56;
  const sprayIntensity = isSpraying
    ? Math.sin(((progress - 0.17) / 0.39) * Math.PI)
    : 0;

  let roachX = 95;
  let roachY = 72;
  let roachAngle = -45;
  let roachOpacity = 1;

  if (progress < 0.22) {
    const t = progress / 0.22;
    roachX = lerp(97, 93, t);
    roachY = lerp(72, 54, t) + Math.sin(t * Math.PI * 2) * 1.1;
    roachAngle = lerp(-65, -35, t);
  } else if (progress < 0.32) {
    const t = (progress - 0.22) / 0.1;
    roachX = lerp(93, 94, t);
    roachY = lerp(54, 57, t);
    roachAngle = lerp(-35, 145, t);
  } else if (progress < 0.65) {
    const t = (progress - 0.32) / 0.33;
    roachX = lerp(94, 91, t) + Math.sin(t * Math.PI * 3) * 3.5;
    roachY = lerp(57, 76, t);
    roachAngle = 152 + Math.cos(t * Math.PI * 3) * 24;
  } else {
    const t = (progress - 0.65) / 0.35;
    roachX = lerp(91, 109, t);
    roachY = lerp(76, 86, t) - Math.sin(t * Math.PI) * 3;
    roachAngle = 112;
    roachOpacity = t > 0.78 ? lerp(1, 0, (t - 0.78) / 0.22) : 1;
  }

  const isStartled = progress >= 0.21 && progress <= 0.38;
  const isEscaping = progress > 0.24;
  const isCleared = progress >= 0.86;

  const gaitFreq = isEscaping ? 150 : 45;
  const legSwingA = Math.sin(progress * gaitFreq) * (isEscaping ? 16 : 6);
  const legSwingB = Math.cos(progress * gaitFreq) * (isEscaping ? 16 : 6);

  const statusLabel = isCleared
    ? 'Perimeter Cleared ✓'
    : isSpraying
    ? 'Spraying Mist!'
    : isEscaping
    ? 'Intruder Fleeing!'
    : 'Scroll to Spray';

  return (
    <>
      <div className="spray-stage" aria-hidden="true">
        <div
          className="spray-can-wrap"
          style={{
            transform: `translate3d(${canX}vw, ${canY}vh, 0) translate(-50%, -50%) rotate(${canRotate}deg)`,
            opacity: canOpacity,
          }}
        >
          <svg viewBox="0 0 110 170" className="spray-can-svg">
            {isSpraying && (
              <g className="spray-mist" style={{ opacity: Math.min(1, sprayIntensity * 1.45) }}>
                <path d="M68 23 L152 -12 L160 58 Z" fill="url(#sg-mist-grad)" opacity="0.78" />
                <defs>
                  <linearGradient id="sg-mist-grad" x1="0" y1="0.5" x2="1" y2="0.5">
                    <stop offset="0%" stopColor="#1b8a6b" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#6ee7b7" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#d1fae5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <circle cx="90" cy="22" r="3.6" fill="#16201d" />
                <circle cx="105" cy="11" r="2.8" fill="#1b8a6b" />
                <circle cx="109" cy="34" r="3" fill="#16201d" />
                <circle cx="126" cy="19" r="3.8" fill="#1b8a6b" opacity="0.85" />
                <circle cx="130" cy="40" r="2.8" fill="#1b8a6b" opacity="0.72" />
                <text
                  x="86"
                  y="0"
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
              fill="#16201d"
              fontSize="7"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              SHIELD
            </text>
          </svg>

          {isCleared && <div className="spray-can__cleared">SECTOR CLEARED ✓</div>}
        </div>

        <div
          className="roach-wrap"
          style={{
            transform: `translate3d(${roachX}vw, ${roachY}vh, 0) translate(-50%, -50%) rotate(${roachAngle}deg)`,
            opacity: roachOpacity,
          }}
        >
          {isStartled && (
            <div className="roach-alert" style={{ transform: `rotate(${-roachAngle}deg)` }}>
              !
            </div>
          )}

          <svg viewBox="0 0 90 90" className="roach-svg">
            <g stroke="#16201d" strokeWidth="2.6" strokeLinecap="round" fill="none">
              <path d={`M36 34 L${18 + legSwingA * 0.4} ${24 - legSwingA * 0.35} L10 18`} />
              <path d={`M34 45 L${15 - legSwingB * 0.4} ${45 + legSwingB * 0.4} L8 49`} />
              <path d={`M36 56 L${20 + legSwingA * 0.4} ${68 + legSwingA * 0.35} L13 77`} />
              <path d={`M54 34 L${72 - legSwingB * 0.4} ${24 + legSwingB * 0.35} L80 18`} />
              <path d={`M56 45 L${75 + legSwingA * 0.4} ${45 - legSwingA * 0.4} L82 49`} />
              <path d={`M54 56 L${70 - legSwingB * 0.4} ${68 - legSwingB * 0.35} L77 77`} />
            </g>

            <path
              d={`M41 20 Q30 6 ${19 + legSwingA * 0.2} 4`}
              stroke="#16201d"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M49 20 Q60 6 ${71 - legSwingB * 0.2} 4`}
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
