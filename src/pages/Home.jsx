import { useEffect, useState } from "react";
import { Btn, Reveal, SectionHead, WorkCard, InquiryForm } from "../components/ui.jsx";
import { projects, steps } from "../data.js";
import { clientProjects } from "../clientProjects.js";

/* ================= HERO ================= */

const SPIN_WORDS = ["motion", "flow", "craft", "detail"];
const HERO_CHIPS = [
  projects[0].img, projects[3].img, clientProjects[0].img,
  projects[1].img, projects[5].img, clientProjects[1].img,
];

function SpinWord() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setOut(true);
      setTimeout(() => { setI((v) => (v + 1) % SPIN_WORDS.length); setOut(false); }, 260);
    }, 2600);
    return () => clearInterval(t);
  }, []);
  return <span className={`spin ${out ? "out" : ""}`}>{SPIN_WORDS[i]}</span>;
}

function Hero() {
  return (
    <header className="hero" id="hero">
      {HERO_CHIPS.map((src, i) => (
        <span className={`hero-chip c${i + 1}`} key={i} aria-hidden="true">
          <img src={src} alt="" loading="eager" />
        </span>
      ))}
      <div className="shell hero-inner">
        <Reveal><span className="kicker">KUNAL SINGH · UX DESIGNER · PROJECT MANAGER</span></Reveal>
        <Reveal delay={90}>
          <h1>Designing products that <SpinWord /> feel alive.</h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="hero-sub">
            UX designer &amp; project manager transforming complex briefs into shipped,
            intuitive products — 80+ projects delivered end-to-end over 2.5+ years.
          </p>
        </Reveal>
        <Reveal delay={300} className="hero-actions">
          <Btn to="/projects">Explore Work</Btn>
          <Btn href="#contact" className="ghost" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>Get in Touch</Btn>
        </Reveal>
      </div>
    </header>
  );
}

/* ================= WORK ARCHIVE ================= */

const FILTERS = [
  { key: "all", label: "All" },
  { key: "product", label: "Product Design" },
  { key: "store", label: "Storefronts" },
  { key: "case", label: "Case Studies" },
];

const FEATURED = [
  { p: projects[0], cat: "product", year: "2025" },
  { p: clientProjects[0], cat: "store", year: "2025" },
  { p: projects[3], cat: "product", year: "2025" },
  { p: clientProjects[3], cat: "store", year: "2025" },
  { p: projects[2], cat: "product", year: "2024" },
  { p: clientProjects[1], cat: "store", year: "2024" },
  { p: projects[4], cat: "product", year: "2025" },
  { p: projects[6], cat: "product", year: "2025" },
  { p: clientProjects[26], cat: "store", year: "2024" },
  { p: projects[5], cat: "product", year: "2024" },
  { p: projects[7], cat: "case", year: "2024" },
  { p: projects[1], cat: "product", year: "2024" },
];

const handle = (p) => "@" + p.company.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

