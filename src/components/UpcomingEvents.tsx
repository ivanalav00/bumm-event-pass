import events from "../data/events";
import EventCard from "../components/EventCard";
import "../styles/events.css";

export default function UpcomingEventsPage() {
  // Get today's date
  const today = new Date();

  // Get the date 7 days from now
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);

  // Filter events happening in the next 7 days
  const upcomingEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate >= today && eventDate <= nextWeek;
  });

  return (
    <section className="events-page">
      <h1>Upcoming Events This Week</h1>
      <br/>
      <div className="events-grid">
        {upcomingEvents.length > 0 ? (
          upcomingEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p>No events scheduled for the upcoming week.</p>
        )}
      </div>
    </section>
  );
}
