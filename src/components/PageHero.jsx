import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="section-wrap page-hero-inner">
        <div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span>{eyebrow}</span></div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title">{title}</h1>
        {description && <p className="page-hero-description">{description}</p>}
      </div>
    </section>
  );
}
