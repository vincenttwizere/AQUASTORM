import { useState } from "react";
import { Clock3, MapPin, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { squads, trainingSessions } from "../data/training.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Training() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  const [selectedSquad, setSelectedSquad] = useState("All squads");
  const sessions = selectedSquad === "All squads" ? trainingSessions : trainingSessions.filter((session) => session.squad === selectedSquad);

  return (
    <>
      <PageHero eyebrow={tx("Training")} title={<>{tx("Build your rhythm.")}<br /><span>{tx("Find your pace.")}</span></>} description={tx("A supportive place to work on skills, confidence, and the next goal—one session at a time.")} />
      <section className="training-section section-wrap">
        <div className="training-top"><div><span className="eyebrow">{tx("On the weekly rhythm")}</span><h2 className="display-title">{tx("Pool time, together.")}</h2><p>{tx("Session details are placeholders until confirmed by the team.")}</p></div><label className="squad-select">{tx("Show squad")}<select value={selectedSquad} onChange={(event) => setSelectedSquad(event.target.value)}><option value="All squads">{tx("All squads")}</option>{squads.map((squad) => <option key={squad} value={squad}>{tx(squad)}</option>)}</select></label></div>
        <div className="schedule-table-wrap"><table className="schedule-table"><thead><tr><th scope="col">{tx("Day")}</th><th scope="col">{tx("Squad")}</th><th scope="col">{tx("Session")}</th><th scope="col">{tx("Location")}</th><th scope="col">{tx("Level")}</th></tr></thead><tbody>{sessions.map((session, index) => <tr key={`${session.day}-${session.squad}`}><td className="schedule-day">{tx(session.day)}</td><td><span className="squad-tag">{tx(session.squad)}</span></td><td><span className="session-time"><Clock3 size={15} />{tx(session.time)}</span></td><td><span className="session-location"><MapPin size={15} />{tx(session.location)}</span></td><td>{tx(session.level)}</td></tr>)}</tbody></table></div>
        <div className="schedule-mobile">{sessions.map((session) => <article className="session-card" key={`${session.day}-${session.squad}`}><div className="session-card-heading"><strong>{tx(session.day)}</strong><span className="squad-tag">{tx(session.squad)}</span></div><p><Clock3 size={15} />{tx(session.time)}</p><p><MapPin size={15} />{tx(session.location)}</p><span className="session-level"><Waves size={15} />{tx(session.level)}</span></article>)}</div>
        <div className="training-note"><Waves size={20} /><p><strong>{tx("Not sure where to start?")}</strong> {tx("We’ll help find the right squad for your experience and goals.")}</p><Link to="/join">{tx("Talk to the team")} <span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}
