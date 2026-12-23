import { useState } from "react";
import { ArrowUpRight, Instagram, Mail, MapPin } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { siteInfo } from "../data/siteInfo.js";

export default function Contact() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setNotice("Your message is ready, but this preview is not connected to a mail service. Add the team’s contact details before launch.");
  }

  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let’s talk<br /><span>all things swim.</span></>} description="Questions about joining, training, or partnering with us? We’d love to hear from you." />
      <section className="contact-section section-wrap">
        <div className="contact-details"><span className="eyebrow">Get in touch</span><h2 className="display-title">We’re all ears.</h2><p>Send us a note and we’ll help point you in the right direction.</p>
          <div className="contact-detail"><span><Mail size={18} /></span><div><small>Email</small><strong>{siteInfo.email}</strong></div></div>
          <div className="contact-detail"><span><MapPin size={18} /></span><div><small>Location</small><strong>{siteInfo.location}</strong></div></div>
          <a className="contact-social" href={siteInfo.social.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /><span>Instagram <small>Social profile placeholder</small></span><ArrowUpRight size={17} /></a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h3>Drop us a message</h3>
          <label>Your name<input name="name" autoComplete="name" required placeholder="Full name" /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <label>What’s on your mind?<textarea name="message" rows="5" required minLength="10" placeholder="Tell us how we can help (at least 10 characters)" /></label>
          <button type="submit" className="button button-primary">Send message <ArrowUpRight size={17} /></button>
          <p className="form-notice" aria-live="polite">{notice}</p>
        </form>
      </section>
      <section className="map-section section-wrap" aria-label="Team location">
        <div className="map-placeholder"><span className="map-grid" aria-hidden="true" /><span className="map-pin"><MapPin size={24} /></span><div><span className="eyebrow">Find the pool</span><h2 className="display-title">Location details<br />coming soon.</h2><p>Team location has not been provided yet.</p></div><div className="map-label">KIVU AQUASTORM <span>LOCATION PLACEHOLDER</span></div></div>
      </section>
    </>
  );
}
