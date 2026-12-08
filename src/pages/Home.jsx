import { useEffect, useRef, useState } from "react";
import { Btn, Reveal, SectionHead, WorkRow, Faq } from "../components/ui.jsx";
import { projects, services, xp, skills, faqs, testimonials } from "../data.js";
import { clientProjects } from "../clientProjects.js";

/* ================= HERO ================= */

const BURSTS = ["☕", "💡", "🚀", "✨", "💜", "🎉"];

function Character() {
  const ref = useRef(null);
  const [pop, setPop] = useState(false);
  const [burst, setBurst] = useState("☕");

  const tilt = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 10}deg) translateZ(0)`;
  };
  const untilt = () => { if (ref.current) ref.current.style.transform = ""; };

  const click = () => {
    setBurst(BURSTS[Math.floor(Math.random() * BURSTS.length)]);
    setPop(true);
    setTimeout(() => setPop(false), 720);
  };

  return (
    <div className="char-wrap" onMouseMove={tilt} onMouseLeave={untilt}>
      <span className="char-hint">psst… click me! ↙</span>
      <span className="spark s1">✦</span>
      <span className="spark s2">✧</span>
      <span className="spark s3">✦</span>
      <div ref={ref} className={`char-card${pop ? " pop" : ""}`} onClick={click} role="button" aria-label="Kunal says hi" tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && click()}>
        <img src="/assets/kunal-avatar.jpg" alt="Kunal Singh" />
        <span className="burst">{burst}</span>
        <span className="tag">☕ fueled by coffee</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <div className="shell hero-inner">
        <div>
          <Reveal><p className="hero-role">UX Design · Project Management · Shipped with ♥</p></Reveal>
          <Reveal delay={80}>
            <h1 className="hero-hello">Hey, I’m <span className="serif">Kunal</span> — I design products people actually ship.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="hero-sub">
              UX designer &amp; project manager creating intuitive apps, storefronts and
              interfaces for startups and brands — then managing them all the way to launch.
            </p>
          </Reveal>
          <Reveal delay={240} className="hero-actions">
            <Btn to="/projects">See my work ↗</Btn>
            <Btn to="/contact" className="ghost">Let’s talk</Btn>
          </Reveal>
          <Reveal delay={320} className="hero-meta">
            <span className="m"><b>80+</b> projects shipped</span>
            <span className="m"><b>2.5+</b> years experience</span>
            <span className="m"><b>∞</b> coffee consumed</span>
          </Reveal>
        </div>
        <Reveal delay={200}><Character /></Reveal>
      </div>
      <div className="shell">
        <div className="scroll-hint"><span className="dot" />SCROLL</div>
      </div>
    </header>
  );
}

/* ================= TRUSTED MARQUEE ================= */

const GLYPHS = ["✦", "◆", "★", "✧", "❖", "●"];
const CLIENTS = [
  "Riverhouse", "Phimetric", "AdagioVR", "IgniteNow.AI", "Deep Lure",
  "Cyberminds", "Creowis", "Carbonero", "My Tawa", "Divined Grove",
];

function Trusted() {
  return (
    <div className="trusted">
      <span className="lab">TRUSTED BY TEAMS &amp; BRANDS I’VE SHIPPED WITH</span>
      <div className="marq">
        <div className="track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span className="t-chip" key={i}><span className="g">{GLYPHS[i % GLYPHS.length]}</span>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= SELECTED WORKS ================= */

const FEATURED = [
  projects[0], clientProjects[0], projects[3], clientProjects[3],
  projects[2], clientProjects[1], projects[4], projects[1],
].map((p, i) => ({ ...p, year: i < 4 ? "2025" : "2024" }));

function Works() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <SectionHead
          num="01 / SELECTED WORKS"
          title={<>Work that <span className="serif">shipped.</span></>}
          sub="Apps, storefronts and product interfaces designed and delivered end-to-end — every one of them live and in use."
        />
        <div className="num-list">
          {FEATURED.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <WorkRow p={p} i={i} total={FEATURED.length} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= SERVICES ================= */

const SERVICE_TAGS = {
  "UX/UI Design": "User research · Wireframes · Prototypes",
  "Framer Development": "Custom builds · CMS · Animations",
  "Website Design": "Marketing sites · Landing pages · SEO-ready",
  "Mobile App Design": "iOS & Android · Design systems · Handoff",
  "Project Management": "Scoping · Milestones · Delivery",
  "Brand & Logo Design": "Identity · Guidelines · Assets",
  "UX Research & Audits": "Heuristics · Testing · Reports",
  "Graphic Design": "Social · Ads · Marketing creatives",
};

function Services() {
  const list = services.slice(0, 5);
  return (
    <section className="section" id="services">
      <div className="shell">
        <SectionHead
          num="02 / SERVICES"
          title={<>What I <span className="serif">do.</span></>}
          sub="Design and delivery under one roof — pick a lane or take the whole journey."
        />
        <div className="num-list">
          {list.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <a className="srow" href={`mailto:kusing51@gmail.com?subject=${encodeURIComponent("Let's talk — " + s.title)}`}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <span className="tags">{SERVICE_TAGS[s.title] || s.desc}</span>
                <span className="cta">LET’S TALK →</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CTA BAND ================= */

function CtaBand() {
  return (
    <section className="cta-band" id="contact">
      <div className="shell">
        <Reveal>
          <h2>Got a project? Let’s make <span className="serif">something fun.</span></h2>
        </Reveal>
        <Reveal delay={100}>
          <a className="cta-mail" href="mailto:kusing51@gmail.com">kusing51@gmail.com</a>
        </Reveal>
        <Reveal delay={180} className="cta-actions">
          <Btn to="/projects" className="tint">All projects ↗</Btn>
          <Btn to="/contact" className="ghost">Contact page →</Btn>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= RESUME ================= */

const XP_DESC = {
  "Riverhouse Technologies": "Leading UI/UX across client products — interfaces, design systems and delivery.",
  "Phimetric": "Founded a design studio shipping Framer sites, brands and product design worldwide.",
  "Creowis": "UX design across client products — research through polished delivery.",
};

function Resume() {
  return (
    <section className="section" id="resume">
      <div className="shell">
        <SectionHead
          num="03 / RÉSUMÉ"
          title={<span className="serif">Résumé</span>}
        />
        <div className="resume-grid">
          <Reveal className="xp-card">
            {xp.map((x) => (
              <div className="xp-item" key={x.org + x.role}>
                <span className="when">{x.when.replace(/'/g, "’").toUpperCase()}</span>
                <h4>{x.role} · {x.org}</h4>
                <p>{XP_DESC[x.org] || ""}</p>
              </div>
            ))}
          </Reveal>
          <div>
            <Reveal delay={100} className="edu-card">
              <h5>Skills</h5>
              <div className="skill-chips">
                {skills.map((s) => <span key={s}>{s}</span>)}
              </div>
            </Reveal>
            <Reveal delay={160} className="edu-card">
              <h5>Education &amp; Languages</h5>
              <p><b>B.Tech, Computer Science</b> — engineering grad turned designer</p>
              <p>English — fluent · Hindi — native</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= TESTIMONIALS ================= */

const INI = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function Testimonials() {
  return (
    <section className="section" id="kind-words">
      <div className="shell">
        <SectionHead
          num="04 / KIND WORDS"
          title={<>Testimonials<span className="serif">.</span></>}
          sub="What founders and teams say after shipping with me."
        />
        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80} className="testi-card">
              <span className="q">“</span>
              <p>{t.quote}</p>
              <div className="who">
                <span className="ava">{INI(t.name)}</span>
                <div><b>{t.name}</b><span>{t.role}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PRICING ================= */

const PLANS = [
  {
    name: "Per Project",
    per: "Fixed Scope",
    desc: "Perfect for a focused sprint — an app flow, a storefront, a full website redesign.",
    feats: ["Fixed scope & milestones", "Weekly progress updates", "Fixed price guarantee", "Post-launch polish pass"],
    pop: false,
    cta: "mailto:kusing51@gmail.com?subject=Price%20request%20—%20Per%20Project",
  },
  {
    name: "Per Month",
    per: "Ongoing Partner",
    desc: "A dedicated design + PM partner for continuous product work, campaigns and launches.",
    feats: ["Unlimited design requests", "Priority turnarounds", "Project management included", "Pause anytime"],
    pop: true,
    cta: "mailto:kusing51@gmail.com?subject=Price%20request%20—%20Per%20Month",
  },
];

function Plans() {
  return (
    <section className="section" id="plans">
      <div className="shell">
        <SectionHead
          center
          num="05 / WORK WITH ME"
          title={<>Flexible plans<span className="serif">.</span></>}
          sub="Choose a plan that fits your needs — whether you’re starting out or scaling. Pricing is flexible, transparent and built to grow with you."
        />
        <div className="plan-grid">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90} className={`plan${p.pop ? " pop" : ""}`}>
              {p.pop && <span className="flag">POPULAR ★</span>}
              <h3>{p.name}</h3>
              <span className="per">{p.per}</span>
              <p className="desc">{p.desc}</p>
              <ul>
                {p.feats.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="row">
                <a className={`btn${p.pop ? "" : " tint"}`} href={p.cta}>Ask for price</a>
                <Btn to="/contact" className="ghost">Book now →</Btn>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="move-hint">✦ no hidden fees — ever ✦</div>
      </div>
    </section>
  );
}

/* ================= FAQ ================= */

function Faqs() {
  return (
    <section className="section" id="faq">
      <div className="shell">
        <SectionHead
          center
          num="06 / QUICK ANSWERS"
          title={<>FAQs<span className="serif">.</span></>}
          sub="Clear answers to common questions about my process and services."
        />
        <div className="faq-list">
          {faqs.slice(0, 6).map((f, i) => (
            <Reveal key={f.q} delay={i * 50}><Faq q={f.q} a={f.a} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= MINI GAME — Deadline Rush ================= */

const ITEMS = [
  { ch: "☕", pts: 1, w: 0.42 },
  { ch: "💡", pts: 3, w: 0.33 },
  { ch: "📄", pts: -1, w: 0.25, rev: true },
];
const pick = () => {
  const r = Math.random();
  let acc = 0;
  for (const it of ITEMS) { acc += it.w; if (r <= acc) return it; }
  return ITEMS[0];
};

function spawnItem(arena, items) {
  const cfg = pick();
  const el = document.createElement("span");
  el.className = "item";
  el.textContent = cfg.ch;
  const x = 6 + Math.random() * 88;
  el.style.left = x + "%";
  el.style.top = "-34px";
  arena.appendChild(el);
  items.push({ el, x, y: -34, v: 2.4 + Math.random() * 2.2, pts: cfg.pts, rev: cfg.rev });
}

function MiniGame() {
  const arenaRef = useRef(null);
  const playerRef = useRef(null);
  const state = useRef({ playing: false, score: 0, lives: 3, time: 30, x: 50, items: [], raf: 0, spawn: 0, timer: 0, phase: "idle" });
  const [hud, setHud] = useState({ score: 0, time: 30, lives: 3, phase: "idle" });

  const sync = () => setHud({ score: state.current.score, time: state.current.time, lives: state.current.lives, phase: state.current.phase });

  const end = (phase) => {
    const s = state.current;
    s.playing = false; s.phase = phase;
    cancelAnimationFrame(s.raf);
    clearInterval(s.timer);
    s.items.forEach((it) => it.el?.remove());
    s.items = [];
    sync();
  };

  const tick = (t) => {
    const s = state.current;
    if (!s.playing) return;
    const arena = arenaRef.current;
    if (!arena) return;
    const W = arena.clientWidth, H = arena.clientHeight;
    if (t - s.spawn > 620) {
      s.spawn = t;
      spawnItem(arena, s.items);
    }
    const px = (s.x / 100) * W;
    for (const it of s.items) {
      it.y += it.v;
      it.el.style.top = it.y + "px";
      const ix = (it.x / 100) * W;
      if (it.y > H - 62 && it.y < H - 8 && Math.abs(ix - px) < 44) {
        it.hit = true;
        it.el.remove();
        if (it.rev) { s.lives -= 1; } else { s.score += it.pts; }
      } else if (it.y > H + 30) {
        it.hit = true;
        it.el.remove();
      }
    }
    s.items = s.items.filter((it) => !it.hit);
    if (s.lives <= 0) return end("out");
    s.raf = requestAnimationFrame(tick);
  };

  const start = () => {
    const s = state.current;
    s.playing = true; s.phase = "play";
    s.score = 0; s.lives = 3; s.time = 30;
    s.items.forEach((it) => it.el?.remove());
    s.items = [];
    s.spawn = 0;
    sync();
    s.raf = requestAnimationFrame(tick);
    s.timer = setInterval(() => {
      s.time -= 1;
      sync();
      if (s.time <= 0) { clearInterval(s.timer); end("done"); }
    }, 1000);
  };

  useEffect(() => () => { cancelAnimationFrame(state.current.raf); clearInterval(state.current.timer); }, []);

  const move = (clientX) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const r = arena.getBoundingClientRect();
    state.current.x = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
    if (playerRef.current) playerRef.current.style.left = state.current.x + "%";
  };

  return (
    <section className="section" id="game" style={{ paddingBottom: 40 }}>
      <div className="shell">
        <Reveal className="game">
          <div className="hud">
            <span className="cell">SCORE <b className="lav">{String(hud.score).padStart(3, "0")}</b></span>
            <span className="cell">TIME <b>{hud.time}</b></span>
            <span className="cell">LIVES <b className="pnk">{"♥".repeat(Math.max(0, hud.lives)) || "—"}</b></span>
            <span className="mini-tag">MINI GAME</span>
          </div>
          <h3>Deadline Rush ☕</h3>
          <p className="sec-sub" style={{ margin: 0, maxWidth: 560 }}>
            Keep Kunal caffeinated before the deadline. Catch the coffee and the big
            ideas — and dodge those last-minute client revisions.
          </p>
          <div className="legend">
            <span><b>☕</b> coffee +1</span>
            <span><b>💡</b> idea +3</span>
            <span><b>📄</b> revision −1 life</span>
          </div>
          <div
            ref={arenaRef}
            className="arena"
            onMouseMove={(e) => hud.phase === "play" && move(e.clientX)}
            onTouchMove={(e) => hud.phase === "play" && move(e.touches[0].clientX)}
          >
            <span ref={playerRef} className="player" style={{ left: "50%" }}>🧑🏽‍💻</span>
            {hud.phase !== "play" && (
              <div className="overlay">
                <span className="big">
                  {hud.phase === "done" ? `Done! Score ${hud.score} — ship it 🚀` :
                   hud.phase === "out" ? `Out of lives at ${hud.score} pts 📄` :
                   "Ready to play?"}
                </span>
                <span className="sm">Move your mouse (or finger) to catch the good stuff. 30 seconds on the clock.</span>
                <button className="btn pink" onClick={start}>Play · 30s</button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */

export default function Home() {
  return (
    <>
      <Hero />
      <Trusted />
      <Works />
      <Services />
      <CtaBand />
      <Resume />
      <Testimonials />
      <Plans />
      <Faqs />
      <MiniGame />
    </>
  );
}
