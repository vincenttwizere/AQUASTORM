import { useMemo, useState } from "react";
import { ArrowUpRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import { ageGroups, strokes, swimmers } from "../data/team.js";

export default function Team() {
  const [age, setAge] = useState(ageGroups[0]);
  const [stroke, setStroke] = useState(strokes[0]);
  const filteredSwimmers = useMemo(() => swimmers.filter((swimmer) => (
    (age === ageGroups[0] || swimmer.squad === age)
    && (stroke === strokes[0] || swimmer.strokes.includes(stroke))
  )), [age, stroke]);

  return (
    <>
      <PageHero eyebrow="Meet the team" title={<>Many lanes.<br /><span>One current.</span></>} description="Every swimmer brings their own spark. Together, we make the team." />
      <section className="team-section section-wrap">
        <div className="team-intro"><div><span className="eyebrow">Our swimmers</span><h2 className="display-title">Find your people.</h2></div><p>From first strokes to race-day focus, there’s room to grow at every stage. Explore squads and see what we’re all about.</p></div>
        <div className="filter-bar" aria-label="Filter swimmers">
          <label>Age group<select value={age} onChange={(event) => setAge(event.target.value)}>{ageGroups.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label>Stroke<select value={stroke} onChange={(event) => setStroke(event.target.value)}>{strokes.map((option) => <option key={option}>{option}</option>)}</select></label>
          <span className="filter-count" aria-live="polite">{filteredSwimmers.length} swimmers</span>
        </div>
        {filteredSwimmers.length > 0 ? <div className="swimmer-grid">{filteredSwimmers.map((swimmer, index) => <article className="swimmer-card" key={`${swimmer.squad}-${index}`}><div className="swimmer-photo"><Photo id={swimmer.image} alt="" width={700} /><span className="swimmer-squad">{swimmer.squad}</span></div><div className="swimmer-details"><h3>{swimmer.name}</h3><span>{swimmer.strokes.join(" · ")}</span></div></article>)}</div> : <div className="empty-state"><Users size={30} /><h3>No swimmers in this combination yet</h3><p>Try a different age group or stroke filter.</p></div>}
        <div className="team-join-card"><div><span className="eyebrow">Make this your team</span><h2 className="display-title">Your lane is waiting.</h2></div><Link className="button button-primary" to="/join">Explore joining <ArrowUpRight size={17} /></Link></div>
      </section>
    </>
  );
}
