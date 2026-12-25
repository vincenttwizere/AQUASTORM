import { useState } from "react";
import { ArrowUpRight, Instagram, Mail, MapPin } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { siteInfo } from "../data/siteInfo.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Contact() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setNotice(tx("Your message is ready."));
  }

  return (
    <>
      <PageHero eyebrow={tx("Contact")} title={<>{tx("Let’s talk")}<br /><span>{tx("all things swim.")}</span></>} description={tx("Questions about joining, training, or partnering with us? We’d love to hear from you.")} />
      <section className="contact-section section-wrap">
        <div className="contact-details"><span className="eyebrow">{tx("Get in touch")}</span><h2 className="display-title">{tx("We’re all ears.")}</h2><p>{tx("Send us a note and we’ll help point you in the right direction.")}</p>
          <div className="contact-detail"><span><Mail size={18} /></span><div><small>{tx("Email")}</small><strong>{siteInfo.email}</strong></div></div>
          <div className="contact-detail"><span><MapPin size={18} /></span><div><small>{tx("Location")}</small><strong>{siteInfo.location}</strong></div></div>
          <a className="contact-social" href={siteInfo.social.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /><span>Instagram <small>{tx("Social profile placeholder")}</small></span><ArrowUpRight size={17} /></a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h3>{tx("Drop us a message")}</h3>
          <label>{tx("Your name")}<input name="name" autoComplete="name" required placeholder={tx("Full name")} /></label>
          <label>{tx("Email address")}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <label>{tx("What’s on your mind?")}<textarea name="message" rows="5" required minLength="10" placeholder={tx("Tell us how we can help (at least 10 characters)")} /></label>
          <button type="submit" className="button button-primary">{tx("Send message")} <ArrowUpRight size={17} /></button>
          <p className="form-notice" aria-live="polite">{notice}</p>
        </form>
      </section>
      <section className="map-section section-wrap" aria-label={tx("Team location")}>
        <div className="map-placeholder"><span className="map-grid" aria-hidden="true" /><span className="map-pin"><MapPin size={24} /></span><div><span className="eyebrow">{tx("Find the pool")}</span><h2 className="display-title">{tx("Location details")}<br />{tx("coming soon.")}</h2><p>{tx("Team location has not been provided yet.")}</p></div><div className="map-label">KIVU AQUASTORM <span>{tx("LOCATION PLACEHOLDER")}</span></div></div>
      </section>
    </>
  );
}
