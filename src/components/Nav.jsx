import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon, Btn } from "./ui.jsx";

const links = [
  { label: "Overview", to: "/" },
  { label: "Archive", to: "/#work" },
  { label: "Process", to: "/#process" },
  { label: "Ethos", to: "/#approach" },
  { label: "Resume", href: "/assets/resume.pdf" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();

  const go = (e, to) => {
    setOpen(false);
    if (!to.startsWith("/#")) return;
    e.preventDefault();
    const id = to.slice(2);
    if (loc.pathname !== "/") {
      nav("/", { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goContact = (e) => {
    setOpen(false);
    e.preventDefault();
    if (loc.pathname !== "/") {
      nav("/", { state: { scrollTo: "contact" } });
    } else {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isActive = (to) => (to === "/" ? loc.pathname === "/" : false);

  return (
    <div className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <Link to="/" className="nav-logo" aria-label="Kunal Singh home" onClick={() => setOpen(false)}>
          <span className="k"><img src="/assets/logo-k.png" alt="" /></span>
          <span className="wordmark">KUNAL</span>
        </Link>
        <div className="nav-links">
          {links.map((l) =>
            l.href ? (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ) : (
              <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)} className={isActive(l.to) ? "active" : ""}>
                {l.label}
              </Link>
            )
          )}
        </div>
        <Btn href="#contact" className="nav-cta" onClick={goContact}>Get in Touch</Btn>
        <button className="nav-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? (
            <Icon name="x" size={20} />
          ) : (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          )}
        </button>
        <div className={`nav-mobile ${open ? "open" : ""}`}>
          {links.map((l) =>
            l.href ? (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ) : (
              <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)} className={isActive(l.to) ? "active" : ""}>
                {l.label}
              </Link>
            )
          )}
          <a href="#contact" onClick={goContact}>Get in Touch</a>
        </div>
      </nav>
    </div>
  );
}
