// src/pages/Reader.jsx
import { useMemo, useRef, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import chapters from "../data/chapters";
import ChapterNav from "../components/ChapterNav";
import ThemeToggle from "../components/ThemeToggle";
import ProgressBar from "../components/ProgressBar";
import BackgroundFX from "../components/BackgroundFX";
import { motion, AnimatePresence } from "framer-motion";
// --- jijghen bidnii animation ---
import { useReducedMotion } from "framer-motion";

function InlineLittleUs({ hue = 200, opacity = 0.35, speed = 48 }) {
  // respects system reduced-motion
  const reduce = useReducedMotion();

  // soft color based on hue
  const glow = `oklch(0.78 0.07 ${hue})`;
  const stroke = `oklch(0.72 0.09 ${hue})`;

  useEffect(() => {
    // ensure reader body leaves room
    document.documentElement.style.setProperty("--ml-bottom-pad", "120px");
  }, []);

  // walking loop (x across screen, gentle y sway)
  const drift = reduce
    ? {}
    : {
        x: ["-10%", "110%"],
        y: [0, -2, 0, 2, 0],
        transition: { duration: speed, ease: "linear", repeat: Infinity },
      };

  return (
    <div className="little-us" aria-hidden="true">
      {/* soft wash */}
      <div className="us-wash" />

      {/* couple silhouette */}
      <motion.svg
        viewBox="0 0 200 80"
        width="200"
        height="80"
        initial={{ x: "-10%" }}
        animate={drift}
        style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,.08))" }}
      >
        {/* ground line fade */}
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopOpacity="0" stopColor={stroke} />
          <stop offset="50%" stopOpacity=".5" stopColor={stroke} />
          <stop offset="100%" stopOpacity="0" stopColor={stroke} />
        </linearGradient>
        <rect x="-2000" y="66" width="4000" height="1" fill="url(#g1)" opacity=".35" />

        {/* her */}
        <g transform="translate(110,14)" opacity=".95">
          <circle cx="0" cy="8" r="6" fill={stroke} />
          <path
            d="M -8 24 C -8 12 8 12 8 24 L 8 46 L -8 46 Z"
            fill={stroke}
            opacity=".9"
          />
          <path d="M -4 46 L -4 66 M 4 46 L 4 66" stroke={stroke} strokeWidth="3" />
          <path d="M -8 34 L -20 44 M 8 34 L 20 44" stroke={stroke} strokeWidth="3" />
        </g>

        {/* him */}
        <g transform="translate(70,18)" opacity=".95">
          <circle cx="0" cy="6" r="6" fill={stroke} />
          <rect x="-6" y="16" width="12" height="18" rx="4" fill={stroke} />
          <path d="M -4 34 L -6 66 M 4 34 L 6 66" stroke={stroke} strokeWidth="3" />
          <path d="M -6 24 L -18 36 M 6 24 L 18 36" stroke={stroke} strokeWidth="3" />
        </g>

        {/* holding hands */}
        <path d="M 88 38 L 110 38" stroke={stroke} strokeWidth="3" />

        {/* tiny fireflies */}
        {!reduce && (
          <>
            <motion.circle cx="30" cy="20" r="1.2" fill={glow} initial={{opacity:0}}
              animate={{ opacity:[0,.8,0], y:[0,-6,0] }}
              transition={{ duration: 3.6, repeat: Infinity, delay: .3 }} />
            <motion.circle cx="150" cy="28" r="1.2" fill={glow} initial={{opacity:0}}
              animate={{ opacity:[0,.8,0], y:[0,-5,0] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: 1.1 }} />
          </>
        )}
      </motion.svg>
    </div>
  );
}
//------------------------------------------------------------------------------//

