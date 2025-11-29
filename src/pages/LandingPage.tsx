import BannerSection from "../components/BannerSection";
import events from "../data/events";
import EventCard from "../components/EventCard";
import UpcomingEvents from "../components/UpcomingEvents";
import "../styles/events.css";

export default function LandingPage() {
  return (
    <div>
      <BannerSection />
      <UpcomingEvents/>
      
    </div>
  );
}
