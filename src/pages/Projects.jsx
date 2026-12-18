import { useState } from "react";
import { Btn, Reveal, SectionHead, WorkCard } from "../components/ui.jsx";
import { projects, extraProjects } from "../data.js";
import { clientProjects } from "../clientProjects.js";

const BATCH = 20;
const allProjects = [...projects, ...extraProjects, ...clientProjects];
const isBehance = (p) => p.link?.includes("behance.net");
const handle = (p) => "@" + p.company.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const year = (i) => (i < 16 ? "2025" : "2024");

const FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "figma", label: "Figma", match: (p) => !!p.figma },
  { id: "live", label: "Live Projects", match: (p) => !!p.link && !isBehance(p) },
  { id: "pm", label: "Project Manager", match: (p) => !isBehance(p) },
  { id: "case", label: "Case Studies", match: isBehance },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(BATCH);
  const filtered = allProjects.filter(FILTERS.find((f) => f.id === filter).match);
  const remaining = filtered.length - visible;

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <SectionHead
            kicker="COMPLETE ARCHIVE • 2025"
            title={<>Every project, <span className="hi">designed &amp; shipped</span> end-to-end.</>}
            chip={`${allProjects.length} Projects`}
            chipColor="violet"
            sub="UX case studies, product interfaces, mobile apps, and live storefronts — designed, managed, and delivered under one roof."
          />
          <Reveal delay={200} className="filter-row" role="tablist" aria-label="Project filters" style={{ justifyContent: "center", marginTop: 30 }}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`filter-btn${filter === f.id ? " active" : ""}`}
                onClick={() => { setFilter(f.id); setVisible(BATCH); }}
              >
                {f.label}
              </button>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="shell">
          <div className="proj-grid">
            {filtered.slice(0, visible).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80}>
                <WorkCard p={p} handle={handle(p)} year={year(allProjects.indexOf(p))} />
              </Reveal>
            ))}
          </div>
          {remaining > 0 ? (
            <Reveal className="work-more">
              <button className="btn ghost" onClick={() => setVisible((v) => v + BATCH)}>Load more ({remaining})</button>
            </Reveal>
          ) : (
            <Reveal className="work-more">
              <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 460, textAlign: "center", margin: "0 auto" }}>
                That's all {filtered.length} — every project designed, managed &amp; shipped end-to-end. The next one could be yours.
              </p>
            </Reveal>
          )}
          <Reveal className="work-more" delay={80}>
            <Btn href="/#contact">Start a project</Btn>
          </Reveal>
        </div>
      </section>
    </>
  );
}
