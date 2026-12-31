import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface SmileProblem {
  id: string;
  image: string;
  label: string;
  care: string;
}

const ORIGINAL_SMILE_IMAGE = '/media/smile-simulator/Original.jpg';

const SMILE_PROBLEMS: SmileProblem[] = [
  {
    id: 'problem-2',
    image: '/media/smile-simulator/Problem2.jpg',
    label: 'Caries sur les dents de devant',
    care: 'Soins conservateurs et restauration esthétique',
  },
  {
    id: 'problem-1',
    image: '/media/smile-simulator/Problem1.jpg',
    label: 'Tartre dentaire',
    care: 'Détartrage et polissage',
  },
  {
    id: 'problem-3',
    image: '/media/smile-simulator/Problem3.jpg',
    label: 'Dent cassée ou ébréchée',
    care: 'Reconstitution esthétique',
  },
  {
    id: 'problem-4',
    image: '/media/smile-simulator/Problem4.jpg',
    label: 'Espace entre les dents',
    care: 'Correction esthétique ou alignement',
  },
  {
    id: 'problem-5',
    image: '/media/smile-simulator/Problem5.jpg',
    label: 'Dent manquante',
    care: 'Solution prothétique ou implantaire',
  },
  {
    id: 'problem-6',
    image: '/media/smile-simulator/Problem6.jpg',
    label: 'Inflammation des gencives',
    care: 'Soins parodontaux et hygiène',
  },
  {
    id: 'problem-7',
    image: '/media/smile-simulator/Problem7.jpg',
    label: 'Dent de travers',
    care: 'Alignement dentaire',
  },
];

