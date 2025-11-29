import { useState } from "react";
import events from "../data/events";
import EventCard from "../components/EventCard";
import "../styles/events.css";

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const filteredEvents = events.filter(event => {
    return (
      (search === "" || event.title.toLowerCase().includes(search.toLowerCase())) &&
      (category === "" || event.category === category) &&
      (date === "" || event.date === date)
    );
  });

  return (
    <section className="events-page">
      <h1>Find Events</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="music">Music</option>
          <option value="sports">Sports</option>
          <option value="conference">Conference</option>
        </select>

        <input type="date" onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="events-grid">
        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
