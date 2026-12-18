import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon, PillSparkle, openResumeChooser } from "./ui.jsx";

const links = [
  { label: "Overview", to: "/" },
  { label: "Work", to: "/#work" },
  { label: "Process", to: "/#process" },
  { label: "Approach", to: "/#approach" },
  { label: "Resume", resume: true },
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
          <span className="logo-pill">
            <span className="kk"><img src="/assets/logo-k.png" alt="" /></span>
            <b>KUNAL</b>
          </span>
          <span className="logo-badge"><PillSparkle size={11} /></span>
        </Link>
        <div className="nav-links">
          {links.map((l) =>
            l.resume ? (
              <a key={l.label} href="/assets/Kunal_Singh_Resume_UIUX.pdf" onClick={(e) => { e.preventDefault(); openResumeChooser(); }}>
                {l.label}
              </a>
            ) : (
              <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)} className={isActive(l.to) ? "active" : ""}>
                {l.label}
              </Link>
            )
          )}
        </div>
        <a href="#contact" className="btn nav-cta" onClick={goContact}>
          Contact
          <PillSparkle size={13} />
        </a>
        <button className="nav-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? (
            <Icon name="x" size={20} />
          ) : (
            <span className="burger-lines"><i /><i /></span>
          )}
        </button>
        <div className={`nav-mobile ${open ? "open" : ""}`}>
          {links.map((l) =>
            l.resume ? (
              <a key={l.label} href="/assets/Kunal_Singh_Resume_UIUX.pdf" onClick={(e) => { e.preventDefault(); setOpen(false); openResumeChooser(); }}>
                {l.label}
              </a>
            ) : (
              <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)} className={isActive(l.to) ? "active" : ""}>
                {l.label}
              </Link>
            )
          )}
          <a href="#contact" onClick={goContact}>Contact</a>
        </div>
      </nav>
    </div>
  );
}
