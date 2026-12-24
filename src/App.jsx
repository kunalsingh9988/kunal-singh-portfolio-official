import { useCallback, useEffect, useRef, useState } from "react";
import { createEngine } from "./thread/engine.js";
import { CHAPTERS, FRAME_TAGS, WORKS, LINKS, INTRO_TITLE, FINALE_KICKER, WORDMARK, MONOGRAM } from "./data.js";

const pad = (n) => String(n).padStart(2, "0");

/* chapter boundaries in scroll progress — aligned with engine env windows */
const SEGS = [
  { at: 0.035, ch: 0 },   // 01 One person
  { at: 0.185, ch: 1 },   // 02 Design as we know it is dead
  { at: 0.34, ch: 2 },    // 03 A new frame of mind
  { at: 0.5, ch: 3 },     // 04 The work
  { at: 0.67, ch: 4 },    // 05 Shipped
  { at: 0.82, ch: 5 },    // 06 What's next
  { at: 0.93, ch: 6 },    // finale
];
const TAGS_ON = [0.375, 0.485];
const WORK_ON = [0.52, 0.665];
const JUMPS = [0.06, 0.21, 0.37, 0.53, 0.7, 0.85];

const jumpTo = (i) => {
  if (i < 0) return window.scrollTo({ top: 0, behavior: "smooth" });
  const total = document.documentElement.scrollHeight - innerHeight;
  window.scrollTo({ top: total * JUMPS[Math.min(i, JUMPS.length - 1)], behavior: "smooth" });
};

class AmbientSound {
  ctx = null;
  gain = null;
  start() {
    if (this.ctx) { this.ctx.resume(); if (this.gain) this.gain.gain.setTargetAtTime(0.05, this.ctx.currentTime, 0.8); return; }
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);
    const mk = (freq, type, g) => {
      const o = ctx.createOscillator();
      o.type = type; o.frequency.value = freq;
      const og = ctx.createGain(); og.gain.value = g;
      o.connect(og); og.connect(gain); o.start();
    };
    mk(55, "sine", 0.5);
    mk(110.4, "sine", 0.22);
    mk(220.8, "triangle", 0.05);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lg = ctx.createGain(); lg.gain.value = 0.015;
    lfo.connect(lg); lg.connect(gain.gain); lfo.start();
    gain.gain.setTargetAtTime(0.05, ctx.currentTime, 1.2);
    this.ctx = ctx; this.gain = gain;
  }
  stop() {
    if (this.gain) this.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.4);
  }
}

