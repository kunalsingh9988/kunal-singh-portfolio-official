import { useState } from "react";
import { Reveal, SectionHead, SocialIcon } from "../components/ui.jsx";
import { socials } from "../data.js";

const TO_EMAIL = "kusing51@gmail.com";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Project enquiry — ${f.get("name")}`;
    const lines = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Plan: ${f.get("plan")}`,
      "",
      f.get("message"),
    ];
    window.location.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  return (
    <section className="contact-wrap">
      <div className="shell" style={{ paddingInline: 0 }}>
        <SectionHead
          center
          num="SAY HELLO"
          title={<>Let’s make <span className="serif">something fun.</span></>}
          sub="Tell me what you’re building — I’ll come back with a plan, a timeline and a quote, usually within 24 hours."
        />
        <Reveal delay={140} className="cform" as="form" onSubmit={submit}>
          <div className="f-row">
            <div className="f-field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" placeholder="Your name" required />
            </div>
            <div className="f-field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" placeholder="name@company.com" required />
            </div>
          </div>
          <div className="f-field">
            <label htmlFor="cf-plan">What do you need?</label>
            <select id="cf-plan" name="plan" defaultValue="UX/UI Design">
              {["UX/UI Design", "Website / Framer Build", "Mobile App Design", "E-commerce Storefront", "Brand & Identity", "Design + PM Retainer"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="f-field">
            <label htmlFor="cf-msg">Project brief</label>
            <textarea id="cf-msg" name="message" placeholder="What are you building, for whom, and by when?" required />
          </div>
          {sent ? (
            <p className="sent">Thanks! Your mail app should have opened — if not, write to {TO_EMAIL} directly ☕</p>
          ) : (
            <button type="submit" className="btn" style={{ width: "100%", justifyContent: "center" }}>Send it over →</button>
          )}
        </Reveal>
        <Reveal delay={200} className="contact-side">
          <span className="chip"><span className="dot" />Available Mon – Fri · Worldwide remote · IST / EST</span>
          <div className="social-row">
            {socials.map((s) => (
              <a key={s.icon} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <SocialIcon name={s.icon} size={17} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
