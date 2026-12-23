import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { joinFaq, membershipFees } from "../data/join.js";
import { ageGroups } from "../data/team.js";

export default function Join() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setNotice("Your details look complete. This preview does not send registrations yet—please connect a team contact or registration service before launch.");
  }

  return (
    <>
      <PageHero eyebrow="Join the team" title={<>Your next chapter<br /><span>starts here.</span></>} description="Whether you’re new to swimming or ready for a new challenge, we’d love to help you find your lane." />
      <section className="join-section section-wrap">
        <div className="join-main">
          <div className="join-copy"><span className="eyebrow">Take the first step</span><h2 className="display-title">Let’s get<br />you started.</h2><p>Share a few details and the team can help you find a good place to begin. This demo form is not connected to a registration service.</p><div className="fees-card"><span className="eyebrow">Membership fees</span>{membershipFees.map((fee) => <div className="fee-row" key={fee.label}><span>{fee.label}</span><strong>{fee.amount}</strong></div>)}<small>Fees are placeholders—confirm current details with the team.</small></div></div>
          <form className="join-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <label>Swimmer’s name<input name="swimmerName" autoComplete="name" required placeholder="Full name" /></label>
              <label>Parent / guardian name<input name="guardianName" autoComplete="name" required placeholder="Full name" /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label>Phone number <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="Optional phone number" /></label>
              <label>Age group<select name="ageGroup" required defaultValue=""><option value="" disabled>Select an age group</option>{ageGroups.slice(1).map((group) => <option key={group}>{group}</option>)}<option>Not sure yet</option></select></label>
              <label>Swimming experience<select name="experience" required defaultValue=""><option value="" disabled>Select your experience</option><option>New to team swimming</option><option>Some swimming experience</option><option>Currently swimming with a team</option></select></label>
            </div>
            <label className="consent-label"><input type="checkbox" name="consent" required /><span>I agree that the team may use these details to respond to my enquiry. <small>Privacy and data handling details must be added before launch.</small></span></label>
            <button type="submit" className="button button-primary">Check my details <ArrowUpRight size={17} /></button>
            <p className="form-notice" aria-live="polite">{notice}</p>
            {notice && <span className="form-notice-icon"><CheckCircle2 size={17} aria-hidden="true" /> Preview only</span>}
          </form>
        </div>
        <div className="faq-section"><div><span className="eyebrow">Good to know</span><h2 className="display-title">A few quick<br />answers.</h2></div><div className="faq-list">{joinFaq.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div>
      </section>
    </>
  );
}
