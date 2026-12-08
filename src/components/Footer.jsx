import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { socials } from "../data.js";

const pages = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About me", to: "/#resume" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const [sound, setSound] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();

  const go = (e, to) => {
    if (!to.startsWith("/#")) return;
    e.preventDefault();
    const id = to.slice(2);
    if (loc.pathname !== "/") {
      nav("/", { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const blip = () => {
    setSound((s) => !s);
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 660;
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.2);
    } catch { /* no audio */ }
  };

  return (
    <footer>
      <div className="shell">
        <h2 className="foot-big" aria-hidden="true">Kunal Singh</h2>
        <div className="foot-grid">
          <div className="foot-hello">
            <h4>Got a project?</h4>
            <p>Let’s make something fun. Available Mon – Fri, usually replies in &lt; 24 hrs.</p>
            <a className="mail" href="mailto:kusing51@gmail.com">kusing51@gmail.com</a>
            <div style={{ marginTop: 18 }}>
              <Link to="/contact" className="btn">Contact page →</Link>
            </div>
          </div>
          <div className="foot-col">
            <h5>Follow</h5>
            {socials.map((s) => (
              <a key={s.icon} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
            ))}
          </div>
          <div className="foot-col">
            <h5>Pages</h5>
            {pages.map((l) => (
              <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)}>{l.label}</Link>
            ))}
            <a href="/assets/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Kunal Singh · UX Design &amp; Project Management</span>
          <span className="love">Created with <b>Love ♥</b> · India</span>
          <button className={`sound-toggle${sound ? " on" : ""}`} onClick={blip} aria-pressed={sound}>
            {sound ? "SOUND ON" : "SOUND OFF"}<span className="sw" />
          </button>
        </div>
      </div>
    </footer>
  );
}
