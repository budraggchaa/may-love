import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";




function pauseAmbientFor(ms = 350) {
  const el = document.documentElement;
  el.classList.add("nav-transitioning");
  setTimeout(() => el.classList.remove("nav-transitioning"), ms);
}

export default function ChapterNav({ chapters, currentIndex }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const total = chapters.length;
  const current = currentIndex + 1;

  // show: first, prev, current-1, current, current+1, next, last (with ellipses)
  const items = useMemo(() => {
    const idxs = new Set([0, total - 1, currentIndex - 1, currentIndex, currentIndex + 1]);
    const list = [...idxs].filter(i => i >= 0 && i < total).sort((a,b)=>a-b);
    const out = [];
    for (let i = 0; i < list.length; i++) {
      out.push(list[i]);
      if (i < list.length - 1 && list[i + 1] - list[i] > 1) out.push("…");
    }
    return out;
  }, [currentIndex, total]);

  const go = (to) => (e) => {
    e.preventDefault();
    pauseAmbientFor();
    navigate(to);
    setOpen(false);
  };

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return chapters;
    return chapters.filter(c =>
      c.title.toLowerCase().includes(s) || (c.subtitle || "").toLowerCase().includes(s)
    );
  }, [q, chapters]);

  return (
    <nav className="mt-12 md:mt-16 flex flex-col items-center gap-4 text-sm relative z-10">
      {/* top row: prev / position / next */}
      <div className="flex items-center gap-3">
        <Link
          to={currentIndex > 0 ? `/read/${chapters[currentIndex - 1].slug}` : "#"}
          onClick={currentIndex > 0 ? go(`/read/${chapters[currentIndex - 1].slug}`) : undefined}
          className={`rounded border px-3 py-1.5 ${currentIndex>0 ? "opacity-90 hover:opacity-100" : "opacity-40 pointer-events-none"}`}
        >
          ← Prev
        </Link>

        <button
          onClick={() => setOpen(true)}
          className="rounded border px-3 py-1.5 bg-white/70 dark:bg-black/40 backdrop-blur"
          title="Open chapter list"
        >
          Chapter {current} / {total}
        </button>

        <Link
          to={currentIndex < total - 1 ? `/read/${chapters[currentIndex + 1].slug}` : "#"}
          onClick={currentIndex < total - 1 ? go(`/read/${chapters[currentIndex + 1].slug}`) : undefined}
          className={`rounded border px-3 py-1.5 ${currentIndex<total-1 ? "opacity-90 hover:opacity-100" : "opacity-40 pointer-events-none"}`}
        >
          Next →
        </Link>
       
      </div>

      {/* compact paginator with ellipses */}
      <div className="flex items-center gap-2 text-xs opacity-80">
        {items.map((it, i) =>
          it === "…" ? (
            <span key={`e${i}`} className="px-1">…</span>
          ) : (
            <Link
              key={chapters[it].slug}
              to={`/read/${chapters[it].slug}`}
              onClick={go(`/read/${chapters[it].slug}`)}
              className={`px-2 py-1 rounded hover:underline underline-offset-4 ${
                it === currentIndex ? "font-semibold" : ""
              }`}
            >
              {it + 1}
            </Link>
          )
        )}
      </div>

      {/* CHAPTER PICKER (modal) */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end md:items-center justify-center"
          aria-modal="true" role="dialog"
        >
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative w-full md:max-w-lg rounded-t-2xl md:rounded-2xl border bg-white/90 dark:bg-black/70 backdrop-blur p-4 max-h-[80vh] overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <input
                autoFocus
                value={q}
                onChange={(e)=>setQ(e.target.value)}
                placeholder="Search chapters…"
                className="w-full rounded border px-3 py-2 bg-white/80 dark:bg-black/40 outline-none"
              />
              <button onClick={()=>setOpen(false)} className="rounded border px-2 py-2">✕</button>
            </div>

            <div className="overflow-auto max-h-[60vh] pr-1">
              <ul className="space-y-1">
                {filtered.map((c, i) => {
                  const idx = chapters.findIndex(x => x.slug === c.slug);
                  const active = idx === currentIndex;
                  return (
                    <li key={c.slug}>
                      <Link
                        to={`/read/${c.slug}`}
                        onClick={go(`/read/${c.slug}`)}
                        className={`block rounded px-3 py-2 hover:bg-black/5 dark:hover:bg-white/5 ${
                          active ? "font-semibold" : ""
                        }`}
                      >
                        <span className="opacity-60 mr-2">#{idx+1}</span>
                        {c.title}
                        {c.subtitle && <span className="opacity-60"> — {c.subtitle}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-3 text-xs opacity-70">
              ↑/↓ to skim, type to search, Enter to jump.
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}