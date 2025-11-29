import "../styles/cards.css";

export default function EventCard({ event }: any) {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} />
      <h3>{event.title}</h3>
      <p>{event.date}</p>
      <span className="tag">{event.category}</span>
    </div>
  );
}
