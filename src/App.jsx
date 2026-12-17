import { useEffect, useState } from "react";
import { DATA, NAV, PROJECTS } from "./data";
import { IMG } from "./images";
import SoftIcons from "./components/SoftIcons.jsx";
import Project from "./components/Project.jsx";

const delay = (n) => ({ "--d": n + "s" });

export default function App() {
  const d = DATA;
  const [bg, setBg] = useState("r1");
  const [cur, setCur] = useState("top");

  // Scroll progress, parallax, active section + background, and reveal-on-scroll
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - innerHeight;
        root.style.setProperty("--sy", scrollY);
        root.style.setProperty("--pg", max > 0 ? scrollY / max : 0);
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const active = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { setBg(e.target.dataset.bg); setCur(e.target.dataset.sec); } }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-bg]").forEach((el) => active.observe(el));

    const reveal = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv,.hl").forEach((el) => reveal.observe(el));

    return () => { removeEventListener("scroll", onScroll); active.disconnect(); reveal.disconnect(); };
  }, []);

  return (
    <div>
      <div className="bar" />
      <div className="bgwrap" aria-hidden="true">
        {["r1", "r2", "k1", "k2"].map((k) => (<img key={k} className={"bgi" + (bg === k ? " on" : "")} src={IMG[k]} alt="" />))}
        <div className="shade" />
      </div>

      <nav aria-label="Sections">
        {NAV.map(([id, label]) => (<a key={id} href={"#" + id} className={cur === id ? "cur" : ""}>{label}</a>))}
      </nav>

      <section className="hero" id="top" data-sec="top" data-bg="r1">
        <p className="lab rv">Portfolio · 2026</p>
        <h1 className="rv" style={delay(0.15)}>{d.name}</h1>
        <p className="role rv" style={delay(0.3)}>{d.role}</p>
        <div className="contacts rv" style={delay(0.45)}>
          <a href={"mailto:" + d.email}>{d.email}</a>
          <a href={"tel:" + d.phone}>{d.phone}</a>
        </div>
        <span className="scrollcue">Scroll</span>
      </section>

      <section className="sl two" id="about" data-sec="about" data-bg="k1">
        <div className="rv"><h2 className="hl">Who I am</h2></div>
        <div className="rv" style={delay(0.2)}>
          <p style={{ fontSize: 18 }}>{d.intro}</p>
          <div className="tags"><span>Civil engineering</span><span>Interior design</span><span>Architecture</span><span>Project management</span></div>
        </div>
      </section>

      <section className="sl two" id="education" data-sec="education" data-bg="r2">
        <div className="rv">
          <h2 className="hl">Education</h2>
          {d.education.map(([y, t, s]) => (<div className="row" key={t}><b>{y}</b><div><h3>{t}</h3><p className="mute">{s}</p></div></div>))}
        </div>
        <div className="rv" style={delay(0.2)}>
          <h2 className="hl">Certifications</h2>
          {d.certs.map(([y, t, s]) => (<div className="row" key={t}><b>{y || "—"}</b><div><h3>{t}</h3><p className="mute">{s}</p></div></div>))}
        </div>
      </section>

      <section className="sl" id="skills" data-sec="skills" data-bg="k2">
        <h2 className="hl rv">Software skills</h2>
        <p className="mute rv">Design based and civil based tools.</p>
        <SoftIcons />
      </section>

      <section className="sl two" id="experience" data-sec="experience" data-bg="r1">
        <div className="rv"><h2 className="hl">Experience</h2></div>
        <div>
          <div className="stat rv"><b>2 yr</b>Freelance project management</div>
          <div className="stat rv" style={delay(0.15)}><b>4 mo</b>Internship, New Mangalore Port Authority</div>
        </div>
      </section>

      <div id="projects">
        <div className="pjhead" data-sec="projects" data-bg="r1">
          <p className="lab rv">Selected work</p>
          <h2 className="hl rv" style={{ marginTop: 14 }}>Projects</h2>
          <p className="mute rv">Scroll to move through each project.</p>
        </div>
        {PROJECTS.map((p, i) => (<Project key={p.title} p={p} n={i} />))}
      </div>

      <section className="sl" id="contact" data-sec="contact" data-bg="r2">
        <h2 className="hl rv">Let’s talk about your space</h2>
        <a className="big rv" href={"mailto:" + d.email}>{d.email}</a>
        <a className="big rv" href={"tel:" + d.phone}>{d.phone}</a>
      </section>
      <footer>{d.name} · 2026</footer>
    </div>
  );
}
