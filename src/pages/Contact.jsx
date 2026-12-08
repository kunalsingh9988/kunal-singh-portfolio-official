import { Btn, Reveal, SectionHead, InquiryForm } from "../components/ui.jsx";

export default function Contact() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 0 }}>
        <div className="shell">
          <SectionHead
            kicker="INITIATE TRANSMISSION · LET'S TALK"
            title={<>Let's build something <span className="hi">great together.</span></>}
            chip="Inquiry Form"
            chipColor="pink"
            sub="80+ projects shipped · 10+ teams &amp; clients · 2.5+ years of end-to-end delivery. Fill in the sentence below — it goes straight to my inbox."
          />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="shell">
          <Reveal className="contact-panel">
            <InquiryForm />
            <div className="inq-foot" style={{ marginTop: 8 }}>
              <Btn href="https://wa.me/916266750520" className="ghost">Chat on WhatsApp ↗</Btn>
              <span className="inq-note">Prefer to talk directly? Typical response &lt; 24 hrs.</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
