export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
}

export const projects: Project[] = [
  {
    id: "corporate-gala-2024",
    title: "TechCorp Annual Gala",
    category: "Corporate",
    description:
      "A 500-guest corporate gala featuring architectural lighting, multi-zone sound design, and a live LED wall synchronized to the performance.",
    tech: ["Pioneer CDJ-3000", "Allen & Heath dLive", "GrandMA3 Lighting", "Resolume Arena"],
    image: "/images/projects/corporate-gala.jpg",
    link: "/portfolio/techcorp-gala",
  },
  {
    id: "sunset-wedding",
    title: "Mehta-Smith Wedding",
    category: "Wedding",
    description:
      "Beachfront wedding reception with cinematic soundscapes, ambient garden lighting, and seamless ceremony-to-reception transitions.",
    tech: ["QSC K12.2", "Chauvet DJ SlimPAR", "Denon DJ SC6000", "MDMX Fog Machine"],
    image: "/images/projects/sunset-wedding.jpg",
    link: "/portfolio/mehta-wedding",
  },
  {
    id: "neon-birthday",
    title: "Arjun's 30th Bash",
    category: "Birthday",
    description:
      "Club-style birthday with intelligent moving heads, fog atmos-effects, and a curated playlist blending house, bollywood, and retro.",
    tech: ["JBL VTX A12", "ADJ Mega Go Par", "Pioneer DJM-A9", "Antari HZ-350"],
    image: "/images/projects/neon-birthday.jpg",
    link: "/portfolio/arjun-birthday",
  },
  {
    id: "fashion-showcase",
    title: "Lakmé Fashion Collab",
    category: "Fashion",
    description:
      "Runway show with precision-timed audio cues, dynamic RGB lighting zones, and backstage comms for a major brand launch.",
    tech: ["L-Acoustics A10", "Martin MAC Aura", "Sennheiser EW-DX", "Timecode Sync"],
    image: "/images/projects/fashion-showcase.jpg",
    link: "/portfolio/lakme-fashion",
  },
  {
    id: "new-year-countdown",
    title: "NYC Countdown 2025",
    category: "Festival",
    description:
      "New Year's Eve production with synchronized countdown visuals, confetti blast timing, and a 4-hour non-stop DJ set across two stages.",
    tech: [" Funktion-One V14", "Claypaky Sharpy Plus", "Pioneer CDJ-RED", "Ableton Live"],
    image: "/images/projects/nye-countdown.jpg",
    link: "/portfolio/nyc-countdown",
  },
  {
    id: "intimate-dinner",
    title: "Rooftop Private Dinner",
    category: "Intimate",
    description:
      "An exclusive 20-guest dinner with ambient jazz, subtle uplighting, and a hidden sound system for an immersive yet unobtrusive atmosphere.",
    tech: ["Sonos Architectural", "Ketra Lighting", "Roon Core", "Rode Wireless GO"],
    image: "/images/projects/rooftop-dinner.jpg",
    link: "/portfolio/rooftop-dinner",
  },
];