//---useg tomruulj jijigruuldeg shit---
function InlineReaderControls({ open }) {
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const [font, setFont]       = useState(() => +localStorage.getItem("ml_font") || 20);
  const [leading, setLeading] = useState(() => +localStorage.getItem("ml_leading") || 1.85);
  const [width, setWidth]     = useState(() => +localStorage.getItem("ml_width") || 68);
  const [space, setSpace]     = useState(() => +localStorage.getItem("ml_space") || 0);

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--ml-font", `${font}px`);
    root.setProperty("--ml-leading", String(leading));
    root.setProperty("--ml-width", `${width}ch`);
    root.setProperty("--ml-spacing", `${space}px`);
    localStorage.setItem("ml_font", String(font));
    localStorage.setItem("ml_leading", String(leading));
    localStorage.setItem("ml_width", String(width));
    localStorage.setItem("ml_space", String(space));
  }, [font, leading, width, space]);

  return (
    <div className={`ml-controls select-none ${open ? "open" : ""}`}>
      <div className="row">
        <span style={{ width: 72 }}>Text</span>
        <div className="seg">
          <button onClick={() => setFont(f => clamp(f - 1, 14, 28))}>–</button>
          <button onClick={() => setFont(f => clamp(f + 1, 14, 28))}>+</button>
        </div>
        <span>{font}px</span>
      </div>
      <div className="row">
        <span style={{ width: 72 }}>Line</span>
        <input type="range" min="1.4" max="2.2" step="0.05"
               value={leading} onChange={e => setLeading(+e.target.value)} />
        <span>{leading.toFixed(2)}</span>
      </div>
      <div className="row">
        <span style={{ width: 72 }}>Width</span>
        <input type="range" min="48" max="90" step="1"
               value={width} onChange={e => setWidth(+e.target.value)} />
        <span>{width}ch</span>
      </div>
      <div className="row">
        <span style={{ width: 72 }}>Spacing</span>
        <div className="seg">
          <button onClick={() => setSpace(s => clamp(s - 0.1, -0.2, 0.6))}>–</button>
          <button onClick={() => setSpace(s => clamp(s + 0.1, -0.2, 0.6))}>+</button>
        </div>
        <span>{space.toFixed(1)}px</span>
      </div>
    </div>
  );
}
//--------------------------------------------------------------------------------------------//

export default function Reader() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const index = useMemo(() => chapters.findIndex((c) => c.slug === slug), [slug]);
  const chapter = chapters[index] ?? chapters[0];
  const [showControls, setShowControls] = useState(false);

  // audio
  const [muted, setMuted] = useState(() => localStorage.getItem("ambientMuted") === "true");
  const audioRef = useRef(null);
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = 0.35;
    if (!muted && chapter.audio) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [chapter.audio, muted]);
  useEffect(() => localStorage.setItem("ambientMuted", String(muted)), [muted]);

  // keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" && index < chapters.length - 1)
        navigate(`/read/${chapters[index + 1].slug}`);
      if (e.key === "ArrowLeft" && index > 0)
        navigate(`/read/${chapters[index - 1].slug}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, navigate]);

  return (
    <main className="min-h-screen relative">
      <BackgroundFX />
      <ProgressBar />
      <ThemeToggle />
      {chapter.audio && <audio ref={audioRef} src={chapter.audio} loop playsInline preload="auto" />}

      {/* glass header */}
      <div className="sticky top-0 z-50 backdrop-blur bg-white/60 dark:bg-black/40 border-b">
        <div className="mx-auto max-w-4xl px-4 md:px-6 py-3 flex items-center justify-between">
          <Link
            to="/"
            className="text-sm opacity-75 hover:opacity-100 underline underline-offset-4"
          >
            Home
          </Link>
        

          <h1 className="font-serif text-lg md:text-xl">{chapter.title}</h1>
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label="Дууг Тоглуулах"
            className="rounded border px-3 py-1.5 text-sm hover:opacity-90"
            title="Дууг Тоглуулах"
          >
            {muted ? "🔈 Off" : "🎵 On"}
          </button>
          
        </div>
      </div>
    
<div className="reader-toolbar">
  <button
    className="btn"
    aria-label="Reading settings"
    onClick={() => setShowControls(v => !v)}
    title="Үсэгний Том Жижиг"
  >
    Aa
  </button>
</div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 md:px-6 py-8 md:py-10">
        <AnimatePresence mode="wait">
          <motion.article
            key={chapter.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <div className="prose prose-xl prose-neutral dark:prose-invert max-w-none leading-8 md:leading-9 whitespace-pre-wrap">
              <style>{`
                .prose p:first-of-type:first-letter{
                  float:left;
                  font-size:3.2rem;
                  line-height:1;
                  margin:.18rem .4rem 0 0;
                  font-family:"Playfair Display",serif;
                }
              `}</style>
             <div className="reader-wrap">
  <article className="prose prose-neutral dark:prose-invert reader-prose max-w-none whitespace-pre-wrap">
    {chapter.content}
  </article>
</div>
            
            </div>

            <ChapterNav chapters={chapters} currentIndex={index} />
          </motion.article>
        </AnimatePresence>
    
      </div>
      <InlineReaderControls open={showControls} />
      <InlineLittleUs hue={210} opacity={0.35} speed={46} />
    </main>
  );
}