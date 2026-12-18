import { useEffect, useRef, useState } from "react";
import {
  Btn, Reveal, SectionHead, WorkCard, InquiryForm,
  StickerSparkle, StickerSun, StickerHeart, StickerBolt, StickerStar, Icon,
} from "../components/ui.jsx";
import { projects, extraProjects, steps } from "../data.js";
import { clientProjects } from "../clientProjects.js";

/* ================= HERO ================= */

// 7-card fanned deck — matches the reference geometry (translate px + rotate deg)
const DECK = [
  { img: "/assets/w-living-morning-health.jpg", x: 368,    y: -15.7, r: 12 },
  { img: "/assets/d-evculture.png",             x: 232.4,  y: 9.7,   r: 7 },
  { img: "/assets/w-the-fresh-fit.jpg",         x: 105.3,  y: -3.6,  r: 4 },
  { img: "/assets/w-stray-dog-clothing.jpg",    x: 0,      y: 0,     r: 0 },
  { img: "/assets/d-deeplure.png",              x: -109,   y: 2.4,   r: -5 },
  { img: "/assets/w-nature-identity.jpg",       x: -220.3, y: -10.9, r: -8 },
  { img: "/assets/w-lumaniq.jpg",               x: -343.8, y: -4.8,  r: -12 },
];

