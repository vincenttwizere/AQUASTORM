import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { joinFaq, membershipFees } from "../data/join.js";
import { ageGroups } from "../data/team.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Join() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setNotice(tx("Your details look complete."));
  }

  return (
    <>
      <PageHero eyebrow={tx("Join the team")} title={<>{tx("Your next chapter")}<br /><span>{tx("starts here.")}</span></>} description={tx("Whether you’re new to swimming or ready for a new challenge, we’d love to help you find your lane.")} />
      <section className="join-section section-wrap">
        <div className="join-main">
          <div className="join-copy"><span className="eyebrow">{tx("Take the first step")}</span><h2 className="display-title">{tx("Let’s get")}<br />{tx("you started.")}</h2><p>{tx("Share a few details and the team can help you find a good place to begin. This demo form is not connected to a registration service.")}</p><div className="fees-card"><span className="eyebrow">{tx("Membership fees")}</span>{membershipFees.map((fee) => <div className="fee-row" key={fee.label}><span>{tx(fee.label)}</span><strong>{tx(fee.amount)}</strong></div>)}<small>{tx("Fees are placeholders—confirm current details with the team.")}</small></div></div>
          <form className="join-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <label>{tx("Swimmer’s name")}<input name="swimmerName" autoComplete="name" required placeholder={tx("Full name")} /></label>
              <label>{tx("Parent / guardian name")}<input name="guardianName" autoComplete="name" required placeholder={tx("Full name")} /></label>
              <label>{tx("Email address")}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label>{tx("Phone number")} <span className="optional">({tx("optional")})</span><input name="phone" type="tel" autoComplete="tel" placeholder={tx("Optional phone number")} /></label>
              <label>{tx("Age group")}<select name="ageGroup" required defaultValue=""><option value="" disabled>{tx("Select an age group")}</option>{ageGroups.slice(1).map((group) => <option key={group}>{tx(group)}</option>)}<option>{tx("Not sure yet")}</option></select></label>
              <label>{tx("Swimming experience")}<select name="experience" required defaultValue=""><option value="" disabled>{tx("Select your experience")}</option><option>{tx("New to team swimming")}</option><option>{tx("Some swimming experience")}</option><option>{tx("Currently swimming with a team")}</option></select></label>
            </div>
            <label className="consent-label"><input type="checkbox" name="consent" required /><span>{tx("I agree that the team may use these details to respond to my enquiry.")} <small>{tx("Privacy and data handling details must be added before launch.")}</small></span></label>
            <button type="submit" className="button button-primary">{tx("Check my details")} <ArrowUpRight size={17} /></button>
            <p className="form-notice" aria-live="polite">{notice}</p>
            {notice && <span className="form-notice-icon"><CheckCircle2 size={17} aria-hidden="true" /> {tx("Preview only")}</span>}
          </form>
        </div>
        <div className="faq-section"><div><span className="eyebrow">{tx("Good to know")}</span><h2 className="display-title">{tx("A few quick")}<br />{tx("answers.")}</h2></div><div className="faq-list">{joinFaq.map((item) => <details key={item.question}><summary>{tx(item.question)}<span aria-hidden="true">+</span></summary><p>{tx(item.answer)}</p></details>)}</div></div>
      </section>
    </>
  );
}
