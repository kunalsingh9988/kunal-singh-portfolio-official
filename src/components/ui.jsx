import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* ---------- icons (stroke style, lucide-like) ---------- */

const P = {
  cursor: (
    <path d="M5 3l7 17 2.2-6.8L21 11 5 3z" fill="currentColor" stroke="none" />
  ),
  list: (
    <>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <path d="M3 6h.01M3 12h.01M3 18h.01" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  send: (
    <>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </>
  ),
  monitor: (
    <>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  pen: (
    <>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </>
  ),
  flag: (
    <>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <path d="M4 22v-7" />
    </>
  ),
  framer: (
    <path d="M5 3h14v6h-7l7 6v6h-7v-6H5V9h7L5 3z" fill="currentColor" stroke="none" />
  ),
  megaphone: (
    <>
      <path d="M3 11l18-7-4 14-6-3" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </>
  ),
  box: (
    <>
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 2 1.73l7 4a2 2 0 0 0 2-2l7-4A2 2 0 0 0 21 16z" />
      <path d="M3.3 7 12 12l8.7-5" />
      <path d="M12 22V12" />
    </>
  ),
  research: (
    <>
      <rect x="2" y="4" width="14" height="10" rx="2" />
      <path d="M9 18h.01" />
      <circle cx="17.5" cy="17.5" r="3.5" />
      <path d="M21 21l-1.5-1.5" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <path d="M12 15V3" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  chev: <path d="M9 18l6-6-6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  video: (
    <>
      <rect x="2" y="6" width="13" height="12" rx="2" />
      <path d="M15 10.5 22 7v10l-7-3.5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m5 19 5.5-5.5a1.5 1.5 0 0 1 2 0L21 21" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  shield: (
    <path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" />
  ),
  sparkle: <path d="M12 2c0 5.5-4.5 10-10 10 5.5 0 10 4.5 10 10 0-5.5 4.5-10 10-10-5.5 0-10-4.5-10-10z" fill="currentColor" stroke="none" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
};

export function Icon({ name, size = 20, sw = 1.8, className, style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {P[name]}
    </svg>
  );
}

/* ---------- sticker badges (faithful SVG replicas) ---------- */

export function StickerSparkle({ size = 56, rotate = -12, className, style }) {
  return (
    <span className={`sticker ${className || ""}`} style={{ width: size, height: size, transform: `rotate(${rotate}deg)`, ...style }} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 3.5px 3.5px rgba(0,180,216,0.45))" }}>
        <path d="M22 2 C22 13 13 22 2 22 C13 22 22 31 22 42 C22 31 31 22 42 22 C31 22 22 13 22 2 Z" fill="#FFFFFF" />
        <path d="M22 5 C22 14.5 14.5 22 5 22 C14.5 22 22 29.5 22 39 C22 29.5 29.5 22 39 22 C29.5 22 22 14.5 22 5 Z" fill="#00B4D8" />
        <circle cx="22" cy="22" r="3" fill="#FFFFFF" />
      </svg>
    </span>
  );
}

export function StickerSun({ size = 62, rotate = 14, className, style }) {
  return (
    <span className={`sticker ${className || ""}`} style={{ width: size, height: size, transform: `rotate(${rotate}deg)`, ...style }} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 3.5px 3.5px rgba(255,183,3,0.45))" }}>
        <circle cx="24" cy="24" r="22.5" fill="#FFFFFF" />
        <path d="M24 3.5 C26.3 3.5 28.1 5.8 30.2 6.5 C32.4 7.2 34.8 7.2 36.6 8.6 C38.4 10 39.6 12 40.7 14 C41.8 16 43.3 17.8 43.6 20.1 C44 22.4 44 25.2 43.6 27.5 C43.3 29.8 41.8 31.6 40.7 33.6 C39.6 35.6 38.4 37.6 36.6 39 C34.8 40.4 32.4 40.4 30.2 41.1 C28.1 41.8 26.3 44.1 24 44.1 C21.7 44.1 19.9 41.8 17.8 41.1 C15.6 40.4 13.2 40.4 11.4 39 C9.6 37.6 8.4 35.6 7.3 33.6 C6.2 31.6 4.7 29.8 4.4 27.5 C4 25.2 4 22.4 4.4 20.1 C4.7 17.8 6.2 16 7.3 14 C8.4 12 9.6 10 11.4 8.6 C13.2 7.2 15.6 7.2 17.8 6.5 C19.9 5.8 21.7 3.5 24 3.5 Z" fill="#FFC300" />
        <circle cx="18" cy="21" r="2.4" fill="#111111" />
        <circle cx="30" cy="21" r="2.4" fill="#111111" />
        <path d="M19 29.5 Q24 33 29 29.5" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}

export function StickerHeart({ size = 56, rotate = 10, className, style }) {
  return (
    <span className={`sticker ${className || ""}`} style={{ width: size, height: size, transform: `rotate(${rotate}deg)`, ...style }} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 3.5px 3.5px rgba(255,51,102,0.45))" }}>
        <path d="M22 37 L20 35.2 C9.6 25.8 2.5 19.5 2.5 11.8 C2.5 5.5 7.4 0.5 13.7 0.5 C17.3 0.5 20.7 2.2 22 4.9 C23.3 2.2 26.7 0.5 30.3 0.5 C36.6 0.5 41.5 5.5 41.5 11.8 C41.5 19.5 34.4 25.8 24 35.2 L22 37 Z" fill="#FFFFFF" />
        <path d="M22 34 L20.3 32.5 C10.9 23.9 4.5 18.2 4.5 11.8 C4.5 7 8.3 3.2 13.7 3.2 C16.9 3.2 20 4.9 22 7.4 C24 4.9 27.1 3.2 30.3 3.2 C35.7 3.2 39.5 7 39.5 11.8 C39.5 18.2 33.1 23.9 23.7 32.5 L22 34 Z" fill="#FF3366" />
        <path d="M11 9 C9 11.5 8.5 15 8.5 17" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      </svg>
    </span>
  );
}

export function StickerBolt({ size = 52, rotate = -10, className, style }) {
  return (
    <span className={`sticker ${className || ""}`} style={{ width: size * 0.82, height: size, transform: `rotate(${rotate}deg)`, ...style }} aria-hidden="true">
      <svg viewBox="0 0 36 46" fill="none" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 3.5px 3.5px rgba(255,159,28,0.45))" }}>
        <path d="M21 2 L4 25 L16.5 25 L13 44 L32 19 L19.5 19 L25 2 Z" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" fill="#FFFFFF" />
        <path d="M21 3 L5 24 L16.5 24 L13.5 41 L30.5 20 L19.5 20 L24.5 3 Z" fill="#FF9F1C" stroke="#F59E0B" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function StickerStar({ size = 56, rotate = -8, className, style }) {
  return (
    <span className={`sticker ${className || ""}`} style={{ width: size, height: size, transform: `rotate(${rotate}deg)`, ...style }} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 3.5px 3.5px rgba(16,185,129,0.45))" }}>
        <path d="M22 2 L27.5 15.5 L42 16.5 L31 26.5 L34.5 41 L22 33 L9.5 41 L13 26.5 L2 16.5 L16.5 15.5 Z" fill="#FFFFFF" />
        <path d="M22 5 L26.8 16.8 L39.5 17.6 L30 26.3 L33 39 L22 32 L11 39 L14 26.3 L4.5 17.6 L17.2 16.8 Z" fill="#10B981" />
        <circle cx="22" cy="22" r="3" fill="#FFFFFF" />
      </svg>
    </span>
  );
}

/* tiny sparkle glyph used inside headline pills */
export function PillSparkle({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c0 5.5-4.5 10-10 10 5.5 0 10 4.5 10 10 0-5.5 4.5-10 10-10-5.5 0-10-4.5-10-10z" />
    </svg>
  );
}

/* headline pill sticker — colored rotated chip with label + sparkle */
export function HeadPill({ children, color = "#10b981", rotate = 20, size = 12.5, className = "" }) {
  return (
    <span className={`head-pill ${className}`} style={{ "--hp-bg": color, transform: `rotate(${rotate}deg)`, fontSize: size }}>
      <PillSparkle size={size + 1} />
      <span>{children}</span>
    </span>
  );
}

/* ---------- social icons (filled brand glyphs) ---------- */

export function SocialIcon({ name, size = 18 }) {
  const d = {
    x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    instagram:
      "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
    dribbble:
      "M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm7.94 5.53a10.2 10.2 0 0 1 2.3 6.36c-.34-.07-3.7-.8-7.09-.34-.07-.17-.15-.35-.23-.53-.22-.51-.46-1.02-.73-1.51 3.76-1.54 5.46-3.75 5.75-3.98zM12 1.78c2.6 0 4.99.98 6.8 2.57-.24.29-1.75 2.33-5.4 3.65a51.3 51.3 0 0 0-3.8-4.99A10.3 10.3 0 0 1 12 1.78zm-8.5 3.1A10.16 10.16 0 0 1 7.9 3.26a62.6 62.6 0 0 1 3.78 4.92c-4.76 1.27-9 1.25-9.44 1.25.11-1.87.8-3.55 1.26-4.55zM1.76 12v-.31c.4.01 4.66.07 9.85-1.32.27.54.54 1.09.79 1.65l-.37.11c-4.95 1.6-7.6 5.97-7.82 6.35A10.19 10.19 0 0 1 1.76 12zM12 22.24a10.2 10.2 0 0 1-6.28-2.15c.16-.33 1.94-4.1 7.45-5.9.02 0 .05-.01.07-.02a43.5 43.5 0 0 1 2.24 7.95 10.22 10.22 0 0 1-3.48.12zm5.03-1.43a45 45 0 0 0-2.07-7.37c3.16-.5 5.94.32 6.28.43a10.26 10.26 0 0 1-4.21 6.94z",
    linkedin:
      "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73C24 .77 23.2 0 22.22 0z",
    behance:
      "M22 7h-7V5h7v2zm1.73 10c-.89 1.89-2.55 2.92-4.87 2.92-4.2 0-5.86-3.08-5.86-6.91 0-3.88 1.97-7.01 5.97-7.01 2.04 0 3.53.87 4.6 2.38.96 1.35 1.35 3.12 1.28 4.77h-8.9c.08 2.42 1.28 4.19 3.9 4.19 1.53 0 2.52-.75 3.17-2.34h2.71zM14.95 11.5h6.01c-.11-2.18-1.34-3.5-2.99-3.5-1.76 0-2.95 1.42-3.02 3.5zM0 20h8.1c1.61 0 2.83-.37 3.72-1.07.85-.67 1.29-1.68 1.29-2.91 0-1.86-1.03-3.09-2.87-3.61 1.45-.59 2.31-1.7 2.31-3.26 0-1.13-.35-2.06-1.03-2.74C10.68 5.56 9.52 5.24 7.6 5.24H0V20zm6.63-7.52c1.06 0 2.05-.4 2.05-1.46 0-.99-.84-1.5-1.92-1.5H2.95v2.96h3.68zm.24 5.05H2.96v-3.27h3.91c1.16 0 2.16.51 2.16 1.7 0 1.15-.9 1.57-2.16 1.57z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d[name]} />
    </svg>
  );
}

/* ---------- link-destination icons ---------- */

export function BtnIcon({ name, size = 16 }) {
  if (name === "behance") return <SocialIcon name="behance" size={size} />;
  if (name === "download") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    );
  }
  if (name === "figma") {
    return (
      <svg viewBox="0 0 16 24" width={(size * 2) / 3} height={size} aria-hidden="true">
        <path d="M4 8a4 4 0 0 1 0-8h4v8H4z" fill="#F24E1E" />
        <path d="M8 0h4a4 4 0 1 1 0 8H8V0z" fill="#FF7262" />
        <path d="M4 16a4 4 0 0 1 0-8h4v8H4z" fill="#A259FF" />
        <circle cx="12" cy="12" r="4" fill="#1ABCFE" />
        <path d="M0 16h8v4a4 4 0 0 1-8 0v-4z" fill="#0ACF83" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10z" />
    </svg>
  );
}

