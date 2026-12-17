import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { PROJECTS } from "../data";
import { IMG } from "../images";
import { getPanoramaImage } from "../panoramas";
import PanoramaViewer from "./PanoramaViewer.jsx";

export default function Project({ p, n }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const panorama = getPanoramaImage(p.panoramaImage);
  const c = p.pages.length;
  const go = (k) => setI((v) => (v + k + c) % c);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, c]);

  const [key, caption] = p.pages[i];

  return (
    <section className={"pj" + (p.draw ? " dr" : "") + (panorama ? " has-tour" : "")} id={"project-" + (n + 1)} data-sec="projects" data-bg={p.bg}>
      <div className="stage">
        <img key={key} src={IMG[key]} alt={caption} role="button" tabIndex={0} aria-label={`Open image: ${caption}`} onClick={() => setOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setOpen(true); } }} />
        {c > 1 && <div className="ctl">
          <div className="th">
            {c > 1 && p.pages.map(([k, t], j) => (
              <button key={k} className={j === i ? "a" : ""} onClick={() => setI(j)} aria-label={t}><img src={IMG[k]} alt="" /></button>
            ))}
          </div>
          {c > 1 && (
            <div className="ar">
              <button onClick={() => go(-1)} aria-label="Previous">←</button>
              <span>{i + 1} / {c}</span>
              <button onClick={() => go(1)} aria-label="Next">→</button>
            </div>
          )}
        </div>}
      </div>

      <aside className="det rv">
        <span className="n">{String(n + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
        <h3>{p.title}</h3>
        <p className="mute" style={{ fontSize: 12 }}>{p.meta}</p>
        <p>{p.text}</p>
        <p className="chips">{p.chips.join("  ·  ")}</p>
        {p.palette && (
          <div className="pal">
            {p.palette.map((x) => (<div className="sw" key={x}><i style={{ background: "#" + x }} />{x}</div>))}
          </div>
        )}
        <p className="cap">{caption}</p>
        {panorama && <button type="button" className="tour-trigger" onClick={() => setTourOpen(true)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
          Explore in 360° <span aria-hidden="true">↗</span>
        </button>}
      </aside>

      {tourOpen && panorama && <PanoramaViewer project={p} image={panorama} onClose={() => setTourOpen(false)} />}

      {open && createPortal(
        <div className="lb" role="dialog" aria-modal="true" aria-label={caption}>
          <div className="top">
            <span>{p.title}: {caption}</span>
            <div>
              {c > 1 && (<><button onClick={() => go(-1)}>Previous</button><button onClick={() => go(1)}>Next</button></>)}
              <button onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>
          <div className="view"><img src={IMG[key]} alt={caption} /></div>
        </div>,
        document.body
      )}
    </section>
  );
}
