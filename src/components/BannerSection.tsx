import "../styles/banner.css";

export default function BannerSection() {
  return (
    <>
      <section className="banner">
        <div className="banner-content">
          <span className="tag">⚡ Discover Nomad Congres</span>

          <h1 className="title">
            Unforgettable <br />
            <span className="gradient">experiences</span> await
          </h1>

          <p className="subtitle">
            Workshops, talks and networking for photographers & videographers — from students to pros
          </p>

          <div className="buttons">
            <button className="btn primary">Get your ticket now</button>
          </div>
        </div>
      </section>
      <section className="why-attend">
        <div className="why-attend-content">
          <h2 className="section-title">Why You Can’t Miss Nomad Congres</h2>
          <p className="section-subtitle">
            Connect, learn, and grow with the best in the photography & videography world.
          </p>

          <div className="benefits-grid">
            <div className="benefit">
              <h3>📸 Hands-On Workshops</h3>
              <p>Learn practical skills directly from industry professionals.</p>
            </div>
            <div className="benefit">
              <h3>🤝 Networking Opportunities</h3>
              <p>Meet like-minded creators, collaborators, and mentors.</p>
            </div>
            <div className="benefit">
              <h3>🎤 Expert Talks</h3>
              <p>Gain insider knowledge on the latest trends, tools, and techniques.</p>
            </div>
            <div className="benefit">
              <h3>🌍 Global Community</h3>
              <p>Be part of a creative community that spans countries and disciplines.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
