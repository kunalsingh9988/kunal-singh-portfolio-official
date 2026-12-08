import { useState } from "react";
import { Btn, Reveal, SectionHead, WorkRow } from "../components/ui.jsx";
import { projects } from "../data.js";
import { clientProjects } from "../clientProjects.js";

const BATCH = 18;
const allProjects = [...projects, ...clientProjects].map((p, i) => ({ ...p, year: i < 10 ? "2025" : "2024" }));
const isBehance = (p) => p.link?.includes("behance.net");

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
            center
            num="THE ARCHIVE"
            title={<>Every project <span className="serif">I’ve shipped.</span></>}
            sub="UX case studies, product interfaces, mobile apps and live storefronts — designed, managed and delivered under one roof."
          />
          <Reveal delay={160} className="archive-count">{allProjects.length} projects &amp; counting ☕</Reveal>
          <Reveal delay={220} className="filter-row" role="tablist" aria-label="Project filters" style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginTop: 26 }}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`btn${filter === f.id ? "" : " ghost"}`}
                style={{ padding: "10px 20px", fontSize: 13.5 }}
                onClick={() => { setFilter(f.id); setVisible(BATCH); }}
              >
                {f.label}
              </button>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="shell">
          <div className="num-list" style={{ marginTop: 0 }}>
            {filtered.slice(0, visible).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 6) * 40}>
                <WorkRow p={p} i={i} total={filtered.length} />
              </Reveal>
            ))}
          </div>
          {remaining > 0 ? (
            <Reveal className="load-more">
              <button className="btn ghost" onClick={() => setVisible((v) => v + BATCH)}>Load more ({remaining})</button>
            </Reveal>
          ) : (
            <Reveal className="load-more">
              <p>That’s all {filtered.length} — every project designed, managed &amp; shipped end-to-end. The next one could be yours.</p>
            </Reveal>
          )}
          <Reveal className="load-more" delay={80}>
            <Btn to="/contact">Start a project →</Btn>
          </Reveal>
        </div>
      </section>
    </>
  );
}
