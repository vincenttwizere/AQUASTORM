import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Globe, Headphones, Menu, X } from "lucide-react";
import { useLanguage } from "../i18n.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const links = [
    [t.nav.about, "/about"],
    [t.nav.team, "/team"],
    [t.nav.training, "/training"],
    [t.nav.events, "/events"],
    [t.nav.gallery, "/gallery"],
    [t.nav.news, "/news"],
  ];

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="section-wrap header-inner">
        <Link className="brand" to="/" aria-label="Kivu Aquastorm home" onClick={closeMenu}>
          <img className="brand-logo" src="/images/kivu-aquastorm-logo.jpg" alt="KIVU AQUASTORM swimming team" />
          <span className="brand-copy"><strong>KIVU</strong><small>AQUASTORM</small></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="primary-navigation" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Primary navigation">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={closeMenu} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {label}
            </NavLink>
          ))}
          <NavLink className="nav-join" to="/join" onClick={closeMenu}>{t.nav.join} <span aria-hidden="true">↗</span></NavLink>
          <label className="language-select" aria-label="Choose language">
            <Globe size={15} aria-hidden="true" />
            <select value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="rw">Kinyarwanda</option>
            </select>
          </label>
          <NavLink className={({ isActive }) => isActive ? "nav-support active" : "nav-support"} to="/contact" onClick={closeMenu}>
            <Headphones size={16} aria-hidden="true" />
            <span>{t.nav.support}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
