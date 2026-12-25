import { ArrowUpRight, CalendarDays, MapPin, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { upcomingEvents, pastResults, records } from "../data/events.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Events() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  return (
    <>
      <PageHero eyebrow={tx("Events & results")} title={<>{tx("Show up.")}<br /><span>{tx("Make waves.")}</span></>} description={tx("From team days to race day, every event is a chance to learn and cheer each other on.")} />
      <section className="events-section section-wrap">
        <SectionHeading eyebrow={tx("Mark your calendar")} title={tx("Coming up")} description={tx("Event dates and venues will be confirmed by the team.")} />
        <div className="upcoming-grid">{upcomingEvents.map((event, index) => <article className="upcoming-card" key={`${event.name}-${index}`}><div className="upcoming-card-top"><span className="event-type">{tx(event.type)}</span><CalendarDays size={20} /></div><h3>{tx(event.name)}</h3><div className="event-meta"><span><CalendarDays size={15} />{tx(event.date)}</span><span><MapPin size={15} />{tx(event.venue)}</span></div><Link to="/contact" className="text-link">{tx("Ask about this event")} <ArrowUpRight size={16} /></Link></article>)}</div>
      </section>
      <section className="results-section"><div className="section-wrap results-inner"><div><span className="eyebrow">{tx("Every effort counts")}</span><h2 className="display-title">{tx("Past results")}</h2><p>{tx("We celebrate progress, participation, and verified results.")}</p></div><div className="results-list">{pastResults.map((result, index) => <article className="result-row" key={`${result.event}-${index}`}><span className="result-icon"><Trophy size={18} /></span><div><h3>{tx(result.event)}</h3><p>{tx(result.date)}</p></div><strong>{tx(result.detail)}</strong></article>)}</div></div></section>
      <section className="records-section section-wrap"><div className="section-topline"><SectionHeading eyebrow={tx("The record board")} title={tx("Team records")} description={tx("Records are shown here once results are confirmed.")} /></div><div className="records-table-wrap"><table className="records-table"><thead><tr><th scope="col">{tx("Event")}</th><th scope="col">{tx("Swimmer")}</th><th scope="col">{tx("Time")}</th><th scope="col">{tx("Age group")}</th></tr></thead><tbody>{records.map((record, index) => <tr key={`${record.event}-${index}`}><td>{tx(record.event)}</td><td>{tx(record.holder)}</td><td className="record-time">{tx(record.time)}</td><td>{tx(record.group)}</td></tr>)}</tbody></table></div></section>
    </>
  );
}