function ProblemToothIcon({
  problemId,
  className = 'smile-sim__tooth-icon',
}: {
  problemId: string;
  className?: string;
}) {
  if (problemId === 'problem-4') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <path
          d="M5 6.5C3.4 6.5 2.5 8 2.8 10.3C3.1 12.6 4 15.6 4.9 18.1C5.3 19.3 6.4 19.4 7 18.2L8.1 15.6C8.5 14.7 9.4 14.7 9.8 15.6L10 16V7.5C8.9 7 7.6 6.5 5 6.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 6.5C20.6 6.5 21.5 8 21.2 10.3C20.9 12.6 20 15.6 19.1 18.1C18.7 19.3 17.6 19.4 17 18.2L15.9 15.6C15.5 14.7 14.6 14.7 14.2 15.6L14 16V7.5C15.1 7 16.4 6.5 19 6.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 8.5V15.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="1.8 2.2"
        />
      </svg>
    );
  }

  if (problemId === 'problem-5') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <path
          d="M3.5 7.5C2.7 9 3 13 4.2 16.5C4.5 17.4 5.3 17.4 5.7 16.6L6.6 14.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M20.5 7.5C21.3 9 21 13 19.8 16.5C19.5 17.4 18.7 17.4 18.3 16.6L17.4 14.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9.5 6.2C8.1 6.2 7.2 7.6 7.5 9.6C7.8 11.7 8.6 14.5 9.3 16.8C9.7 17.9 10.7 17.9 11.2 16.8L12 15L12.8 16.8C13.3 17.9 14.3 17.9 14.7 16.8C15.4 14.5 16.2 11.7 16.5 9.6C16.8 7.6 15.9 6.2 14.5 6.2C13.4 6.2 12.7 6.8 12 6.8C11.3 6.8 10.6 6.2 9.5 6.2Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeDasharray="2 2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (problemId === 'problem-7') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <path
          d="M12 3.5V20.5"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="2 2.5"
          opacity="0.6"
        />
        <g transform="rotate(-14 12 12)">
          <path
            d="M8.5 6.2C6.8 6.2 5.6 7.7 6 10.1C6.4 12.6 7.4 15.9 8.4 18.7C8.9 20 10.2 20 10.8 18.7L12 15.9L13.2 18.7C13.8 20 15.1 20 15.6 18.7C16.6 15.9 17.6 12.6 18 10.1C18.4 7.7 17.2 6.2 15.5 6.2C14.1 6.2 13.1 7 12 7C10.9 7 9.9 6.2 8.5 6.2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {problemId === 'problem-3' ? (
        <path
          d="M8 5.2C6.1 5.2 4.8 6.9 5.2 9.4C5.6 12.1 6.7 15.7 7.8 18.7C8.3 20.1 9.8 20.1 10.5 18.7L11.7 15.8C12 15.2 12.4 15.2 12.7 15.8L13.9 18.7C14.5 20.1 16.1 20.1 16.6 18.7C17.4 16.4 18.2 13.8 18.7 11.4L16.3 10.1L17.6 8.3L16 6.4C15.5 5.6 14.8 5.2 14 5.2C12.9 5.2 12.2 6.1 12 6.1C11.8 6.1 10.6 5.2 8 5.2Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M8.2 5.4C6.2 5.4 4.9 7.1 5.3 9.6C5.7 12.2 6.7 15.7 7.8 18.7C8.3 20.1 9.8 20.1 10.5 18.7L11.6 15.9C11.9 15.2 12.5 15.2 12.8 15.9L13.9 18.7C14.6 20.1 16.1 20.1 16.6 18.7C17.7 15.7 18.7 12.2 19.1 9.6C19.5 7.1 18.2 5.4 16.2 5.4C14.7 5.4 13.5 6.3 12.2 6.3C10.9 6.3 9.7 5.4 8.2 5.4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {problemId === 'problem-1' && (
        <path
          d="M8.5 12.6C9.7 13.2 10.9 13.1 12 12.7C13.2 13.2 14.5 13.1 15.7 12.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      )}
      {problemId === 'problem-2' && <circle cx="14.2" cy="9.8" r="1.7" fill="currentColor" />}
      {problemId === 'problem-6' && (
        <path
          d="M4.2 7.2C6.4 4.8 9.2 4.6 12 5.8C14.8 4.6 17.6 4.8 19.8 7.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function DentalMirrorIllustration({ className = 'smile-sim__dock-mirror' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 36" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="dockMirrorHandle" x1="18" y1="18" x2="60" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7d838e" />
          <stop offset="50%" stopColor="#e6e7ea" />
          <stop offset="100%" stopColor="#42454b" />
        </linearGradient>
      </defs>
      <path
        d="M27 16.5L58 27.5"
        stroke="url(#dockMirrorHandle)"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx="17" cy="14" r="11" fill="#e6e7ea" stroke="#42454b" strokeWidth="1.8" />
      <circle cx="17" cy="14" r="8.2" fill="#f4f5f7" />
      <path
        d="M12.5 10.5L19 17M15.5 8.8L20.5 13.8"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
}

const MIRROR_LENS_CENTER = 36;
const MIRROR_HANDLE_GRIP = 120;
const MIRROR_LENS_OFFSET = MIRROR_LENS_CENTER - MIRROR_HANDLE_GRIP;

function DentalMirrorCursor({ x, y }: { x: number; y: number }) {
  return (
    <div
      data-testid="dental-mirror-cursor"
      data-lens-x={Math.round(x)}
      data-lens-y={Math.round(y)}
      aria-hidden="true"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0)`,
      }}
      className="smile-sim__mirror-cursor"
    >
      <svg
        width="132"
        height="132"
        viewBox="0 0 132 132"
        fill="none"
        className="smile-sim__mirror-cursor-svg"
      >
        <defs>
          <linearGradient id="cursorMirrorHandle" x1="56" y1="56" x2="124" y2="124" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c4c6ca" />
            <stop offset="45%" stopColor="#f8f9fa" />
            <stop offset="100%" stopColor="#42454b" />
          </linearGradient>
          <radialGradient id="cursorMirrorGlass" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#e2e5ea" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#9fa3ab" stopOpacity="0.22" />
          </radialGradient>
        </defs>
        {/* Neck & Metallic Handle */}
        <path
          d="M55 55L71 71"
          stroke="#7d838e"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M69 69L122 122"
          stroke="url(#cursorMirrorHandle)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M74 74L118 118"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Mirror Outer Rim */}
        <circle cx="36" cy="36" r="28" fill="#e6e7ea" stroke="#42454b" strokeWidth="2.5" />
        {/* Mirror Glass Surface */}
        <circle cx="36" cy="36" r="23.5" fill="url(#cursorMirrorGlass)" stroke="#ffffff" strokeWidth="1.2" />
        {/* Specular Highlight */}
        <path
          d="M21 26C24 20.5 29.5 17.5 35.5 17.2"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.92"
        />
      </svg>
    </div>
  );
}

export interface SmileSimulatorSectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
  onBook?: () => void;
}

export function SmileSimulatorSection({ sectionRef, onBook }: SmileSimulatorSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMirrorActive, setIsMirrorActive] = useState(false);
  const [hasScrubbed, setHasScrubbed] = useState(false);
  const [mirrorPos, setMirrorPos] = useState<{ x: number; y: number } | null>(null);
  const [originalLoaded, setOriginalLoaded] = useState(false);
  const [problemLoaded, setProblemLoaded] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const hasScrubbedRef = useRef(false);
  const activeSrcRef = useRef(SMILE_PROBLEMS[0].image);

  const activeProblem = SMILE_PROBLEMS[activeIdx] ?? SMILE_PROBLEMS[0];
  activeSrcRef.current = activeProblem.image;
  hasScrubbedRef.current = hasScrubbed;

  // Preload Original + all 7 Problem images for instant switching
  useEffect(() => {
    const orig = new Image();
    orig.onload = () => setOriginalLoaded(true);
    orig.src = ORIGINAL_SMILE_IMAGE;
    if (orig.complete && orig.naturalWidth > 0) {
      setOriginalLoaded(true);
    }

    SMILE_PROBLEMS.forEach((p) => {
      if (!imageCacheRef.current.has(p.image)) {
        const img = new Image();
        img.src = p.image;
        imageCacheRef.current.set(p.image, img);
      }
    });
  }, []);

  const drawProblemImage = useCallback((src: string) => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (w <= 0 || h <= 0) return;

    let img = imageCacheRef.current.get(src);
    if (!img) {
      img = new Image();
      img.src = src;
      imageCacheRef.current.set(src, img);
    }

    const renderToCanvas = (loadedImg: HTMLImageElement) => {
      if (activeSrcRef.current !== src) return;
      if (!loadedImg.complete || loadedImg.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);

      // Exact object-cover + object-center (50% 50%) crop math matching the base image
      const scale = Math.max(w / loadedImg.naturalWidth, h / loadedImg.naturalHeight);
      const dw = loadedImg.naturalWidth * scale;
      const dh = loadedImg.naturalHeight * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;

      ctx.drawImage(loadedImg, dx, dy, dw, dh);
      ctx.restore();
      setProblemLoaded(true);
    };

    if (img.complete && img.naturalWidth > 0) {
      renderToCanvas(img);
    } else {
      setProblemLoaded(false);
      const prevOnload = img.onload;
      img.onload = (ev) => {
        if (typeof prevOnload === 'function') prevOnload.call(img!, ev);
        renderToCanvas(img!);
      };
    }
  }, []);

  // Draw active problem whenever activeIdx changes
  useEffect(() => {
    setHasScrubbed(false);
    lastPointRef.current = null;
    drawProblemImage(activeProblem.image);
  }, [activeProblem.image, drawProblemImage]);

  // Keep canvas aligned pixel-for-pixel on container resize
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new ResizeObserver(() => {
      setHasScrubbed(false);
      lastPointRef.current = null;
      drawProblemImage(activeSrcRef.current);
    });
    observer.observe(stage);

    return () => observer.disconnect();
  }, [drawProblemImage]);

  const resetCanvas = () => {
    setHasScrubbed(false);
    lastPointRef.current = null;
    drawProblemImage(activeProblem.image);
  };

  const toggleMirrorMode = () => {
    if (isMirrorActive) {
      setIsMirrorActive(false);
      setMirrorPos(null);
      isDrawingRef.current = false;
      resetCanvas();
    } else {
      setIsMirrorActive(true);
    }
  };

  const handleSelectProblem = (idx: number) => {
    setActiveIdx(idx);
    setHasScrubbed(false);
    lastPointRef.current = null;
  };

  const eraseAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = canvas.width / Math.max(stage.clientWidth, 1);
    const radius = stage.clientWidth < 640 ? 38 : 44;

    const prev = lastPointRef.current;
    const points: { x: number; y: number }[] = [];

    if (prev) {
      const dx = x - prev.x;
      const dy = y - prev.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 6));
      for (let i = 1; i <= steps; i += 1) {
        points.push({
          x: prev.x + (dx * i) / steps,
          y: prev.y + (dy * i) / steps,
        });
      }
    } else {
      points.push({ x, y });
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';

    for (const pt of points) {
      const grad = ctx.createRadialGradient(pt.x, pt.y, radius * 0.25, pt.x, pt.y, radius);
      grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.85)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    lastPointRef.current = { x, y };
    if (!hasScrubbedRef.current) {
      setHasScrubbed(true);
    }
  };

  const getLocalCoords = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const getMirrorLensCoords = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const pointer = getLocalCoords(e);
    return {
      x: pointer.x + MIRROR_LENS_OFFSET,
      y: pointer.y + MIRROR_LENS_OFFSET,
    };
  };

  const handleCanvasPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isMirrorActive) return;
    if (e.pointerType !== 'mouse') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failures on synthetic events
      }
    }
    const coords = getMirrorLensCoords(e);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    setMirrorPos(coords);
    eraseAt(coords.x, coords.y);
  };

  const handleCanvasPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isMirrorActive) return;
    const coords = getMirrorLensCoords(e);
    setMirrorPos(coords);
    if (e.pointerType === 'mouse' || isDrawingRef.current) {
      eraseAt(coords.x, coords.y);
    }
  };

  const handleCanvasPointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (e.pointerType !== 'mouse') {
      setMirrorPos(null);
    }
  };

  const handleCanvasPointerLeave = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    setMirrorPos(null);
  };

  return (
    <section
      id="smile-simulator"
      ref={sectionRef}
      className="smile-sim"
      aria-labelledby="smile-sim-title"
    >
      <div className="page-padding">
        <div className="container">
          <div ref={stageRef} className="smile-sim__stage">
            {/* Loading / Fallback Surface */}
            {(!originalLoaded || !problemLoaded) && (
              <div className="smile-sim__loading">
                <span>Chargement du simulateur de sourire...</span>
              </div>
            )}

            {/* Bottom Layer: Healthy Original Portrait */}
            <img
              src={ORIGINAL_SMILE_IMAGE}
              alt="Sourire sain"
              onLoad={() => setOriginalLoaded(true)}
              className="smile-sim__base-img"
            />

            {/* Top Layer: Active Problem Canvas (Erased selectively by dental mirror) */}
            <canvas
              ref={canvasRef}
              data-testid="smile-simulator-canvas"
              data-active-problem={activeProblem.id}
              data-mirror-active={isMirrorActive}
              data-scrubbed={hasScrubbed}
              aria-label={`Simulateur dentaire — ${activeProblem.label}`}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
              onPointerLeave={handleCanvasPointerLeave}
              className={`smile-sim__canvas ${isMirrorActive ? 'is-mirror-active' : ''}`}
            />

            {/* Top & Bottom Contrast Scrims */}
            <div aria-hidden="true" className="smile-sim__scrim smile-sim__scrim--top" />
            <div aria-hidden="true" className="smile-sim__scrim smile-sim__scrim--bottom" />

            {/* Active Custom Dental Mirror Cursor */}
            {isMirrorActive && mirrorPos && (
              <DentalMirrorCursor x={mirrorPos.x} y={mirrorPos.y} />
            )}

            {/* Top-Left: Section Title */}
            <div className="smile-sim__header">
              <div className="smile-sim__header-inner">
                <h2 id="smile-sim-title" className="smile-sim__title">
                  Qu&apos;est-ce qui gêne{' '}
                  <span className="smile-sim__title-serif">votre sourire ?</span>
                </h2>
              </div>
            </div>

            {/* Left-Center: Helper Bubble + Compact Vertical Stack of 7 Problem Buttons */}
            <div className="smile-sim__controls">
              <div className="smile-sim__helper">
                Touchez un problème pour le voir, puis prenez le miroir pour le corriger.
                <span aria-hidden="true" className="smile-sim__helper-tail" />
              </div>

              <div
                role="group"
                aria-label="Problèmes dentaires à simuler"
                className="smile-sim__problems"
              >
                {SMILE_PROBLEMS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <div
                      key={item.id}
                      className={`smile-sim__problem-slot ${isActive ? 'is-active' : ''}`}
                    >
                      <button
                        type="button"
                        aria-pressed={isActive}
                        aria-label={item.label}
                        onClick={() => handleSelectProblem(idx)}
                        className={`smile-sim__problem-btn ${isActive ? 'is-active' : ''}`}
                      >
                        <span className="smile-sim__problem-icon">
                          <ProblemToothIcon problemId={item.id} />
                        </span>
                        <span className="smile-sim__problem-expand">
                          <span className="smile-sim__problem-expand-inner">
                            <span className="smile-sim__problem-label">{item.label}</span>
                          </span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Center-Right (+50px down): Floating Frosted White Care Card (Desktop) */}
            <div className="smile-sim__care-card">
              <div className="smile-sim__care-header">
                <span className="smile-sim__care-icon">
                  <ProblemToothIcon problemId={activeProblem.id} className="smile-sim__care-svg" />
                </span>
                <span className="smile-sim__care-problem">{activeProblem.label}</span>
              </div>

              <h3 className="smile-sim__care-title">Nous pouvons prendre soin de cela</h3>

              <div className="smile-sim__care-box">{activeProblem.care}</div>

              <a
                href="#infos"
                onClick={(e) => {
                  e.preventDefault();
                  onBook?.();
                }}
                className="smile-sim__care-cta"
              >
                Prendre rendez-vous
              </a>
            </div>

            {/* Bottom-Center: Circular Reset Button + White Dental Mirror Pill Dock */}
            <div className="smile-sim__dock-wrap">
              <button
                type="button"
                onClick={resetCanvas}
                aria-label="Réinitialiser la simulation"
                title="Réinitialiser"
                className={`smile-sim__reset-btn ${hasScrubbed ? 'is-scrubbed' : ''}`}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M3 12a9 9 0 1 0 3-6.7L3 8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 3v5h5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="smile-sim__dock">
                <DentalMirrorIllustration />
                <button
                  type="button"
                  aria-pressed={isMirrorActive}
                  onClick={toggleMirrorMode}
                  className={`smile-sim__mirror-btn ${isMirrorActive ? 'is-active' : ''}`}
                >
                  {isMirrorActive ? 'Reposer' : 'Prendre le miroir'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
