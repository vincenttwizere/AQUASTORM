import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "/about"],
  ["Team", "/team"],
  ["Training", "/training"],
  ["Events", "/events"],
  ["Gallery", "/gallery"],
  ["News", "/news"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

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
          <NavLink className="nav-join" to="/join" onClick={closeMenu}>Join the team <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </div>
    </header>
  );
}
