import { ArrowUpRight, CalendarDays, MapPin, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { upcomingEvents, pastResults, records } from "../data/events.js";

export default function Events() {
  return (
    <>
      <PageHero eyebrow="Events & results" title={<>Show up.<br /><span>Make waves.</span></>} description="From team days to race day, every event is a chance to learn and cheer each other on." />
      <section className="events-section section-wrap">
        <SectionHeading eyebrow="Mark your calendar" title="Coming up" description="Event dates and venues will be confirmed by the team." />
        <div className="upcoming-grid">{upcomingEvents.map((event, index) => <article className="upcoming-card" key={`${event.name}-${index}`}><div className="upcoming-card-top"><span className="event-type">{event.type}</span><CalendarDays size={20} /></div><h3>{event.name}</h3><div className="event-meta"><span><CalendarDays size={15} />{event.date}</span><span><MapPin size={15} />{event.venue}</span></div><Link to="/contact" className="text-link">Ask about this event <ArrowUpRight size={16} /></Link></article>)}</div>
      </section>
      <section className="results-section"><div className="section-wrap results-inner"><div><span className="eyebrow">Every effort counts</span><h2 className="display-title">Past results</h2><p>We celebrate progress, participation, and verified results.</p></div><div className="results-list">{pastResults.map((result, index) => <article className="result-row" key={`${result.event}-${index}`}><span className="result-icon"><Trophy size={18} /></span><div><h3>{result.event}</h3><p>{result.date}</p></div><strong>{result.detail}</strong></article>)}</div></div></section>
      <section className="records-section section-wrap"><div className="section-topline"><SectionHeading eyebrow="The record board" title="Team records" description="Records are shown here once results are confirmed." /></div><div className="records-table-wrap"><table className="records-table"><thead><tr><th scope="col">Event</th><th scope="col">Swimmer</th><th scope="col">Time</th><th scope="col">Age group</th></tr></thead><tbody>{records.map((record, index) => <tr key={`${record.event}-${index}`}><td>{record.event}</td><td>{record.holder}</td><td className="record-time">{record.time}</td><td>{record.group}</td></tr>)}</tbody></table></div></section>
    </>
  );
}
