import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import { articles } from "../data/news.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Article() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    return <section className="not-found-section section-wrap"><span className="eyebrow">{tx("Story not found")}</span><h1 className="display-title">{tx("That page has drifted away.")}</h1><p>{tx("We couldn’t find the story you were looking for.")}</p><Link className="button button-primary" to="/news">{tx("Back to news")} <ArrowLeft size={17} /></Link></section>;
  }
  return (
    <>
      <PageHero eyebrow={tx(article.category)} title={tx(article.title)} description={tx(article.excerpt)} />
      <article className="article-section section-wrap">
        <Photo id={article.image} alt="" width={1500} loading="eager" className="article-cover" />
        <div className="article-body"><span className="eyebrow">{tx(article.date)}</span><p>{tx(article.body)}</p><p>{tx("At KIVU AQUASTORM, every swimmer’s journey is different. We’re here for each other, in every lane and at every stage.")}</p><Link to="/contact" className="text-link">{tx("Get in touch")} <ArrowUpRight size={17} /></Link></div>
      </article>
    </>
  );
}
