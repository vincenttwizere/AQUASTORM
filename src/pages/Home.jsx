import { ArrowDown, ArrowUpRight, CalendarDays, MapPin, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import Photo from "../components/Photo.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { homeContent } from "../data/home.js";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Photo id="photo-1530549387789-4c1017266635" alt="Swimmer powering through bright blue water" width={1800} loading="eager" className="home-hero-image" />
        <div className="home-hero-shade" />
        <div className="section-wrap home-hero-content">
          <div className="hero-kicker"><span /> A team that moves as one</div>
          <h1 className="display-title">KIVU<br /><span>AQUASTORM</span></h1>
          <p>Find your current.<br />Find your people.</p>
          <Button to="/join">Join the team</Button>
          <a className="hero-scroll" href="#welcome"><span>Scroll to explore</span><ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero-aside" aria-hidden="true"><span>SWIM</span><i /></div>
        <div className="hero-event">
          <span className="eyebrow">On the horizon</span>
          <strong>{homeContent.nextEvent.label}</strong>
          <span><CalendarDays size={14} /> {homeContent.nextEvent.date}</span>
          <span><MapPin size={14} /> {homeContent.nextEvent.location}</span>
        </div>
      </section>

      <section id="welcome" className="welcome-section section-wrap">
        <div className="welcome-copy">
          <span className="eyebrow">More than a swim team</span>
          <h2 className="display-title">Strong strokes.<br /><span>Stronger together.</span></h2>
        </div>
        <div className="welcome-description">
          <p>Whether you’re finding your rhythm or chasing a new personal best, there’s a place for you in our lane. KIVU AQUASTORM is a community built on courage, commitment, and showing up for each other.</p>
          <Link className="text-link" to="/about">Get to know us <ArrowUpRight size={17} /></Link>
        </div>
        <div className="welcome-mark" aria-hidden="true"><Waves size={96} strokeWidth={1} /></div>
      </section>

      <section className="event-strip">
        <div className="section-wrap event-strip-inner">
          <div><span className="eyebrow">Make waves with us</span><h2 className="display-title">Next up: {homeContent.nextEvent.label}</h2></div>
          <div className="event-strip-meta"><span><CalendarDays size={17} />{homeContent.nextEvent.date}</span><span><MapPin size={17} />{homeContent.nextEvent.location}</span></div>
          <Button to="/events" variant="outline">See all events</Button>
        </div>
      </section>

      <section className="news-section section-wrap">
        <div className="section-topline">
          <SectionHeading eyebrow="From the pool deck" title="The latest" description="Team moments, updates, and stories worth sharing." />
          <Link to="/news" className="text-link desktop-link">All stories <ArrowUpRight size={17} /></Link>
        </div>
        <div className="news-grid">
          {homeContent.news.map((story, index) => (
            <Link to={`/news/${story.slug}`} className={`news-card news-card-${index + 1}`} key={story.slug}>
              <div className="news-card-image"><Photo id={story.image} alt="" width={740} /><span className="news-card-arrow"><ArrowUpRight size={18} /></span></div>
              <div className="news-card-meta"><span>{story.category}</span><span>{story.date}</span></div>
              <h3>{story.title}</h3>
            </Link>
          ))}
        </div>
        <Link to="/news" className="text-link mobile-link">All stories <ArrowUpRight size={17} /></Link>
      </section>

      <section className="sponsor-section">
        <div className="section-wrap sponsor-inner">
          <div><span className="eyebrow">Stronger currents, together</span><h2 className="display-title">Proudly powered<br />by our community.</h2><p>We’re grateful to the partners who help our swimmers go further.</p></div>
          <div className="sponsor-slots">
            {homeContent.sponsors.map((sponsor, index) => <div className="sponsor-slot" key={`${sponsor}-${index}`}><span>YOUR LOGO</span><small>{sponsor}</small></div>)}
          </div>
          <Link to="/contact" className="sponsor-link">Become a partner <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="section-wrap home-cta-inner">
          <div><span className="eyebrow">Your lane is waiting</span><h2 className="display-title">Ready to make<br />a splash?</h2></div>
          <Button to="/join" variant="light">Find your place</Button>
        </div>
      </section>
    </>
  );
}
