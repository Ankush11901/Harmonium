import { useEffect, useRef, useState, useCallback } from 'react';

const FRAME_COUNT = 240;
const LERP_FACTOR = 0.08;

function padNumber(num) {
  return String(num).padStart(3, '0');
}

/* ─── Scroll-synced text overlays ─── */
const overlays = [
  {
    id: 'intro-title',
    content: (opacity, y) => (
      <div
        className="scroll-overlay-block"
        style={{ opacity, transform: `translateY(${y}px)` }}
      >
        <h1 className="scroll-overlay-heading">Harmonium</h1>
        <p className="scroll-overlay-sub">Sound, waiting to breathe.</p>
      </div>
    ),
    fadeIn: [0.0, 0.04],
    fadeOut: [0.10, 0.15],
    yRange: [30, 0, -20],
  },
  {
    id: 'opening',
    content: (opacity, y) => (
      <div
        className="scroll-overlay-block"
        style={{ opacity, transform: `translateY(${y}px)` }}
      >
        <p className="scroll-overlay-prose">Every note begins<br />in stillness.</p>
      </div>
    ),
    fadeIn: [0.17, 0.22],
    fadeOut: [0.30, 0.35],
    yRange: [30, 0, -20],
  },
  {
    id: 'internal',
    content: (opacity, y) => (
      <div
        className="scroll-overlay-block"
        style={{ opacity, transform: `translateY(${y}px)` }}
      >
        <p className="scroll-overlay-prose">Crafted from wood,<br />tuned for soul.</p>
      </div>
    ),
    fadeIn: [0.37, 0.42],
    fadeOut: [0.52, 0.57],
    yRange: [30, 0, -20],
  },
  {
    id: 'exploded',
    content: (opacity, y) => (
      <div
        className="scroll-overlay-block"
        style={{ opacity, transform: `translateY(${y}px)` }}
      >
        <p className="scroll-overlay-prose">
          Each part carries<br />breath into sound.
        </p>
      </div>
    ),
    fadeIn: [0.59, 0.64],
    fadeOut: [0.72, 0.77],
    yRange: [30, 0, -20],
  },
  {
    id: 'reassembly',
    content: (opacity, y) => (
      <div
        className="scroll-overlay-block"
        style={{ opacity, transform: `translateY(${y}px)` }}
      >
        <p className="scroll-overlay-prose-lg">
          From silence&hellip;<br />to music.
        </p>
      </div>
    ),
    fadeIn: [0.79, 0.84],
    fadeOut: [0.91, 0.96],
    yRange: [40, 0, -30],
  },
  {
    id: 'cta',
    content: (opacity, y) => (
      <div
        className="scroll-overlay-block"
        style={{ opacity, transform: `translateY(${y}px)` }}
      >
        <a
          href="#products"
          className="scroll-cta"
          style={{ pointerEvents: opacity > 0.5 ? 'auto' : 'none' }}
        >
          Play the Harmonium
        </a>
      </div>
    ),
    fadeIn: [0.92, 0.97],
    fadeOut: [1.0, 1.05],
    yRange: [50, 0, 0],
  },
];

function getOverlayValues(overlay, progress) {
  const { fadeIn, fadeOut, yRange } = overlay;

  let opacity = 0;
  let y = yRange[0];

  if (progress < fadeIn[0]) {
    opacity = 0;
    y = yRange[0];
  } else if (progress < fadeIn[1]) {
    const t = (progress - fadeIn[0]) / (fadeIn[1] - fadeIn[0]);
    opacity = t;
    y = yRange[0] + (yRange[1] - yRange[0]) * t;
  } else if (progress < fadeOut[0]) {
    opacity = 1;
    y = yRange[1];
  } else if (progress < fadeOut[1]) {
    const t = (progress - fadeOut[0]) / (fadeOut[1] - fadeOut[0]);
    opacity = 1 - t;
    y = yRange[1] + (yRange[2] - yRange[1]) * t;
  } else {
    opacity = 0;
    y = yRange[2];
  }

  return { opacity, y };
}

