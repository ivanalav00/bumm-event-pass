import BannerSection from "../components/BannerSection";
import events from "../data/events";
import EventCard from "../components/EventCard";
import "../styles/events.css";

export default function LandingPage() {
  return (
    <div>
      <BannerSection />
      <section className="events-section">
        <h2>Upcoming Events</h2>
        <div className="events-grid">
          {events.slice(0, 6).map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
