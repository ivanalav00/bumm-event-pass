import "../styles/banner.css";

export default function BannerSection() {
  return (
    <section className="banner">
      <div className="banner-content">
        <span className="tag">⚡ Discover amazing events</span>

        <h1 className="title">
          Unforgettable <br />
          <span className="gradient">experiences</span> await
        </h1>

        <p className="subtitle">
          Browse and book tickets to concerts, sports events, conferences, and more.
          Secure checkout with instant digital tickets.
        </p>

        <div className="buttons">
          <button className="btn primary">My Dashboard</button>
          <button className="btn secondary">My Tickets</button>
        </div>
      </div>
    </section>
  );
}
