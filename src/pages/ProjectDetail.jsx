import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Btn, BtnIcon, Reveal, WorkCard } from "../components/ui.jsx";
import { projects, extraProjects } from "../data.js";
import { clientProjects } from "../clientProjects.js";

const all = [...projects, ...extraProjects, ...clientProjects];
const handle = (p) => "@" + p.company.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = useMemo(() => all.find((p) => p.slug === slug), [slug]);
  if (!project) return <Navigate to="/projects" replace />;

  const idx = all.indexOf(project);
  const next = all[(idx + 1) % all.length];
  const similar = all.filter((p) => p.slug !== slug && p.tag === project.tag && p !== next).slice(0, 4);
  const fill = all.filter((p) => p.slug !== slug && p !== next && !similar.includes(p)).slice(0, 4 - similar.length);
  const grid = [...similar, ...fill];
  const isBehance = project.link?.includes("behance.net");
  const [ctx, ...rest] = project.detail;

  return (
    <section className="detail-wrap">
      <div className="shell">
        <div className="detail-top">
          <Reveal className="detail-left">
            <span className="kicker">{handle(project)} · {project.tag}</span>
            <h1 className="sec-title" style={{ marginTop: 14 }}>{project.title}</h1>
            <div className="detail-meta">
              <div className="m"><b>Company</b><span>{project.company}</span></div>
              <div className="m"><b>Service</b><span>{project.service}</span></div>
              <div className="m"><b>Discipline</b><span>{project.tag}</span></div>
              <div className="m"><b>Delivered</b><span>End-to-end · On time</span></div>
            </div>
            <div className="detail-body">
              <div className="detail-block">
                <span className="lab">01 / Project Context</span>
                <h3>{project.detailTitle}</h3>
                <p>{ctx}</p>
              </div>
              {rest.length > 0 && (
                <div className="detail-block">
                  <span className="lab">02 / Execution &amp; Delivery</span>
                  {rest.map((para, i) => <p key={i}>{para}</p>)}
                </div>
              )}
            </div>
            {(project.link || project.figma) && (
              <Reveal delay={140} style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 34 }}>
                {project.link && (
                  <Btn href={project.link}>
                    <BtnIcon name={isBehance ? "behance" : "live"} />
                    {isBehance ? "View Case Study" : "View Live Site"} ↗
                  </Btn>
                )}
                {project.figma && (
                  <Btn href={project.figma} className="ghost">
                    <BtnIcon name="figma" /> View Figma ↗
                  </Btn>
                )}
              </Reveal>
            )}
          </Reveal>
          <Reveal delay={120} className="detail-img">
            <img src={project.hero || project.img} alt={project.title} />
          </Reveal>
        </div>

        <Reveal delay={80}>
          <Link to={`/projects/${next.slug}`} className="upnext">
            <span className="lab">Next Case Study</span>
            <h3>{next.title}</h3>
            <p>{next.tag} — {next.company}</p>
          </Link>
        </Reveal>

        <div className="similar">
          <Reveal><h2 className="sec-title">Similar <span className="hi">projects.</span></h2></Reveal>
          <div className="proj-grid">
            {grid.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <WorkCard p={p} handle={handle(p)} year="2025" />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="back-row">
          <Btn to="/projects" className="ghost">← Back to Archive</Btn>
        </Reveal>
      </div>
    </section>
  );
}
