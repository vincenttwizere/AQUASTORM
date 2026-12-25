import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import About from "./pages/About.jsx";
import Article from "./pages/Article.jsx";
import Contact from "./pages/Contact.jsx";
import Events from "./pages/Events.jsx";
import Gallery from "./pages/Gallery.jsx";
import Home from "./pages/Home.jsx";
import Join from "./pages/Join.jsx";
import News from "./pages/News.jsx";
import Team from "./pages/Team.jsx";
import Training from "./pages/Training.jsx";
import { articles } from "./data/news.js";
import { translateText, useLanguage } from "./i18n.jsx";

const routeMeta = {
  "/": ["KIVU AQUASTORM | Find your current", "Meet KIVU AQUASTORM, a welcoming swimming team built on courage, commitment, and showing up for each other."],
  "/about": ["Our Story | KIVU AQUASTORM", "Discover the story, mission, values, and coaches of KIVU AQUASTORM."],
  "/team": ["Meet the Team | KIVU AQUASTORM", "Meet the swimmers of KIVU AQUASTORM and find your squad."],
  "/training": ["Training | KIVU AQUASTORM", "Explore weekly training sessions, squads, levels, and locations."],
  "/events": ["Events & Results | KIVU AQUASTORM", "See upcoming swimming events, team results, and records."],
  "/gallery": ["Gallery | KIVU AQUASTORM", "Moments from the pool and community at KIVU AQUASTORM."],
  "/news": ["News | KIVU AQUASTORM", "Read the latest team updates and stories from KIVU AQUASTORM."],
  "/join": ["Join Us | KIVU AQUASTORM", "Take the first step to joining KIVU AQUASTORM."],
  "/contact": ["Contact | KIVU AQUASTORM", "Contact KIVU AQUASTORM with questions about training, joining, or partnerships."],
};

function PageMetadata() {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const article = pathname.startsWith("/news/") ? articles.find((item) => pathname === `/news/${item.slug}`) : null;
    const metadata = article
      ? [`${translateText(article.title, language)} | KIVU AQUASTORM`, translateText(article.excerpt, language)]
      : (routeMeta[pathname] || ["Page Not Found | KIVU AQUASTORM", "The page you requested could not be found."]).map((text) => translateText(text, language));
    document.title = metadata[0];
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = metadata[1];
  }, [pathname, language]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NotFound() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  return <section className="not-found-section section-wrap"><span className="eyebrow">{tx("Lost your lane?")}</span><h1 className="display-title">{tx("This page isn’t")}<br />{tx("in our pool.")}</h1><p>{tx("We couldn’t find the page you were looking for.")}</p><Link className="button button-primary" to="/">{tx("Back to home")} <span aria-hidden="true">↗</span></Link></section>;
}

export default function App() {
  return (
    <>
      <PageMetadata />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="team" element={<Team />} />
          <Route path="training" element={<Training />} />
          <Route path="events" element={<Events />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<Article />} />
          <Route path="join" element={<Join />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
