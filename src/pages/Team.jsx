import { useMemo, useState } from "react";
import { ArrowUpRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import { ageGroups, strokes, swimmers } from "../data/team.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Team() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  const [age, setAge] = useState(ageGroups[0]);
  const [stroke, setStroke] = useState(strokes[0]);
  const filteredSwimmers = useMemo(() => swimmers.filter((swimmer) => (
    (age === ageGroups[0] || swimmer.squad === age)
    && (stroke === strokes[0] || swimmer.strokes.includes(stroke))
  )), [age, stroke]);

  return (
    <>
      <PageHero eyebrow={tx("Meet the team")} title={<>{tx("Many lanes.")}<br /><span>{tx("One current.")}</span></>} description={tx("Every swimmer brings their own spark. Together, we make the team.")} />
      <section className="team-section section-wrap">
        <div className="team-intro"><div><span className="eyebrow">{tx("Our swimmers")}</span><h2 className="display-title">{tx("Find your people.")}</h2></div><p>{tx("From first strokes to race-day focus, there’s room to grow at every stage. Explore squads and see what we’re all about.")}</p></div>
        <div className="filter-bar" aria-label="Filter swimmers">
          <label>{tx("Age group")}<select value={age} onChange={(event) => setAge(event.target.value)}>{ageGroups.map((option) => <option key={option}>{tx(option)}</option>)}</select></label>
          <label>{tx("Stroke")}<select value={stroke} onChange={(event) => setStroke(event.target.value)}>{strokes.map((option) => <option key={option}>{tx(option)}</option>)}</select></label>
          <span className="filter-count" aria-live="polite">{filteredSwimmers.length} {tx("swimmers")}</span>
        </div>
        {filteredSwimmers.length > 0 ? <div className="swimmer-grid">{filteredSwimmers.map((swimmer, index) => <article className="swimmer-card" key={`${swimmer.squad}-${index}`}><div className="swimmer-photo"><Photo id={swimmer.image} alt="" width={700} /><span className="swimmer-squad">{tx(swimmer.squad)}</span></div><div className="swimmer-details"><h3>{swimmer.name}</h3><span>{swimmer.strokes.map(tx).join(" · ")}</span></div></article>)}</div> : <div className="empty-state"><Users size={30} /><h3>{tx("No swimmers in this combination yet")}</h3><p>{tx("Try a different age group or stroke filter.")}</p></div>}
        <div className="team-join-card"><div><span className="eyebrow">{tx("Make this your team")}</span><h2 className="display-title">{tx("Your lane is waiting.")}</h2></div><Link className="button button-primary" to="/join">{tx("Explore joining")} <ArrowUpRight size={17} /></Link></div>
      </section>
    </>
  );
}
