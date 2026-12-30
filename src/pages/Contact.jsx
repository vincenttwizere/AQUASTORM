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
        <div className="map-placeholder">
          <iframe
            className="map-embed"
            title={tx("Map showing Rubavu on Lake Kivu")}
            src="https://www.openstreetmap.org/export/embed.html?bbox=29.1500%2C-1.7700%2C29.2800%2C-1.6100&layer=mapnik&marker=-1.6794%2C29.2228"
            loading="lazy"
          />
          <div className="map-place-marker" aria-label={tx("Rubavu, Lake Kivu")}>
            <MapPin size={18} aria-hidden="true" />
            <span>{tx("Rubavu")}</span>
            <small>{tx("Lake Kivu")}</small>
          </div>
          <div className="map-location-card">
            <span className="eyebrow">{tx("Find the pool")}</span>
            <h2 className="display-title">{tx("Rubavu")}<br />{tx("Lake Kivu")}</h2>
            <p>{tx("KIVU AQUASTORM training location")}</p>
            <a
              className="text-link"
              href="https://www.openstreetmap.org/?mlat=-1.6794&mlon=29.2228#map=13/-1.6794/29.2228"
              target="_blank"
              rel="noreferrer"
            >
              {tx("Open map")} <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
