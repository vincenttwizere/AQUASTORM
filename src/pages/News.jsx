import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import { articles } from "../data/news.js";

export default function News() {
  return (
    <>
      <PageHero eyebrow="News" title={<>Good things<br /><span>make waves.</span></>} description="A little bit of what’s happening on our side of the pool." />
      <section className="news-list-section section-wrap">
        <div className="news-feature"><Link to={`/news/${articles[0].slug}`} className="news-feature-image"><Photo id={articles[0].image} alt="" width={1300} /><span>Latest story <ArrowUpRight size={17} /></span></Link><div className="news-feature-copy"><span className="eyebrow">{articles[0].category} · {articles[0].date}</span><h2 className="display-title">{articles[0].title}</h2><p>{articles[0].excerpt}</p><Link className="text-link" to={`/news/${articles[0].slug}`}>Read the story <ArrowUpRight size={17} /></Link></div></div>
        <div className="news-list-header"><span className="eyebrow">From the team</span><h2 className="display-title">More stories</h2></div>
        {articles.length > 1 ? <div className="news-grid news-list-grid">{articles.slice(1).map((article) => <Link to={`/news/${article.slug}`} className="news-card" key={article.slug}><div className="news-card-image"><Photo id={article.image} alt="" width={740} /><span className="news-card-arrow"><ArrowUpRight size={18} /></span></div><div className="news-card-meta"><span>{article.category}</span><span>{article.date}</span></div><h3>{article.title}</h3><p>{article.excerpt}</p></Link>)}</div> : <div className="empty-state"><p>No more stories yet. Check back soon.</p></div>}
      </section>
    </>
  );
}
