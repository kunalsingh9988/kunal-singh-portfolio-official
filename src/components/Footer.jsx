import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon, StickerHeart, openResumeChooser } from "./ui.jsx";

const footLinks = [
  { label: "Overview", to: "/" },
  { label: "Work Archive", to: "/#work" },
  { label: "Process Lab", to: "/#process" },
  { label: "Design Ethos", to: "/#approach" },
  { label: "Inquiry Brief", to: "/#contact" },
  { label: "Resume", resume: true },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kunal-singh-2724571b2/" },
  { label: "Behance", href: "https://www.behance.net/kunalsingh742" },
  { label: "Dribbble", href: "https://dribbble.com/kunzz483" },
  { label: "X / Twitter", href: "https://x.com/KunalSi92072743" },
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
              Kunal Singh is a UI/UX designer &amp; project manager who designs
              intuitive products and delivers them end-to-end — currently at
              Riverhouse Technologies, founder of Phimetric.
            </p>
            <a className="mail-hold" href="mailto:kusing51@gmail.com">
              <Icon name="mail" size={16} sw={2} />
              Hold to mail
            </a>
          </div>
          <div className="foot-col">
            <h5>Navigation</h5>
            {footLinks.map((l) =>
              l.resume ? (
                <a key={l.label} href="/assets/Kunal_Singh_Resume_UIUX.pdf" onClick={(e) => { e.preventDefault(); openResumeChooser(); }}>{l.label}</a>
              ) : (
                <Link key={l.label} to={l.to} onClick={(e) => go(e, l.to)}>{l.label}</Link>
              )
            )}
          </div>
          <div className="foot-col">
            <h5>Studio Telemetry</h5>
            <span className="tel">
              <span className="status-badge"><span className="dot g" /></span>
              All Systems Nominal
            </span>
            <span className="tel">
              <Icon name="globe" size={15} sw={1.8} />
              Worldwide Remote · IST / EST
            </span>
            <span className="tel">
              <Icon name="clock" size={15} sw={1.8} />
              &lt; 24h Inquiry Response
            </span>
          </div>
        </div>
        <div className="foot-bottom">
          <span className="foot-copy">
            © 2026 Kunal Singh • UX &amp; Project Management
            <span className="foot-made">
              Made with <StickerHeart size={20} rotate={10} /> by Kunal.
            </span>
          </span>
          <div className="foot-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
                <Icon name="arrow" size={12} sw={2.2} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
