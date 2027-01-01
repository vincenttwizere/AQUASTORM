import { ArrowDown, ArrowUpRight, CalendarDays, MapPin, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import Photo from "../components/Photo.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { homeContent } from "../data/home.js";
import { useLanguage } from "../i18n.jsx";

export default function Home() {
  const { t } = useLanguage();
  return (
    <>
      <section className="home-hero">
        <Photo id="photo-1530549387789-4c1017266635" alt="Swimmer powering through bright blue water" width={1800} loading="eager" className="home-hero-image" />
        <div className="home-hero-shade" />
        <div className="section-wrap home-hero-content">
          <div className="hero-kicker"><span /> {t.home.kicker}</div>
          <h1 className="display-title">KIVU<br /><span>AQUASTORM</span></h1>
          <p>{t.home.tag}<br />{t.home.people}</p>
          <Button to="/join">{t.home.join}</Button>
          <a className="hero-scroll" href="#welcome"><span>{t.home.scroll}</span><ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero-aside" aria-hidden="true"><span>SWIM</span><i /></div>
        <div className="hero-event">
          <span className="eyebrow">{t.home.horizon}</span>
          <strong>{homeContent.nextEvent.label}</strong>
          <span><CalendarDays size={14} /> {homeContent.nextEvent.date}</span>
          <span><MapPin size={14} /> {homeContent.nextEvent.location}</span>
        </div>
      </section>

      <section id="welcome" className="welcome-section section-wrap">
        <div className="welcome-copy">
          <span className="eyebrow">{t.home.more}</span>
          <h2 className="display-title">{t.home.strong}<br /><span>{t.home.together}</span></h2>
        </div>
        <div className="welcome-description">
          <p>{t.home.welcome}</p>
          <Link className="text-link" to="/about">{t.home.know} <ArrowUpRight size={17} /></Link>
        </div>
        <div className="welcome-mark" aria-hidden="true"><Waves size={96} strokeWidth={1} /></div>
      </section>

      <section className="event-strip">
        <div className="section-wrap event-strip-inner">
          <div><span className="eyebrow">{t.home.make}</span><h2 className="display-title">{t.home.next} {homeContent.nextEvent.label}</h2></div>
          <div className="event-strip-meta"><span><CalendarDays size={17} />{homeContent.nextEvent.date}</span><span><MapPin size={17} />{homeContent.nextEvent.location}</span></div>
          <Button to="/events" variant="outline">{t.home.seeEvents}</Button>
        </div>
      </section>

      <section className="news-section section-wrap">
        <div className="section-topline">
          <SectionHeading eyebrow={t.home.from} title={t.home.latest} description={t.home.stories} />
          <Link to="/news" className="text-link desktop-link">{t.home.allStories} <ArrowUpRight size={17} /></Link>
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
        <Link to="/news" className="text-link mobile-link">{t.home.allStories} <ArrowUpRight size={17} /></Link>
      </section>

      <section className="testimonial-section">
        <div className="section-wrap">
          <SectionHeading eyebrow={t.home.testimonialEyebrow} title={t.home.testimonialTitle} description={t.home.testimonialDescription} centered />
          <div className="testimonial-marquee">
            <div className="testimonial-track">
              <div className="testimonial-set">
                {t.home.testimonials.map((testimonial) => (
                  <article className="testimonial-card" key={testimonial.name}>
                    <Photo id={testimonial.image} alt="" width={180} loading="eager" className="testimonial-avatar" />
                    <div className="testimonial-person">
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                    <blockquote>{testimonial.quote}</blockquote>
                  </article>
                ))}
              </div>
              <div className="testimonial-set" aria-hidden="true">
                {t.home.testimonials.map((testimonial) => (
                  <article className="testimonial-card" key={`${testimonial.name}-duplicate`}>
                    <Photo id={testimonial.image} alt="" width={180} loading="eager" className="testimonial-avatar" />
                    <div className="testimonial-person">
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                    <blockquote>{testimonial.quote}</blockquote>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sponsor-section">
        <div className="section-wrap sponsor-inner">
          <div><span className="eyebrow">{t.home.stronger}</span><h2 className="display-title">{t.home.powered}<br />{t.home.community}</h2><p>{t.home.partners}</p></div>
          <Link to="/contact" className="sponsor-link">{t.home.become} <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="section-wrap home-cta-inner">
          <div><span className="eyebrow">{t.home.lane}</span><h2 className="display-title">{t.home.splash}<br />{t.home.splashEnd}</h2></div>
          <Button to="/join" variant="light">{t.home.place}</Button>
        </div>
      </section>
    </>
  );
}
