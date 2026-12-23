import { useState } from "react";
import { Clock3, MapPin, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { squads, trainingSessions } from "../data/training.js";

export default function Training() {
  const [selectedSquad, setSelectedSquad] = useState("All squads");
  const sessions = selectedSquad === "All squads" ? trainingSessions : trainingSessions.filter((session) => session.squad === selectedSquad);

  return (
    <>
      <PageHero eyebrow="Training" title={<>Build your rhythm.<br /><span>Find your pace.</span></>} description="A supportive place to work on skills, confidence, and the next goal—one session at a time." />
      <section className="training-section section-wrap">
        <div className="training-top"><div><span className="eyebrow">On the weekly rhythm</span><h2 className="display-title">Pool time, together.</h2><p>Session details are placeholders until confirmed by the team.</p></div><label className="squad-select">Show squad<select value={selectedSquad} onChange={(event) => setSelectedSquad(event.target.value)}><option>All squads</option>{squads.map((squad) => <option key={squad}>{squad}</option>)}</select></label></div>
        <div className="schedule-table-wrap"><table className="schedule-table"><thead><tr><th scope="col">Day</th><th scope="col">Squad</th><th scope="col">Session</th><th scope="col">Location</th><th scope="col">Level</th></tr></thead><tbody>{sessions.map((session, index) => <tr key={`${session.day}-${session.squad}`}><td className="schedule-day">{session.day}</td><td><span className="squad-tag">{session.squad}</span></td><td><span className="session-time"><Clock3 size={15} />{session.time}</span></td><td><span className="session-location"><MapPin size={15} />{session.location}</span></td><td>{session.level}</td></tr>)}</tbody></table></div>
        <div className="schedule-mobile">{sessions.map((session) => <article className="session-card" key={`${session.day}-${session.squad}`}><div className="session-card-heading"><strong>{session.day}</strong><span className="squad-tag">{session.squad}</span></div><p><Clock3 size={15} />{session.time}</p><p><MapPin size={15} />{session.location}</p><span className="session-level"><Waves size={15} />{session.level}</span></article>)}</div>
        <div className="training-note"><Waves size={20} /><p><strong>Not sure where to start?</strong> We’ll help find the right squad for your experience and goals.</p><Link to="/join">Talk to the team <span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}
