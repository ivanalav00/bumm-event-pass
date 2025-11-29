export interface EventItem {
  id: number;
  title: string;
  category: "music" | "sports" | "conference" | "festival" | "theatre";
  date: string;
  location: string;
  description: string;
  image: string;
  price: number;
}

const events: EventItem[] = [
  {
    id: 1,
    title: "Midnight Electric Concert",
    category: "music",
    date: "2025-02-20",
    location: "New York City, USA",
    description: "A high-energy electronic music show featuring top DJs.",
    image: "/images/events/electro.jpg",
    price: 45,
  },
  {
    id: 2,
    title: "Tech Future Expo 2025",
    category: "conference",
    date: "2025-12-01",
    location: "San Francisco, USA",
    description:
      "A gathering of innovators discussing AI, robotics, and software breakthroughs.",
    image: "/images/events/tech.jpg",
    price: 120,
  },
  {
    id: 3,
    title: "National Basketball Finals",
    category: "sports",
    date: "2025-04-02",
    location: "Chicago, USA",
    description: "The championship matchup between the top two basketball teams.",
    image: "/images/events/basketball.jpg",
    price: 80,
  },
  {
    id: 4,
    title: "Summer Music Festival",
    category: "festival",
    date: "2025-06-14",
    location: "Barcelona, Spain",
    description: "A weekend festival featuring live bands, DJs, and local art.",
    image: "/images/events/festival.jpg",
    price: 95,
  },
  {
    id: 5,
    title: "Modern Theatre Showcase",
    category: "theatre",
    date: "2025-05-18",
    location: "London, UK",
    description:
      "A contemporary theatre performance blending drama and digital visuals.",
    image: "/images/events/theatre.jpg",
    price: 60,
  },
  {
    id: 6,
    title: "International Coding Summit",
    category: "conference",
    date: "2025-09-22",
    location: "Berlin, Germany",
    description:
      "Developers from around the world meet to explore modern frameworks and tools.",
    image: "/images/events/coding.jpg",
    price: 150,
  },
];

export default events;
