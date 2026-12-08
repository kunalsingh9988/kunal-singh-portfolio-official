import { Link, useLocation, useNavigate } from "react-router-dom";
import { SocialIcon } from "./ui.jsx";
import { footSocials } from "../data.js";

const footLinks = [
  { label: "Overview", to: "/" },
  { label: "Work Archive", to: "/#work" },
  { label: "Process Lab", to: "/#process" },
  { label: "Design Ethos", to: "/#approach" },
  { label: "Inquiry Brief", to: "/#contact" },
  { label: "Resume", href: "/assets/resume.pdf" },
];

const telemetry = [
  { dot: "g", label: "All Systems Nominal" },
  { dot: "o", label: "Worldwide Remote · IST / EST" },
  { dot: "c", label: "< 24h Inquiry Response" },
];

export default function Footer() {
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

  return (
    <footer>
      <div className="shell">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link to="/" className="logo-pill" aria-label="Kunal Singh home">
              <span className="kk"><img src="/assets/logo-k.png" alt="" /></span>
              <b>KUNAL</b>
              <span className="pop">⚡ UX·PM</span>
            </Link>
            <p>
              Kunal Singh is a UX designer &amp; project manager partnering with
              ambitious teams to ship intuitive products, storefronts, and
              interfaces — on time and on brief.
            </p>
            <a className="mail-hold" href="mailto:kusing51@gmail.com">
              Hold to mail · kusing51@gmail.com
            </a>
          </div>
          <div className="foot-col">
            <h5>Navigation</h5>
            {footLinks.map((l) =>
              l.href ? (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              ) : (
                <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)}>{l.label}</Link>
              )
            )}
          </div>
          <div className="foot-col">
            <h5>Studio Telemetry</h5>
            {telemetry.map((t) => (
              <span className="tel" key={t.label}><span className={`dot ${t.dot}`} />{t.label}</span>
            ))}
            <div className="foot-socials">
              {footSocials.map((s) => (
                <a key={s.icon} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  <SocialIcon name={s.icon} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2025 Kunal Singh · UX Design &amp; Project Management</span>
          <a href="https://www.linkedin.com/in/kunal-singh-2724571b2/" target="_blank" rel="noreferrer">Made with ♥ by Kunal</a>
        </div>
      </div>
    </footer>
  );
}
