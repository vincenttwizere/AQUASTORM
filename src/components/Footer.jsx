import { ArrowUpRight, Instagram, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import { siteInfo } from "../data/siteInfo.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><Waves size={22} strokeWidth={2.5} /></span>
            <span className="brand-copy"><strong>KIVU</strong><small>AQUASTORM</small></span>
          </Link>
          <p>Find your current. Find your people.</p>
        </div>
        <div className="footer-links">
          <div><h2>Explore</h2><Link to="/about">Our story</Link><Link to="/team">The team</Link><Link to="/training">Training</Link><Link to="/events">Events & results</Link></div>
          <div><h2>Get involved</h2><Link to="/join">Join us</Link><Link to="/news">Latest news</Link><Link to="/contact">Contact</Link><Link to="/gallery">Gallery</Link></div>
          <div><h2>Say hello</h2><p>{siteInfo.location}</p><a href={siteInfo.social.instagram} target="_blank" rel="noreferrer"><Instagram size={16} aria-hidden="true" /> Instagram profile placeholder <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        </div>
      </div>
      <div className="section-wrap footer-bottom">
        <span>© {new Date().getFullYear()} KIVU AQUASTORM</span>
        <span>Built on teamwork. Powered by water.</span>
      </div>
    </footer>
  );
}