/* ─── Preloader ─── */
function Preloader({ progress }) {
  return (
    <div className="preloader">
      <div className="preloader-inner">
        <p className="preloader-label">Loading experience</p>
        <div className="preloader-bar-track">
          <div
            className="preloader-bar-fill"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <p className="preloader-percent">{Math.round(progress * 100)}%</p>
      </div>
    </div>
  );
}

/* ─── Main Component ─── */
export default function ScrollExplode() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafRef = useRef(null);
  const lastDrawnRef = useRef(-1);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  /* ── Preload all frames ── */
  useEffect(() => {
    const images = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/harmonica-scroll/ezgif-frame-${padNumber(i)}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = images;
          setLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
      };
      images.push(img);
    }
  }, []);

  /* ── Canvas setup ── */
  const setCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctxRef.current = ctx;
    lastDrawnRef.current = -1; // force redraw
  }, []);

  useEffect(() => {
    if (!loaded) return;
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    return () => window.removeEventListener('resize', setCanvasSize);
  }, [loaded, setCanvasSize]);

  /* ── Draw a frame (cover-fit) ── */
  const drawFrame = useCallback((index) => {
    const ctx = ctxRef.current;
    const img = imagesRef.current[index];
    if (!ctx || !img || !img.complete || !img.naturalWidth) return;

    const cw = window.innerWidth;
    const ch = window.innerHeight;

    ctx.clearRect(0, 0, cw, ch);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;
    let dw, dh, dx, dy;

    if (canvasRatio > imgRatio) {
      dw = cw;
      dh = cw / imgRatio;
      dx = 0;
      dy = (ch - dh) / 2;
    } else {
      dh = ch;
      dw = ch * imgRatio;
      dx = (cw - dw) / 2;
      dy = 0;
    }

    ctx.drawImage(img, dx, dy, dw, dh);
  }, []);

  /* ── Scroll handler → compute target frame ── */
  useEffect(() => {
    if (!loaded) return;

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / sectionHeight));

      targetFrameRef.current = progress * (FRAME_COUNT - 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loaded]);

  /* ── rAF render loop with lerp ── */
  useEffect(() => {
    if (!loaded) return;

    // Draw first frame immediately
    drawFrame(0);
    lastDrawnRef.current = 0;

    const tick = () => {
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;

      // Lerp toward target
      const next = current + (target - current) * LERP_FACTOR;
      currentFrameRef.current = next;

      const frameIndex = Math.round(next);
      const clampedIndex = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));

      // Only redraw if frame actually changed
      if (clampedIndex !== lastDrawnRef.current) {
        drawFrame(clampedIndex);
        lastDrawnRef.current = clampedIndex;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame]);

  /* ── Scroll indicator pulse ── */
  const showScrollHint = scrollProgress < 0.03;

  return (
    <>
      {!loaded && <Preloader progress={loadProgress} />}

      <section
        ref={sectionRef}
        className="scroll-experience"
        style={{ visibility: loaded ? 'visible' : 'hidden' }}
      >
        <div className="scroll-experience-sticky">
          {/* Canvas */}
          <canvas ref={canvasRef} className="scroll-canvas" />

          {/* Vignette overlay */}
          <div className="scroll-vignette" />

          {/* Text overlays */}
          <div className="scroll-overlay-container">
            {overlays.map((overlay) => {
              const { opacity, y } = getOverlayValues(overlay, scrollProgress);
              return (
                <div key={overlay.id} className="scroll-overlay-layer">
                  {overlay.content(opacity, y)}
                </div>
              );
            })}
          </div>

          {/* Scroll indicator */}
          <div
            className="scroll-indicator"
            style={{
              opacity: showScrollHint ? 1 : 0,
              transition: 'opacity 0.8s ease',
            }}
          >
            <div className="scroll-indicator-line" />
            <span className="scroll-indicator-text">Scroll</span>
          </div>

          {/* Progress bar */}
          <div className="scroll-progress-track">
            <div
              className="scroll-progress-fill"
              style={{ height: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