export default function App() {
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [modal, setModal] = useState({ open: false, w: 0, m: 0 });

  const refs = useRef({});
  const sound = useRef(new AmbientSound());
  const R = (id) => (el) => { refs.current[id] = el; };

  /* ---------------- engine + scroll orchestration ---------------- */
  useEffect(() => {
    const engine = createEngine(refs.current.gl);
    const scrollEl = refs.current.scroll;
    const setScrollH = () => { scrollEl.style.height = `${innerHeight * 26}px`; };
    setScrollH();

    const ui = {
      countNow: refs.current.countNow,
      chapter: refs.current.chapter,
      chNum: refs.current.chNum,
      chRule: refs.current.chRule,
      chTitle: refs.current.chTitle,
      chLine: refs.current.chLine,
      chStats: refs.current.chStats,
      intro: refs.current.intro,
      finale: refs.current.finale,
      cue: refs.current.cue,
      railFill: refs.current.railFill,
      rail: refs.current.rail,
      footer: refs.current.footer,
      telScroll: refs.current.telScroll,
      telScrollBar: refs.current.telScrollBar,
      telFps: refs.current.telFps,
      telPos: refs.current.telPos,
      tagBox: refs.current.frameTags,
    };
    const railLinks = [...ui.rail.querySelectorAll("a")];
    const indexLinks = [...refs.current.indexEl.querySelectorAll("a")];
    const tagEls = [...ui.tagBox.querySelectorAll(".ft-tag")];
    const workEls = [...refs.current.workLabels.querySelectorAll(".wl")];

    /* chapter switching */
    let current = -2;
    const setChapter = (idx) => {
      if (idx === current) return;
      current = idx;
      const ch = ui.chapter;
      ch.classList.remove("on");
      if (idx < 0 || idx > 5) {
        ui.countNow.textContent = idx === 6 ? "06" : "00";
        railLinks.forEach((a) => a.classList.remove("on"));
        indexLinks.forEach((a) => a.classList.remove("on"));
        return;
      }
      const c = CHAPTERS[idx];
      ui.countNow.textContent = pad(idx + 1);
      ui.chNum.textContent = pad(idx + 1);
      let ci = 0;
      ui.chTitle.innerHTML = c.title
        .split(" ")
        .map((w) => `<span class="ch-word">${[...w].map((x) => `<span class="ch-char" style="--i:${ci++}">${x}</span>`).join("")}</span>`)
        .join(" ");
      ui.chLine.textContent = c.line;
      ui.chLine.hidden = !c.line;
      if (c.stats) {
        ui.chStats.hidden = false;
        ui.chStats.innerHTML = c.stats
          .map(([dt, dd], j) => `<div style="--j:${j}"><dt>${dt}</dt><dd>${dd}</dd></div>`)
          .join("");
      } else ui.chStats.hidden = true;
      railLinks.forEach((a, i) => a.classList.toggle("on", i === idx));
      indexLinks.forEach((a, i) => a.classList.toggle("on", i === idx));
      requestAnimationFrame(() => requestAnimationFrame(() => ch.classList.add("on")));
    };

    /* work labels */
    let curWork = -1;
    const setWork = (idx) => {
      if (idx === curWork) return;
      curWork = idx;
      document.body.classList.toggle("work-card", idx >= 0);
      workEls.forEach((el, i) => el.classList.toggle("on", i === idx));
    };

    let tagsOn = false;
    const setTags = (on) => {
      if (on === tagsOn) return;
      tagsOn = on;
      document.body.classList.toggle("frame-tags-on", on);
      tagEls.forEach((el) => el.classList.toggle("on", on));
    };

    const proj = { x: 0, y: 0, behind: false };
    let telT = 0;
    let last;
    let raf;

    const loop = (now) => {
      const dt = last === undefined ? 0.016 : Math.min(0.05, (now - last) / 1000);
      last = now;
      engine.update(dt);
      engine.render();

      const p = engine.progress;
      let idx = -1;
      for (const s of SEGS) if (p >= s.at) idx = s.ch;
      setChapter(idx);
      ui.intro.classList.toggle("off", p > 0.045);
      ui.finale.classList.toggle("on", idx === 6);
      ui.cue.style.opacity = p < 0.02 ? 1 : 0;
      ui.railFill.style.transform = `scaleY(${p})`;
      ui.chRule.style.setProperty("--p", String(Math.min(1, p * 1.06)));

      if (p >= WORK_ON[0] && p <= WORK_ON[1]) {
        const t = (p - WORK_ON[0]) / (WORK_ON[1] - WORK_ON[0]);
        setWork(Math.min(WORKS.length - 1, Math.floor(t * WORKS.length)));
      } else setWork(-1);

      const tags = p >= TAGS_ON[0] && p <= TAGS_ON[1];
      setTags(tags);
      if (tags) {
        tagEls.forEach((el, i) => {
          engine.project(engine.tagAnchors[i], proj);
          el.style.left = `${proj.x}px`;
          el.style.top = `${proj.y}px`;
          el.style.opacity = proj.behind ? 0 : "";
        });
      }

      telT += dt;
      if (telT > 0.2) {
        telT = 0;
        ui.telScroll.textContent = `${Math.round(p * 100)}%`;
        ui.telScrollBar.style.transform = `scaleX(${p})`;
        ui.telFps.textContent = String(Math.round(engine.fps));
        ui.telPos.textContent = idx >= 0 && idx <= 5 ? pad(idx + 1) : idx === 6 ? "06" : "00";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      engine.progress = Math.min(1, Math.max(0, scrollY / total));
    };
    addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => { engine.resize(); setScrollH(); };
    addEventListener("resize", onResize);
    const mm = (e) => engine.setMouse(e.clientX, e.clientY);
    addEventListener("mousemove", mm);

    const io = new IntersectionObserver(
      ([e]) => document.body.classList.toggle("footer-on", e.intersectionRatio > 0.12),
      { threshold: [0, 0.12, 0.4] }
    );
    io.observe(ui.footer);

    /* cursor */
    const dot = refs.current.cDot, ring = refs.current.cRing, cur = refs.current.cursor;
    let cx = -100, cy = -100, rx = -100, ry = -100;
    const cm = (e) => { cx = e.clientX; cy = e.clientY; };
    addEventListener("mousemove", cm);
    const hov = (e) => document.body.classList.toggle("hovering", !!e.target.closest("a,button,.wl"));
    addEventListener("mouseover", hov);
    const leave = () => cur.classList.add("away");
    const enter2 = () => cur.classList.remove("away");
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter2);
    let raf2;
    const curLoop = () => {
      rx += (cx - rx) * 0.16; ry += (cy - ry) * 0.16;
      dot.style.transform = `translate(${cx}px,${cy}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      raf2 = requestAnimationFrame(curLoop);
    };
    raf2 = requestAnimationFrame(curLoop);

    /* loader progress */
    let lp = 0;
    const lt = setInterval(() => {
      lp = Math.min(100, lp + 4 + Math.random() * 9);
      setLoadPct(Math.floor(lp));
      if (lp >= 100) { clearInterval(lt); setReady(true); }
    }, 70);

    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(raf2);
      clearInterval(lt);
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      removeEventListener("mousemove", mm);
      removeEventListener("mousemove", cm);
      removeEventListener("mouseover", hov);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter2);
      engine.dispose();
    };
  }, []);

  /* ---------------- enter / sound ---------------- */
  const enter = (withSound) => {
    document.documentElement.classList.remove("gate");
    setEntered(true);
    if (withSound) { sound.current.start(); setSoundOn(true); }
  };
  const toggleSound = () => {
    if (soundOn) { sound.current.stop(); setSoundOn(false); }
    else { sound.current.start(); setSoundOn(true); }
  };

  /* ---------------- modal ---------------- */
  const work = WORKS[modal.w];
  const mediaCount = work.media.length;
  const step = useCallback((d) => setModal((m) => ({ ...m, m: (m.m + d + mediaCount) % mediaCount })), [mediaCount]);
  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", modal.open);
    if (!modal.open) return;
    const kd = (e) => {
      if (e.key === "Escape") setModal((m) => ({ ...m, open: false }));
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", kd);
    return () => removeEventListener("keydown", kd);
  }, [modal.open, mediaCount, step]);

  const media = work.media[modal.m];

  return (
    <>
      <canvas id="gl" ref={R("gl")} aria-hidden="true" />
      <div id="scroll" ref={R("scroll")} aria-hidden="true" />

      <footer className="footer" id="footer" ref={R("footer")}>
        <div className="ft-bar">
          <div className="ft-l">
            <p className="ft-kick mono"><span className="ft-dot" aria-hidden="true"></span>Open for new work · 2026</p>
            <h2 className="ft-title">Let’s build <em>what’s next.</em></h2>
          </div>
          <div className="ft-r">
            <div className="ft-cta">
              <a className="ft-mail" href={`mailto:${LINKS.email}?subject=Project%20enquiry`}>{LINKS.email}<span aria-hidden="true">→</span></a>
              <a className="ft-book" href={`mailto:${LINKS.email}?subject=Call%20request`}>Book a call</a>
            </div>
            <nav className="ft-links mono" aria-label="Elsewhere">
              <a href={LINKS.portfolio} target="_blank" rel="noopener">Portfolio ↗</a>
              <a href={LINKS.x} target="_blank" rel="noopener">X ↗</a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a href={LINKS.behance} target="_blank" rel="noopener">Behance ↗</a>
            </nav>
          </div>
          <div className="ft-base mono">
            <span>© 2026 {WORDMARK}</span>
            <button className="ft-again mono" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Begin again ↑</button>
          </div>
        </div>
      </footer>

      <main id="ui">
        <header className="top">
          <a className="mark" href="#" onClick={(e) => { e.preventDefault(); jumpTo(-1); }} aria-label="One Thread — back to start">
            <span className="mark-pic" aria-hidden="true"><img src={LINKS.avatar} alt="" onError={(e) => e.target.remove()} /><b>{MONOGRAM}</b></span>
            <span className="mark-word">{WORDMARK}</span>
          </a>
          <div className="counter mono" aria-live="polite"><span id="count-now" ref={R("countNow")}>00</span><span className="counter-sep">/</span><span>{pad(CHAPTERS.length)}</span></div>
          <div className="top-r">
            <button className={`sound-btn mono ${soundOn ? "on" : ""}`} onClick={toggleSound} aria-pressed={soundOn} aria-label="Sound">Sound <span>{soundOn ? "on" : "off"}</span></button>
          </div>
        </header>

        <section className="intro" ref={R("intro")}>
          <h1 className="intro-title">{INTRO_TITLE}</h1>
          <p className="intro-now"><i aria-hidden="true"></i>Open for new work<em style={{ fontStyle: "normal", color: "var(--ink-3)" }}>·</em><a href={`mailto:${LINKS.email}?subject=Project%20enquiry`}>{LINKS.email}</a></p>
        </section>

        <section className="chapter" ref={R("chapter")} aria-live="polite">
          <div className="ch-meta mono"><span className="ch-num" ref={R("chNum")}>01</span><span className="ch-rule" ref={R("chRule")}></span><span className="ch-kicker">Chapter</span></div>
          <h2 className="ch-title" ref={R("chTitle")}></h2>
          <p className="ch-line" ref={R("chLine")}></p>
          <dl className="ch-stats" ref={R("chStats")}></dl>
        </section>

        <div className="work-labels" ref={R("workLabels")}>
          {WORKS.map((w, i) => (
            <button key={w.id} className="wl" style={{ "--pc": w.color }} onClick={() => setModal({ open: true, w: i, m: 0 })}>
              <span className="wl-row mono"><span className="wl-num">{pad(i + 1)}</span><i className="wl-rule"></i><span>{w.tag}</span></span>
              <span className="wl-name">{w.name}</span>
              <span className="wl-cta mono">View work <i>↗</i></span>
            </button>
          ))}
        </div>

        <div className="frame-tags" ref={R("frameTags")} aria-hidden="true">
          {FRAME_TAGS.map((label, i) => (
            <div key={label} className={`ft-tag ${i % 2 ? "l" : "r"}`}>
              <i className="ft-dot"></i><i className="ft-lead"></i><span>{label}</span>
            </div>
          ))}
        </div>

        <section className="finale" ref={R("finale")}>
          <p className="finale-kicker mono">{FINALE_KICKER}</p>
          <h2 className="finale-title">One person. <em>One thread.</em></h2>
        </section>

        <nav className="rail" ref={R("rail")} aria-label="Chapters">
          <i className="rail-fill" ref={R("railFill")}></i>
          {CHAPTERS.map((c, i) => (
            <a key={c.id} href="#" style={{ top: `${8 + (i / (CHAPTERS.length - 1)) * 84}%` }}
              aria-label={`Chapter ${i + 1}: ${c.title}`}
              onClick={(e) => { e.preventDefault(); jumpTo(i); }}>
              <span>{pad(i + 1)} {c.title}</span>
            </a>
          ))}
        </nav>

        <div className="scroll-cue mono" ref={R("cue")}><span>Scroll</span><i></i></div>

        <div className="telemetry mono">
          <div><span className="k">POS</span><span ref={R("telPos")}>00</span><span className="k k2">SCR</span><span ref={R("telScroll")}>0%</span><span className="bar"><i ref={R("telScrollBar")}></i></span><span className="k k2">FPS</span><span ref={R("telFps")}>60</span></div>
        </div>

        <div className="basic">
          <a className="basic-pill basic-x" href={LINKS.x} target="_blank" rel="noopener" aria-label="Kunal on X"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
          <a className="basic-pill basic-book" href={`mailto:${LINKS.email}?subject=Call%20request`}>Book a call</a>
          <a className="basic-pill basic-go" href={LINKS.portfolio} target="_blank" rel="noopener" aria-label="Visit my basic portfolio">Visit basic portfolio<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
        </div>

        <nav className="index open" ref={R("indexEl")}>
          <ol>
            {CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <a href="#" onClick={(e) => { e.preventDefault(); jumpTo(i); }}><small>{pad(i + 1)}</small>{c.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </main>

      <div className={`work-modal ${modal.open ? "open" : ""}`} role="dialog" aria-modal="true" aria-labelledby="wm-title" aria-hidden={!modal.open} style={{ "--pc": work.color }}>
        <div className="wm-backdrop" onClick={() => setModal((m) => ({ ...m, open: false }))}></div>
        <article className="wm-glass">
          <header className="wm-head">
            <div className="wm-meta mono"><span id="wm-num">{pad(modal.w + 1)}</span><i className="wm-rule"></i><span>{work.tag}</span></div>
            <h3 className="wm-title" id="wm-title">{work.name}</h3>
            <p className="wm-desc" id="wm-desc">{work.desc}</p>
            <button className="wm-close" onClick={() => setModal((m) => ({ ...m, open: false }))} aria-label="Close"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg></button>
          </header>
          <div className="wm-stage">
            <img key={media.src} src={media.src} alt={media.label} />
            {media.label && <span className="wm-cap">{media.label}</span>}
          </div>
          <footer className="wm-foot">
            <div className="wm-thumbs">
              {work.media.map((m, i) => (
                <button key={m.src} className={`wm-thumb ${i === modal.m ? "on" : ""}`} style={{ backgroundImage: `url(${m.src})` }} aria-label={m.label || `${work.name} — ${i + 1}`} onClick={() => setModal((mm) => ({ ...mm, m: i }))} />
              ))}
            </div>
            <nav className="wm-nav" aria-label="Media">
              <button onClick={() => step(-1)} aria-label="Previous">←</button>
              <button onClick={() => step(1)} aria-label="Next">→</button>
            </nav>
          </footer>
        </article>
      </div>

      <div id="loader" className={`${ready ? "ready" : ""} ${entered ? "done" : ""}`}>
        <div className="loader-inner">
          <p className="mono loader-k">Tying the thread</p>
          <div className="loader-bar"><i style={{ transform: `scaleX(${loadPct / 100})` }}></i></div>
          <p className="mono loader-p">{String(loadPct).padStart(3, "0")}</p>
          <p className="mono loader-phones">Best with headphones</p>
          <div className="loader-enter">
            <button className="enter-btn on" onClick={() => enter(true)}>Enter with sound</button>
            <button className="enter-btn" onClick={() => enter(false)}>Enter muted</button>
          </div>
        </div>
      </div>

      <div id="cursor" ref={R("cursor")} aria-hidden="true"><i className="c-dot" ref={R("cDot")}></i><i className="c-ring" ref={R("cRing")}></i></div>
    </>
  );
}
