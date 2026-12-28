import { ArrowUpRight, Facebook, Instagram, Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import { siteInfo } from "../data/siteInfo.js";
import { useLanguage } from "../i18n.jsx";

export default function Footer() {
  const { t } = useLanguage();
  const socialLinks = [
    { label: t.footer.instagram, href: siteInfo.social.instagram, Icon: Instagram },
    { label: t.footer.facebook, href: siteInfo.social.facebook, Icon: Facebook },
    { label: t.footer.tiktok, href: siteInfo.social.tiktok, Icon: Music2 },
  ];

  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <img className="brand-logo" src="/images/kivu-aquastorm-logo.jpg" alt="KIVU AQUASTORM swimming team" />
          </Link>
          <p>{t.footer.tagline}</p>
        </div>
        <div className="footer-links">
          <div><h2>{t.footer.explore}</h2><Link to="/about">{t.footer.story}</Link><Link to="/team">{t.footer.theTeam}</Link><Link to="/training">{t.footer.training}</Link><Link to="/events">{t.footer.events}</Link></div>
          <div><h2>{t.footer.involved}</h2><Link to="/join">{t.footer.join}</Link><Link to="/news">{t.footer.latest}</Link><Link to="/contact">{t.footer.contact}</Link><Link to="/gallery">{t.footer.gallery}</Link></div>
          <div>
            <h2>{t.footer.followUs}</h2>
            <p>{siteInfo.location}</p>
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                <Icon size={16} aria-hidden="true" /> {label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="section-wrap footer-bottom">
        <span>© {new Date().getFullYear()} KIVU AQUASTORM</span>
        <span>{t.footer.bottom}</span>
      </div>
    </footer>
  );
}