function Hero() {
  return (
    <header className="hero" id="hero">
      <div className="hero-inner">
        <Reveal className="hl-row">
          <StickerSparkle size={64} rotate={-12} className="hl-st" />
          <h1 className="hl">Designing products that</h1>
          <span className="head-pill emerald" style={{ transform: "rotate(25deg)" }}>
            <Icon name="sparkle" size={15} />
            <span>UI·UX</span>
          </span>
        </Reveal>
        <Reveal className="hl-row" delay={110}>
          <StickerSun size={66} rotate={14} className="hl-st" />
          <h1 className="hl">ship on time.</h1>
          <StickerHeart size={58} rotate={10} className="hl-st" />
        </Reveal>

        <Reveal className="deck" delay={220}>
          <div className="deck-stage">
            {DECK.map((c, i) => (
              <a
                href="#work"
                className="deck-card"
                key={i}
                style={{ "--dx": `${c.x}px`, "--dy": `${c.y}px`, "--dr": `${c.r}deg`, zIndex: 7 - Math.abs(i - 3) }}
                onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}
              >
                <img src={c.img} alt="" loading="eager" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={340}>
          <p className="hero-sub">
            UI/UX Designer &amp; Project Manager turning complex ideas into intuitive
            products — and delivering them end-to-end. 80+ projects shipped across
            web, mobile, and e-commerce.
          </p>
        </Reveal>
        <Reveal delay={430} className="hero-actions">
          <Btn href="#work" onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>Explore Work</Btn>
          <Btn href="#contact" className="ghost" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>Get in Touch</Btn>
        </Reveal>
      </div>
    </header>
  );
}

/* ================= WORK ARCHIVE ================= */

const FILTERS = [
  { key: "all", label: "All" },
  { key: "product", label: "Product & Apps" },
  { key: "store", label: "Storefronts" },
  { key: "case", label: "Case Studies" },
];

// cascading 5-card deck beside the work headline
const CASCADE = [
  { img: "/assets/d-siri.png",               x: 0,    y: 0,    r: -3 },
  { img: "/assets/d-evculture.png",          x: -78,  y: -25,  r: -3 },
  { img: "/assets/w-mystery-retro-club.jpg", x: -156, y: -50,  r: -3 },
  { img: "/assets/w-peach-pebble.jpg",       x: -234, y: -75,  r: -3 },
  { img: "/assets/w-cozy-club.jpg",          x: -312, y: -100, r: -3 },
];

// Curated lead row, then every remaining project from the tracker — full archive on home
const FEATURED = [
  { p: projects[0], cat: "product", year: "2025", handle: "@cyberminds" },
  { p: clientProjects[0], cat: "store", year: "2025", handle: "@divined_grove" },
  { p: projects[3], cat: "product", year: "2025", handle: "@deep_lure" },
  { p: clientProjects[3], cat: "store", year: "2025", handle: "@paremmin" },
  { p: projects[2], cat: "product", year: "2024", handle: "@evculture" },
  { p: clientProjects[1], cat: "store", year: "2024", handle: "@my_tawa" },
  { p: projects[4], cat: "product", year: "2025", handle: "@carbonero" },
  { p: projects[6], cat: "product", year: "2025", handle: "@phimetric" },
  { p: clientProjects[26], cat: "store", year: "2024", handle: "@client_work" },
  { p: projects[5], cat: "product", year: "2024", handle: "@ignite_now" },
  { p: projects[7], cat: "case", year: "2024", handle: "@ux_portfolio" },
  { p: projects[1], cat: "product", year: "2024", handle: "@adagiovr" },
];

const catOf = (p) =>
  /e-commerce|fashion design|theme design/i.test(p.tag) ? "store"
  : /case/i.test(p.tag) ? "case"
  : "product";
const slugHandle = (p) =>
  "@" + (p.company || p.title).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

const _seen = new Set(FEATURED.map((x) => x.p.slug));
const ARCHIVE = [
  ...FEATURED,
  ...[...projects, ...extraProjects, ...clientProjects]
    .filter((p) => !_seen.has(p.slug))
    .map((p, i) => ({ p, cat: catOf(p), year: i % 3 === 0 ? "2024" : "2025", handle: slugHandle(p) })),
];

function Work() {
  const [f, setF] = useState("all");
  const list = ARCHIVE.filter((x) => f === "all" || x.cat === f);
  return (
    <section className="section" id="work">
      <div className="shell">
        <div className="showcase-row">
          <div className="showcase-left">
            <Reveal><span className="kicker" style={{ color: "#3563d9" }}>FEATURED ARCHIVE • 2026</span></Reveal>
            <div className="hl-block">
              <Reveal className="hl-row" delay={60}>
                <h2 className="hl2">Explore, interact,</h2>
                <span className="head-pill orange" style={{ transform: "rotate(-9deg)" }}>
                  <Icon name="sparkle" size={13} />
                  <span>Archive</span>
                </span>
              </Reveal>
              <Reveal className="hl-row" delay={120}>
                <h2 className="hl2">&amp; experience work</h2>
              </Reveal>
              <Reveal className="hl-row" delay={180}>
                <h2 className="hl2">delivered end-to-end.</h2>
                <StickerSparkle size={46} rotate={-10} className="hl-st" />
              </Reveal>
            </div>
            <Reveal delay={240}>
              <p className="sec-sub">
                A working archive of shipped products — mobile apps, dashboards, web
                platforms, and storefronts I designed and delivered for real clients.
              </p>
            </Reveal>
          </div>
          <Reveal className="cascade" delay={200}>
            <div className="cascade-stage">
              {CASCADE.map((c, i) => (
                <a
                  href="#work"
                  key={i}
                  className="cascade-card"
                  style={{ "--dx": `${c.x}px`, "--dy": `${c.y}px`, "--dr": `${c.r}deg`, zIndex: i + 1 }}
                  onClick={(e) => e.preventDefault()}
                >
                  <img src={c.img} alt="" loading="lazy" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="archive-head">
          <Reveal><h3 className="archive-title">Complete Project Archive</h3></Reveal>
          <Reveal delay={120} className="filter-row">
            {FILTERS.map((t) => (
              <button key={t.key} className={`filter-btn ${f === t.key ? "active" : ""}`} onClick={() => setF(t.key)}>
                {t.label}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="proj-grid">
          {list.map(({ p, year, handle }, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 60}>
              <WorkCard p={p} handle={handle} year={year} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CLIENTS MARQUEE ================= */

const CLIENTS = [
  ["❖", "Riverhouse"], ["◿", "Phimetric"], ["〰", "AdagioVR"], ["◎", "IgniteNow.AI"],
  ["⌘", "Deep Lure"], ["✦", "Everything Culture"], ["✹", "Cyberminds"], ["▲", "Creowis"],
  ["■", "Carbonero"], ["◆", "My Tawa"], ["●", "Divined Grove"], ["⚡", "Paremmin"],
];

function Clients() {
  return (
    <div className="clients">
      <span className="kicker">TEAMS &amp; BRANDS I'VE DESIGNED FOR</span>
      <div className="marq">
        <div className="track">
          {[...CLIENTS, ...CLIENTS].map(([g, c], i) => (
            <span className="client-chip" key={i}>
              <span className="gbadge">{g}</span>
              <span className="gname">{c}</span>
            </span>
          ))}
        </div>
        <div className="fade l" /><div className="fade r" />
      </div>
    </div>
  );
}

/* ================= STATEMENT ================= */

function Statement() {
  return (
    <section className="section statement-sec">
      <div className="shell">
        <Reveal>
          <p className="statement">
            I design intuitive products and{" "}
            <span className="sc emerald" style={{ transform: "rotate(-2deg)" }}>✦ manage delivery</span>{" "}
            through{" "}
            <span className="sc orange" style={{ transform: "rotate(-2.5deg)" }}>⚡ user-centered UX</span>,{" "}
            scalable{" "}
            <span className="sc violet" style={{ transform: "rotate(-2deg)" }}>❖ design systems</span>,{" "}
            and{" "}
            <span className="sc pink" style={{ transform: "rotate(2deg)" }}>❤️ end-to-end ownership</span>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PROCESS ================= */

const STREAM_A = [
  "/assets/w-beforedawn.jpg", "/assets/d-evculture.png", "/assets/w-clockwork-cyber.jpg",
  "/assets/p-cyberminds.png", "/assets/w-lil-croptops.jpg", "/assets/d-carbonero.png",
  "/assets/w-marrymill.jpg", "/assets/p-adagio.png", "/assets/w-noel.jpg",
  "/assets/d-deeplure.png", "/assets/w-the-divined-grove.jpg", "/assets/d-ignite.png",
  "/assets/w-sarasin.jpg", "/assets/p-phimetric.png",
];
const STREAM_B = [
  "/assets/w-eastmonky.jpg", "/assets/d-legacy.png", "/assets/w-my-tawa.jpg",
  "/assets/p-carbonero.png", "/assets/w-ebbana.jpg", "/assets/d-evculture.png",
  "/assets/w-tech-home-living.jpg", "/assets/p-portfolio.png", "/assets/w-serenity.jpg",
  "/assets/d-deeplure.png", "/assets/w-attoux.jpg", "/assets/p-ignite.png",
  "/assets/w-paremmin.jpg", "/assets/w-buckhound.jpg",
];
const TILT_A = [-4, 3, -2, 4, -3, 3, -2, -4, 3, -2, 4, -3, 3, -2];
const TILT_B = [3, -3, 4, -4, 2, -3, 3, 3, -3, 4, -4, 2, -3, 3];

const STEP_COLORS = ["#00b4d8", "#ff9f1c", "#8b5cf6", "#10b981"];
const STEP_TAGS = ["Phase 01 · Research", "Phase 02 · Planning", "Phase 03 · Design", "Phase 04 · Delivery"];
const STEP_TITLES = ["Discover & Define", "Plan & Architect", "Design & Iterate", "Ship & Support"];
const STEP_DESCS = [
  "Questions first — goals, users, and the real problem worth solving, aligned before a pixel moves.",
  "User flows, structure, and a milestone plan — everyone knows what's built, in what order, and when.",
  "Wireframes to polished UI through fast feedback loops — progress early and often, never a big reveal.",
  "Dev-ready handoff, launch coordination, and post-launch iteration — accountable until it's live.",
];

function Process() {
  return (
    <section className="section" id="process">
      <div className="streams">
        <div className="marq stream">
          <div className="track">
            {[...STREAM_A, ...STREAM_A].map((src, i) => (
              <span className="stream-card" key={i} style={{ transform: `rotate(${TILT_A[i % TILT_A.length]}deg)` }}>
                <img src={src} alt="" loading="lazy" />
              </span>
            ))}
          </div>
        </div>
        <div className="marq stream">
          <div className="track rev">
            {[...STREAM_B, ...STREAM_B].map((src, i) => (
              <span className="stream-card" key={i} style={{ transform: `rotate(${TILT_B[i % TILT_B.length]}deg)` }}>
                <img src={src} alt="" loading="lazy" />
              </span>
            ))}
          </div>
        </div>
        <div className="fade l" /><div className="fade r" />
      </div>

      <div className="shell">
        <SectionHead
          kicker="METHODOLOGY & DISCIPLINE"
          kickerColor="#72ab8a"
          sticker={<StickerBolt size={52} rotate={-10} className="hl-st" />}
          title="From ambiguity to shipped product."
          pill="Workflow"
          pillColor="#8b5cf6"
          pillRotate={24}
          sub="A structured 4-phase framework uniting research, design craft, and milestone-driven delivery — the same process behind 80+ shipped projects."
        />
        <div className="step-grid">
          {STEP_TITLES.map((t, i) => (
            <Reveal key={t} delay={i * 70} className="step-card">
              <div className="step-top">
                <span className="num" style={{ color: STEP_COLORS[i] }}>{String(i + 1).padStart(2, "0")}</span>
                <h4>{t}</h4>
                <p>{STEP_DESCS[i]}</p>
              </div>
              <span className="phase-tag" style={{ background: STEP_COLORS[i] + "14", color: STEP_COLORS[i] }}>
                {STEP_TAGS[i]}
                <Icon name="arrow" size={13} sw={2.2} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= APPROACH / ETHOS ================= */

const TENETS = [
  {
    idx: "01 · USER FIRST",
    color: "#00b4d8",
    t: "Design Around Real Users",
    d: "Every decision starts with research, flows, and the jobs users actually need done — not decoration for its own sake.",
    tags: ["UX Research", "User Flows", "Usability"],
  },
  {
    idx: "02 · CRAFT & CLARITY",
    color: "#ff9f1c",
    t: "Intentional, Not Noisy",
    d: "Hierarchy, spacing, and interaction details that guide attention and make complex products feel simple to use.",
    tags: ["Design Systems", "Interaction", "Accessibility"],
  },
  {
    idx: "03 · DELIVERY DISCIPLINE",
    color: "#8b5cf6",
    t: "On Time, Every Milestone",
    d: "Scoped plans, weekly updates, and accountable handoffs — deadlines are commitments, not suggestions.",
    tags: ["Milestones", "Agile", "Communication"],
  },
];

function Ethos() {
  return (
    <section className="section" id="approach">
      <div className="shell">
        <SectionHead
          kicker="HOW I WORK"
          kickerColor="#10b981"
          sticker={<StickerHeart size={48} rotate={-10} className="hl-st" />}
          title="Principles behind every project."
          pill="Ethos"
          pillColor="#00b4d8"
          pillRotate={-18}
          sub="Great design is only half the job — the other half is shipping it. Here's how I approach both."
        />
        <div className="tenet-grid">
          {TENETS.map((e, i) => (
            <Reveal key={e.idx} delay={i * 80} className="tenet-card">
              <div className="tenet-top">
                <span className="idx" style={{ color: e.color }}>{e.idx}</span>
                <h4>{e.t}</h4>
                <p>{e.d}</p>
              </div>
              <div className="tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= REVIEWS MARQUEE ================= */

const TINTS = [
  ["#fff8f0", "#feedda"], ["#f0fdf4", "#d1fae5"], ["#f0f9ff", "#e0f2fe"],
  ["#f3f5ff", "#e0e7ff"], ["#f5f3ff", "#ede9fe"],
];

const REVIEWS = [
  [
    { ini: "RM", q: "Clean, modern website — the outcome exceeded our expectations", h: "Rohan · AdagioVR" },
    { ini: "SD", q: "Exceptional UI/UX thinking, truly professional start to finish", h: "Sarah · CEO & CTO" },
    { ini: "MC", q: "Extremely reliable and organized — every milestone met on time", h: "Michael · Ops" },
    { ini: "SD", q: "Streamlined our user flows and improved usability across the product", h: "Sarah · CEO & CTO" },
    { ini: "MC", q: "Revisions handled effortlessly, designs elevated our presence", h: "Michael · Ops" },
  ],
  [
    { ini: "RM", q: "Impressively smooth process with clear communication throughout", h: "Rohan · AdagioVR" },
    { ini: "SD", q: "He elevated the overall product experience end to end", h: "Sarah · CEO & CTO" },
    { ini: "MC", q: "Final designs significantly improved our digital presence", h: "Michael · Ops" },
    { ini: "RM", q: "Delivered exactly what we hoped for — and more", h: "Rohan · AdagioVR" },
    { ini: "SD", q: "Helped us see our UX from the user's side for the first time", h: "Sarah · CEO & CTO" },
  ],
  [
    { ini: "MC", q: "Milestone-driven and organized — zero surprises along the way", h: "Michael · Ops" },
    { ini: "RM", q: "Communication was clear from kickoff to launch", h: "Rohan · AdagioVR" },
    { ini: "SD", q: "Professional from the first brief to the final handoff", h: "Sarah · CEO & CTO" },
    { ini: "MC", q: "On time, every time — genuinely dependable", h: "Michael · Ops" },
    { ini: "RM", q: "Would absolutely work together again", h: "Rohan · AdagioVR" },
  ],
];

function ReviewRow({ row, reverse }) {
  const ref = useRef(null);
  const resumeAt = useRef(0);

  useEffect(() => {
    const el = ref.current;
    let raf;
    let last = performance.now();
    const step = (t) => {
      const dt = Math.min(60, t - last);
      last = t;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (t >= resumeAt.current) {
          el.scrollLeft += (reverse ? -1 : 1) * 42 * (dt / 1000);
        }
        if (el.scrollLeft >= half) el.scrollLeft -= half;
        else if (el.scrollLeft <= 0) el.scrollLeft += half;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const hold = () => { resumeAt.current = performance.now() + 2200; };
    el.addEventListener("pointerdown", hold);
    el.addEventListener("wheel", hold, { passive: true });
    el.addEventListener("touchstart", hold, { passive: true });
    return () => cancelAnimationFrame(raf);
  }, [reverse]);

  return (
    <div className="rev-scroll" ref={ref}>
      <div className="track">
        {[...row, ...row].map((v, i) => {
          const [bg, badge] = TINTS[i % TINTS.length];
          return (
            <span className="rev-chip" key={i} style={{ background: bg }}>
              <span className="ava" style={{ background: badge }}>{v.ini}</span>
              <span className="txt">{v.q} — <b>{v.h}</b></span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Reviews() {
  const wrapRef = useRef(null);
  const scrollBy = (dir) => {
    wrapRef.current?.querySelectorAll(".rev-scroll").forEach((el) => {
      el.scrollBy({ left: dir * 360, behavior: "smooth" });
    });
  };

  return (
    <section className="section" id="reviews">
      <div className="shell">
        <SectionHead
          kicker="CLIENT FEEDBACK & PROOF"
          kickerColor="#10b981"
          sticker={<StickerStar size={50} rotate={-8} className="hl-st" />}
          title="What clients say about the work."
          pill="Reviews"
          pillColor="#10b981"
          pillRotate={21}
          sub="Feedback from founders, CEOs, and operations leads I've designed and delivered for."
        />
        <div className="rev-wrap" ref={wrapRef}>
          <button className="rev-arrow l" onClick={() => scrollBy(-1)} aria-label="Scroll reviews left">
            <Icon name="chev" size={18} sw={2.2} style={{ transform: "scaleX(-1)" }} />
          </button>
          <button className="rev-arrow r" onClick={() => scrollBy(1)} aria-label="Scroll reviews right">
            <Icon name="chev" size={18} sw={2.2} />
          </button>
          <div className="rev-rows">
            {REVIEWS.map((row, r) => (
              <ReviewRow key={r} row={row} reverse={r === 1} />
            ))}
          </div>
          <div className="fade l" /><div className="fade r" />
        </div>
      </div>
    </section>
  );
}

/* ================= CONTACT ================= */

function Contact() {
  return (
    <section className="section contact-sec" id="contact">
      <div className="shell">
        <Reveal className="contact-panel">
          <div className="contact-head">
            <span className="tx-badge">
              <Icon name="sparkle" size={14} />
              NEW PROJECT INQUIRY · UI/UX + PM
            </span>
            <div className="headline-row">
              <h2 className="sec-title">Let’s build your next product experience.</h2>
              <span className="head-pill violet" style={{ transform: "rotate(19deg)" }}>
                <Icon name="sparkle" size={13} />
                <span>Inquiry Form</span>
              </span>
            </div>
            <p className="sec-sub">Tell me about the project — scope, timeline, and what success looks like. It goes straight to my inbox.</p>
          </div>
          <InquiryForm />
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
      <Work />
      <Clients />
      <Statement />
      <Process />
      <Ethos />
      <Reviews />
      <Contact />
    </>
  );
}
