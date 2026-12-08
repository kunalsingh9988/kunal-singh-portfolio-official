import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Btn, BtnIcon, Reveal, WorkRow } from "../components/ui.jsx";
import { projects, extraProjects } from "../data.js";
import { clientProjects } from "../clientProjects.js";

const all = [...projects, ...extraProjects, ...clientProjects];

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = useMemo(() => all.find((p) => p.slug === slug), [slug]);
  if (!project) return <Navigate to="/projects" replace />;

  const idx = all.indexOf(project);
  const next = all[(idx + 1) % all.length];
  const similar = all.filter((p) => p.slug !== slug && p.tag === project.tag && p !== next).slice(0, 3);
  const [ctx, ...rest] = project.detail;
  const isBehance = project.link?.includes("behance.net");

  return (
    <section className="detail-wrap">
      <div className="shell">
        <div className="detail-top">
          <Reveal>
            <h1>{project.title}</h1>
            <div className="detail-meta">
              <div className="m"><b>Client</b><span>{project.company}</span></div>
              <div className="m"><b>Service</b><span>{project.service}</span></div>
              <div className="m"><b>Discipline</b><span>{project.tag}</span></div>
              <div className="m"><b>Delivery</b><span>End-to-end · On time</span></div>
            </div>
            <div className="detail-body">
              <div className="detail-block">
                <span className="lab">01 / The Brief</span>
                <h3>{project.detailTitle}</h3>
                <p>{ctx}</p>
              </div>
              {rest.length > 0 && (
                <div className="detail-block">
                  <span className="lab">02 / How It Shipped</span>
                  {rest.map((para, i) => <p key={i}>{para}</p>)}
                </div>
              )}
            </div>
            {(project.link || project.figma) && (
              <Reveal delay={120} className="detail-actions">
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

        <Reveal delay={60}>
          <Link to={`/projects/${next.slug}`} className="upnext">
            <span className="lab">Next project →</span>
            <h3>{next.title}</h3>
            <p>{next.tag} — {next.company}</p>
          </Link>
        </Reveal>

        {similar.length > 0 && (
          <div className="similar">
            <Reveal><h2 className="sec-title">More like <span className="serif">this.</span></h2></Reveal>
            <div className="num-list">
              {similar.map((p, i) => (
                <Reveal key={p.slug} delay={i * 60}>
                  <WorkRow p={{ ...p, year: "2025" }} i={i} total={similar.length} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <Reveal className="back-row">
          <Btn to="/projects" className="ghost">← Back to all projects</Btn>
        </Reveal>
      </div>
    </section>
  );
}