function Work() {
  const [f, setF] = useState("all");
  const list = FEATURED.filter((x) => f === "all" || x.cat === f);
  return (
    <section className="section" id="work">
      <div className="shell">
        <div className="work-head">
          <SectionHead
            kicker="FEATURED ARCHIVE • 2025"
            title={<>Browse, interact, <span className="hi">archive</span> &amp; experience work shipped end-to-end.</>}
            sub="A living archive of production UX case studies, storefronts, and product interfaces designed for startups and consumer brands."
            chip="Complete Project Archive"
            chipColor="violet"
          />
          <Reveal delay={200} className="filter-row">
            {FILTERS.map((t) => (
              <button key={t.key} className={`filter-btn ${f === t.key ? "active" : ""}`} onClick={() => setF(t.key)}>
                {t.label}
              </button>
            ))}
          </Reveal>
        </div>
        <div className="proj-grid">
          {list.map(({ p, year }, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 80}>
              <WorkCard p={p} handle={handle(p)} year={year} />
            </Reveal>
          ))}
        </div>
        <Reveal className="work-more" delay={120}>
          <Btn to="/projects" className="ghost">View complete archive ({projects.length + clientProjects.length})</Btn>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= CLIENTS MARQUEE ================= */

const GLYPHS = ["❖", "◿", "〰", "◎", "⌘", "✦", "✹", "▲", "■", "◆", "●", "⚡"];
const CLIENTS = [
  "Riverhouse", "Phimetric", "AdagioVR", "IgniteNow.AI", "Deep Lure", "Everything Culture",
  "Cyberminds", "Creowis", "Carbonero", "My Tawa", "Divined Grove", "Paremmin",
];

function Clients() {
  return (
    <div className="clients">
      <span className="kicker">COLLABORATIONS &amp; SELECTED CLIENTS</span>
      <div className="marq">
        <div className="track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span className="client-chip" key={i}>
              <span className="g">{GLYPHS[i % GLYPHS.length]}</span>{c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= STATEMENT ================= */

function Statement() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <p className="statement">
            I design digital products and <span className="sc emerald">✦ship them end-to-end</span> through{" "}
            <span className="sc orange">⚡organized delivery</span>, scalable{" "}
            <span className="sc violet">❖design systems</span>, and <span className="sc pink">❤️tactile craft</span>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PROCESS ================= */

const PHASE_COLORS = ["cyan", "orange", "violet", "emerald"];
const PHASE_TAGS = ["Phase 01 · Discover", "Phase 02 · Plan", "Phase 03 · Design", "Phase 04 · Ship"];

function Process() {
  return (
    <section className="section" id="process">
      <div className="shell">
        <SectionHead
          kicker="METHODOLOGY &amp; DISCIPLINE"
          title={<>From ambiguity to <span className="hi">shipped products.</span></>}
          chip="UX Lab"
          chipColor="cyan"
          sub="A structured 4-phase framework uniting user research, milestone planning, iterative design, and accountable delivery — the same one behind 80+ launches."
        />
        <div className="phase-list">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 70} className={`phase ${PHASE_COLORS[i]}`}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
              <span className="tag">{PHASE_TAGS[i]}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= ETHOS ================= */

const ETHOS = [
  {
    idx: "01 · END-TO-END OWNERSHIP",
    t: "One Hire, Zero Handoffs",
    d: "I design the experience and manage the delivery — research, scope, timelines, and launch under one roof, so nothing falls through the cracks.",
    tags: ["Scope", "Milestones", "Launch"],
  },
  {
    idx: "02 · RESEARCH-DRIVEN CLARITY",
    t: "Intentionality Over Noise",
    d: "Every screen exists because a user needs it. Research, flows, and audits remove guesswork so the product stays obvious to use.",
    tags: ["User Flows", "Audits", "IA"],
  },
  {
    idx: "03 · DELIVERY DISCIPLINE",
    t: "Deadlines Are Commitments",
    d: "Milestone-driven delivery with weekly updates — you always know the status, what's next, and when it lands.",
    tags: ["80+ Projects", "Weekly Updates", "On Time"],
  },
];

function Ethos() {
  return (
    <section className="section" id="approach">
      <div className="shell">
        <SectionHead
          kicker="DESIGN PHILOSOPHY &amp; ETHOS"
          title={<>Principles that guide <span className="hi">every pixel.</span></>}
          chip="Ethos"
          chipColor="orange"
        />
        <Reveal delay={100}>
          <p className="ethos-lead">
            Digital products should feel like well-run projects: clear, predictable,
            and quietly satisfying — from the first wireframe to the final handoff.
          </p>
        </Reveal>
        <div className="ethos-list">
          {ETHOS.map((e, i) => (
            <Reveal key={e.idx} delay={i * 80} className="ethos-card">
              <span className="idx">{e.idx}</span>
              <h4>{e.t}</h4>
              <p>{e.d}</p>
              <div className="tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= REVIEWS MARQUEE ================= */

const AVA_COLORS = ["#10b981", "#ff9f1c", "#8b5cf6", "#00b4d8", "#ff3366", "#3563d9"];
const REVIEWS = [
  [
    { ini: "RM", q: "Clean, modern website — the final outcome exceeded our expectations", h: "@rohan" },
    { ini: "SD", q: "Exceptional UI/UX thinking — streamlined our user flows end-to-end", h: "@sarah" },
    { ini: "MC", q: "Extremely reliable and organized — every milestone met on time", h: "@michael" },
    { ini: "RM", q: "Impressively smooth process with clear communication throughout", h: "@rohan" },
    { ini: "SD", q: "Truly professional from start to finish — elevated the product", h: "@sarah" },
  ],
  [
    { ini: "MC", q: "Revisions handled effortlessly — designs improved our presence", h: "@michael" },
    { ini: "RM", q: "Understood the brief fast and delivered beyond it", h: "@rohan" },
    { ini: "SD", q: "Usability improvements our users felt immediately", h: "@sarah" },
    { ini: "MC", q: "Organized, communicative, and accountable at every step", h: "@michael" },
    { ini: "RM", q: "A designer who also manages delivery — rare and valuable", h: "@rohan" },
  ],
  [
    { ini: "SD", q: "Elevated the overall product experience — would hire again", h: "@sarah" },
    { ini: "MC", q: "Final designs significantly improved our digital presence", h: "@michael" },
    { ini: "RM", q: "Smooth process, honest updates, zero surprises", h: "@rohan" },
    { ini: "SD", q: "Research-driven decisions that made the product obvious to use", h: "@sarah" },
    { ini: "MC", q: "Shipped on time with polish — rare combination", h: "@michael" },
  ],
];

function Reviews() {
  return (
    <section className="section">
      <div className="shell">
        <SectionHead
          kicker="SOCIAL PROOF &amp; CRAFT TELEMETRY"
          title={<>What clients say <span className="hi">about the work.</span></>}
          chip="Reviews"
          chipColor="emerald"
          sub="Direct feedback from founders, operators, and product teams I've designed and delivered with."
        />
        <div className="rev-rows">
          {REVIEWS.map((row, r) => (
            <div className="marq" key={r}>
              <div className={`track ${r === 1 ? "rev" : ""}`}>
                {[...row, ...row].map((v, i) => (
                  <span className="rev-chip" key={i}>
                    <span className="ava" style={{ background: AVA_COLORS[(i + r * 2) % AVA_COLORS.length] }}>{v.ini}</span>
                    <span className="txt">{v.q} — <b>{v.h}</b></span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CONTACT ================= */

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="shell">
        <Reveal className="contact-panel">
          <SectionHead
            kicker="INITIATE TRANSMISSION · LET'S TALK"
            title={<>Let's craft your next <span className="hi">shipped product.</span></>}
            chip="Inquiry Form"
            chipColor="pink"
            sub="Fill in the conversational sentence below to dispatch a brief directly to my inbox."
          />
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
