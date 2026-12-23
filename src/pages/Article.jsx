import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import { articles } from "../data/news.js";

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    return <section className="not-found-section section-wrap"><span className="eyebrow">Story not found</span><h1 className="display-title">That page has drifted away.</h1><p>We couldn’t find the story you were looking for.</p><Link className="button button-primary" to="/news">Back to news <ArrowLeft size={17} /></Link></section>;
  }
  return (
    <>
      <PageHero eyebrow={article.category} title={article.title} description={article.excerpt} />
      <article className="article-section section-wrap">
        <Photo id={article.image} alt="" width={1500} loading="eager" className="article-cover" />
        <div className="article-body"><span className="eyebrow">{article.date}</span><p>{article.body}</p><p>At KIVU AQUASTORM, every swimmer’s journey is different. We’re here for each other, in every lane and at every stage.</p><Link to="/contact" className="text-link">Get in touch <ArrowUpRight size={17} /></Link></div>
      </article>
    </>
  );
}
