import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon, Btn } from "./ui.jsx";

const links = [
  { label: "Projects", to: "/projects" },
  { label: "About me", to: "/#resume" },
  { label: "Contact", to: "/contact" },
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

  return (
    <div className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <Link to="/" className="nav-logo" aria-label="Kunal Singh home" onClick={() => setOpen(false)}>
          <span className="k"><img src="/assets/logo-k.png" alt="" /></span>
          <span className="wordmark">kunal</span>
        </Link>
        <div className="nav-links">
          {links.map((l) => (
            <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)} className={loc.pathname === l.to ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </div>
        <Btn href="mailto:kusing51@gmail.com" className="nav-cta tint">Say hello</Btn>
        <button className="nav-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? "x" : "menu"} size={20} />
        </button>
        <div className={`nav-mobile ${open ? "open" : ""}`}>
          {links.map((l) => (
            <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)} className={loc.pathname === l.to ? "active" : ""}>
              {l.label}
            </Link>
          ))}
          <a href="mailto:kusing51@gmail.com">Say hello</a>
        </div>
      </nav>
    </div>
  );
}
