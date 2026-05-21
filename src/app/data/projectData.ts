export interface ProjectInfo {
  title: string;
  category: string;
  year: string;
  duration: string;
  heroImage: string;
  description: string;
  roles: string;
  narrativeBlocks: string[];
  stills: string[];
  nextProject: string;
  prevProject: string;
}

export const projectData: Record<string, ProjectInfo> = {
  "neon-nights": {
    title: "Neon Nights",
    category: "Music Video",
    year: "2025",
    duration: "3:45",
    heroImage:
      "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "An electrifying journey through the underground music scene. Rather than a typical promotional video, this serves as an experimental diary of youth discovering their identity amidst chaos.",
    roles: "DOP — COLORIST",
    narrativeBlocks: [
      "We set out to shoot purely on volatile stocks, letting the chemicals dictate the ultimate emotional resonance.",
      "The light bleeds weren't mistakes; they were the story writing itself into the celluloid.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1719734622048-dc5a15197437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMG11c2ljJTIwZmVzdGl2YWwlMjBjcm93ZHxlbnwxfHx8fDE3NzYxODY2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1695221605217-171ebd060159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdyYWZmaXRpJTIwc3RyZWV0JTIwYXJ0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    ],
    nextProject: "analog-dreams",
    prevProject: "cinema-verite",
  },
  "analog-dreams": {
    title: "Analog Dreams",
    category: "Short Film",
    year: "2024",
    duration: "12:30",
    heroImage:
      "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "A nostalgic exploration of memory and time, shot entirely on 16mm film. Celebrating the imperfect beauty of analog photography and the tactile process of documenting life.",
    roles: "DIRECTOR — WRITER",
    narrativeBlocks: [
      "In a world accelerating into perfect digital replication, we stopped to touch the grain.",
      "Memory isn't a 4K render. It is hazy, miscolored, and beautiful. That's what we aimed to film.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1719691427878-a57884633f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770344238300-1929f7895369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwc2thdGVib2FyZCUyMGN1bHR1cmV8ZW58MXx8fHwxNzc2MTg2NjgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    ],
    nextProject: "underground",
    prevProject: "neon-nights",
  },
  underground: {
    title: "Underground",
    category: "Documentary",
    year: "2024",
    duration: "45:00",
    heroImage:
      "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "An intimate diary chronicling the DIY art scene in forgotten venues across the Midwest. Raw, unfiltered, and unapologetically grounded in reality.",
    roles: "EDITOR — PRODUCER",
    narrativeBlocks: [
      "We didn't set up lighting. We shot with what the basements offered us.",
      "Editing was less about pacing and more about capturing the erratic heartbeat of the performances.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1719734622048-dc5a15197437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMG11c2ljJTIwZmVzdGl2YWwlMjBjcm93ZHxlbnwxfHx8fDE3NzYxODY2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1695221605217-171ebd060159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdyYWZmaXRpJTIwc3RyZWV0JTIwYXJ0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    ],
    nextProject: "cinema-verite",
    prevProject: "analog-dreams",
  },
  "cinema-verite": {
    title: "Cinema Verite",
    category: "Commercial",
    year: "2025",
    duration: "2:00",
    heroImage:
      "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Bringing authentic documentary sensibilities into a commercial structure. An exercise in blurring the boundaries between selling a product and telling the truth.",
    roles: "DOP — EDITOR",
    narrativeBlocks: [
      "Even in an advertisement, there is a core human element that refuses to be completely fabricated.",
      "We sought to frame imperfections as the highest form of appeal.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1719691427878-a57884633f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    ],
    nextProject: "neon-nights",
    prevProject: "underground",
  },
};
