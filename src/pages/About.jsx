import { ArrowUpRight, Heart, Target, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { aboutContent } from "../data/about.js";
import { translateText, useLanguage } from "../i18n.jsx";

const valueIcons = [Heart, Waves, Target];

export default function About() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  return (
    <>
      <PageHero eyebrow={tx("Our story")} title={<>{tx("A team with")}<br /><span>{tx("good current.")}</span></>} description={tx("Different lanes. Shared purpose. Get to know the people and values behind KIVU AQUASTORM.")} />
      <section className="story-section section-wrap">
        <div className="story-image-wrap"><Photo id="photo-1519315901367-f34ff9154487" alt="Pool lane stretching into clear blue water" width={1000} /><span className="image-stamp">{tx("ONE TEAM")}<br />{tx("ONE CURRENT")}</span></div>
        <div className="story-copy"><span className="eyebrow">{tx("Where it begins")}</span><h2 className="display-title">{tx("A little about")}<br />{tx("our big energy.")}</h2><p>{tx(aboutContent.story)}</p><p>{tx("We believe great swimming starts with feeling welcome. From first sessions to race day, we make space for effort, encouragement, and the joy of getting better together.")}</p><Button to="/join" variant="text">{tx("Come swim with us")}</Button></div>
      </section>
      <section className="mission-section">
        <div className="section-wrap mission-inner"><span className="eyebrow">{tx("Our mission")}</span><span className="mission-quote">“</span><p>{tx(aboutContent.mission)}</p><span className="mission-line" /></div>
      </section>
      <section className="values-section section-wrap">
        <SectionHeading eyebrow={tx("What keeps us moving")} title={tx("The current we share")} description={tx("A team is defined by how we show up—for the work, for ourselves, and for each other.")} />
        <div className="values-grid">{aboutContent.values.map((value, i) => { const Icon = valueIcons[i]; return <article className="value-card" key={value.number}><span className="value-number">{value.number}</span><span className="value-icon"><Icon size={22} /></span><h3>{tx(value.title)}</h3><p>{tx(value.text)}</p></article>; })}</div>
      </section>
      <section className="coaches-section">
        <div className="section-wrap">
          <div className="section-topline"><SectionHeading eyebrow={tx("In your corner")} title={tx("Meet the coaches")} description={tx("The people who help every swimmer find their next step.")} /><Link className="text-link" to="/contact">{tx("Ask us a question")} <ArrowUpRight size={17} /></Link></div>
          <div className="coach-grid">{aboutContent.coaches.map((coach, index) => <article className="coach-card" key={`${coach.name}-${index}`}><Photo id={coach.image} alt="" width={700} /><div><span className="eyebrow">{coach.role}</span><h3>{coach.name}</h3></div></article>)}</div>
        </div>
      </section>
    </>
  );
}