/* ---------- button / reveal ---------- */

export function Btn({ children, to, href, className = "", style, onClick }) {
  const cls = `btn ${className}`;
  if (to) return <Link to={to} className={cls} style={style} onClick={onClick}>{children}</Link>;
  const external = href?.startsWith("http") || href?.endsWith(".pdf");
  return (
    <a href={href || "#"} className={cls} style={style} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} onClick={onClick}>
      {children}
    </a>
  );
}

export function Reveal({ children, delay = 0, className = "", as: Tag = "div", style, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight - 40) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- section header: kicker + headline row w/ sticker + pill + sub ---------- */

const NAMED_COLORS = { emerald: "#10b981", orange: "#ff9f1c", violet: "#8b5cf6", cyan: "#00b4d8", pink: "#ff3366", blue: "#3563d9" };

export function SectionHead({ kicker, kickerColor, sticker, title, pill, pillColor, pillRotate = 20, chip, chipColor, sub, center = true }) {
  const pillText = pill || chip;
  const pillBg = NAMED_COLORS[pillColor] || NAMED_COLORS[chipColor] || pillColor || chipColor || "#8b5cf6";
  return (
    <div className={`sec-head ${center ? "center" : ""}`}>
      {kicker && (
        <Reveal>
          <span className="kicker" style={kickerColor ? { color: kickerColor } : undefined}>{kicker}</span>
        </Reveal>
      )}
      <Reveal delay={70} className="headline-row">
        {sticker}
        <h2 className="sec-title">{title}</h2>
        {pillText && <HeadPill color={pillBg} rotate={pillRotate}>{pillText}</HeadPill>}
      </Reveal>
      {sub && <Reveal delay={150}><p className="sec-sub">{sub}</p></Reveal>}
    </div>
  );
}

/* ---------- work archive card ---------- */

export function WorkCard({ p, handle, year }) {
  return (
    <Link to={`/projects/${p.slug}`} className="wcard">
      <div className="im"><img src={p.img} alt={p.title} loading="lazy" /></div>
      <div className="wmeta">
        <div className="wmeta-top">
          <span className="handle">{handle}</span>
          <span className="year">{year}</span>
        </div>
        <h3>{p.title}</h3>
        <p className="sub">{p.tag}</p>
      </div>
    </Link>
  );
}

/* ---------- resume version chooser ---------- */

const RESUMES = [
  {
    key: "uiux",
    title: "UI/UX Designer",
    sub: "Product design, case studies & craft",
    file: "/assets/Kunal_Singh_Resume_UIUX.pdf",
    name: "Kunal_Singh_Resume_UIUX.pdf",
    color: "#8b5cf6",
  },
  {
    key: "pm",
    title: "Project Manager",
    sub: "Delivery, leadership & process",
    file: "/assets/Kunal_Singh_Resume_PM.pdf",
    name: "Kunal_Singh_Resume_PM.pdf",
    color: "#ff9f1c",
  },
];

export function openResumeChooser() {
  window.dispatchEvent(new Event("resume-chooser"));
}

export function ResumeModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("resume-chooser", show);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("resume-chooser", show);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  if (!open) return null;

  const download = (r) => {
    const a = document.createElement("a");
    a.href = r.file;
    a.download = r.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setOpen(false);
  };

  return (
    <div className="resume-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Choose a resume">
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        <button className="resume-x" onClick={() => setOpen(false)} aria-label="Close">
          <Icon name="x" size={16} sw={2.2} />
        </button>
        <span className="kicker" style={{ color: "#10b981" }}>DOWNLOAD RESUME</span>
        <h3>Which resume do you need?</h3>
        <div className="resume-opts">
          {RESUMES.map((r) => (
            <button key={r.key} className="resume-opt" onClick={() => download(r)}>
              <span className="resume-ico" style={{ background: r.color + "14", color: r.color }}>
                <Icon name="download" size={18} sw={2} />
              </span>
              <span className="resume-txt">
                <b>{r.title}</b>
                <span>{r.sub} · PDF</span>
              </span>
              <Icon name="chev" size={16} sw={2.2} className="resume-go" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- mad-libs inquiry form ---------- */

const SCOPES = ["UI/UX Design — Product or App", "Website / Storefront Design", "Framer Website Build", "Project Management & Delivery", "UX Audit & Research"];
const BUDGETS = ["$1k – $5k", "$5k – $15k", "$15k – $50k", "Ongoing Retainer"];
const TIMELINES = ["Within 2–4 Weeks", "Next Month", "This Quarter", "Exploratory / Flexible"];

export function InquiryForm() {
  const [f, setF] = useState({ name: "", company: "", scope: SCOPES[0], budget: BUDGETS[1], email: "", timeline: TIMELINES[0], brief: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    const body = [
      `Hello Kunal,`,
      ``,
      `I'm ${f.name || "—"}, building at ${f.company || "—"}.`,
      `We're looking to partner on: ${f.scope}`,
      `Target budget: ${f.budget}`,
      `Reach me at: ${f.email || "—"}, aiming to kick off: ${f.timeline}`,
      ``,
      f.brief,
    ].join("\n");
    window.location.href = `mailto:kusing51@gmail.com?subject=${encodeURIComponent(`Project inquiry — ${f.scope}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="inq" onSubmit={send}>
      <div className="inq-line">
        <span>Hello, I’m</span>
        <input type="text" placeholder="Your Name" value={f.name} onChange={set("name")} aria-label="Your name" />
        <span>, building at</span>
        <input type="text" placeholder="Company or Studio" value={f.company} onChange={set("company")} aria-label="Company or studio" />
        <span>.</span>
      </div>
      <div className="inq-line">
        <span>We’re looking to partner on</span>
        <select value={f.scope} onChange={set("scope")} aria-label="Project scope">
          {SCOPES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span>, with a target budget of</span>
        <select value={f.budget} onChange={set("budget")} aria-label="Budget">
          {BUDGETS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span>.</span>
      </div>
      <div className="inq-line">
        <span>Reach me directly at</span>
        <input type="email" placeholder="name@company.com" value={f.email} onChange={set("email")} aria-label="Email" />
        <span>aiming to kick off in</span>
        <select value={f.timeline} onChange={set("timeline")} aria-label="Timeline">
          {TIMELINES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span>.</span>
      </div>
      <div className="inq-line inq-vision">
        <span className="inq-vision-label">Tell us a bit more about the problem or vision:</span>
        <textarea
          placeholder="A few lines about the product, users, or the outcome you want…"
          value={f.brief}
          onChange={set("brief")}
          aria-label="Project brief"
        />
      </div>
      <div className="inq-foot">
        <span className="inq-note">
          <Icon name="shield" size={15} sw={2} />
          Responds in &lt; 24 hrs
        </span>
        <button type="submit" className="btn">
          Send Inquiry
          <Icon name="send" size={15} sw={2} />
        </button>
      </div>
    </form>
  );
}
