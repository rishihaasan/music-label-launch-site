const commonsRedirect = (fileName: string) =>
  `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(fileName)}`;

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Tours", href: "/tours" },
  { label: "Merch", href: "/merch" },
  { label: "Releases", href: "/releases" },
];

export const tickerItems = [
  "Romantic tour capsule now live",
  "Midnight Reverie visual out now",
  "Tokyo late show added",
  "Private vinyl signing announced",
  "Members-only afterparty list open",
  "New campaign film premiering this week",
];

export const heroGallery = [
  {
    imageSrc: commonsRedirect("Female vocalist waving (Unsplash).jpg"),
    imageAlt: "Female vocalist performing on a dim stage with one arm raised.",
  },
  {
    imageSrc: commonsRedirect("Kneeling singer (Unsplash).jpg"),
    imageAlt: "Male singer kneeling while performing into a microphone.",
  },
  {
    notes: ["World Tour Visuals", "After-Hours Sessions", "Collector Merch Drop"],
  },
];

export const labelStats = [
  { value: "28M", label: "Streams This Quarter" },
  { value: "14", label: "Global Events" },
  { value: "06", label: "Editorial Covers" },
];

export const latestRelease = {
  artist: "Sol Luna",
  title: "Midnight Reverie",
  badge: "Album Of The Moment",
  accent: "#C7A76A",
  imageSrc: commonsRedirect("Performing into a mic (Unsplash).jpg"),
  imageAlt: "Black and white image of a singer performing into a microphone.",
  description:
    "A velvet-toned release campaign built around live instrumentation, moody club textures, and a silhouette-led visual identity that feels made for midnight.",
  tags: ["Alt-Pop", "Soul", "Live Strings"],
  tracklist: ["No Signal", "Velvet Air", "After The Flash", "Streetlight Halo"],
  meta: "12-track album • Dolby Atmos • Deluxe vinyl pre-order",
  youtubeUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
};

export const featuredVideos = [
  {
    title: "Streetlight Halo",
    subtitle: "Official Video",
    imageSrc: commonsRedirect("Female vocalist waving (Unsplash).jpg"),
    imageAlt: "Female vocalist waving while performing on stage.",
    accent: "#A76FD5",
    badge: "Premiere",
    youtubeUrl: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
  },
  {
    title: "No Signal",
    subtitle: "Live Session",
    imageSrc: commonsRedirect("Kneeling singer (Unsplash).jpg"),
    imageAlt: "Singer kneeling while performing live.",
    accent: "#E87A62",
    badge: "Live",
    youtubeUrl: "https://www.youtube.com/watch?v=fLexgOxsZu0",
  },
  {
    title: "After The Flash",
    subtitle: "Performance Film",
    imageSrc: commonsRedirect("Guitarist on stage with blue and red lights (Unsplash).jpg"),
    imageAlt: "Guitarist on stage with blue and red lights behind him.",
    accent: "#4FB6A8",
    badge: "Visualizer",
    youtubeUrl: "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
  },
];

export const tourDates = [
  {
    date: "May 16",
    city: "Los Angeles",
    venue: "Sunset Soundstage",
    note: "Album launch performance",
    status: "Just Announced",
    youtubeUrl: "https://www.youtube.com/watch?v=PMivT7MJ41M",
  },
  {
    date: "May 28",
    city: "New York",
    venue: "Velour Room",
    note: "Members-only late show",
    status: "RSVP Open",
    youtubeUrl: "https://www.youtube.com/watch?v=09R8_2nJtjg",
  },
  {
    date: "Jun 07",
    city: "London",
    venue: "The Meridian Hall",
    note: "Headline showcase",
    status: "Limited Seats",
    youtubeUrl: "https://www.youtube.com/watch?v=CevxZvSJLk8",
  },
  {
    date: "Jun 19",
    city: "Tokyo",
    venue: "Neon District Club",
    note: "Release week club set",
    status: "On Sale",
    youtubeUrl: "https://www.youtube.com/watch?v=450p7goxZqg",
  },
];

export const merchItems = [
  {
    title: "Studio Jacket",
    subtitle: "Capsule 01",
    imageSrc: commonsRedirect("Guitarist on stage with blue and red lights (Unsplash).jpg"),
    imageAlt: "Guitarist performing under colored lights.",
    accent: "#D1824A",
    badge: "Limited",
    category: "Outerwear",
    price: "$220",
    description:
      "Satin-lined bomber with tonal embroidery and heavyweight trim inspired by backstage tailoring.",
    youtubeUrl: "https://www.youtube.com/watch?v=RgKAFK5djSk",
  },
  {
    title: "Deluxe Vinyl Box",
    subtitle: "Collectors Edition",
    imageSrc: commonsRedirect("Microphone (Unsplash).jpg"),
    imageAlt: "Close-up of a microphone against a dark background.",
    accent: "#C7A76A",
    badge: "Pre-Order",
    category: "Physical",
    price: "$88",
    description:
      "Transparent smoke pressing, lyric booklet, photo prints, and numbered foil-stamped slipcase.",
    youtubeUrl: "https://www.youtube.com/watch?v=lp-EO5I60KA",
  },
  {
    title: "After-Hours Tee",
    subtitle: "Tour Capsule",
    imageSrc: commonsRedirect("Female vocalist waving (Unsplash).jpg"),
    imageAlt: "Singer on stage with dramatic lighting.",
    accent: "#6A91D8",
    badge: "Drop 02",
    category: "Apparel",
    price: "$54",
    description:
      "Soft washed cotton, oversize fit, and custom screen art developed alongside the live visuals.",
    youtubeUrl: "https://www.youtube.com/watch?v=3JWTaaS7LdU",
  },
];

export const releaseLibrary = [
  {
    title: "Midnight Reverie",
    era: "2026 Album Era",
    imageSrc: commonsRedirect("Performing into a mic (Unsplash).jpg"),
    imageAlt: "Singer performing into a microphone in black and white.",
    youtubeUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
  },
  {
    title: "Velvet Air Live",
    era: "2025 Live Sessions",
    imageSrc: commonsRedirect("Kneeling singer (Unsplash).jpg"),
    imageAlt: "Singer kneeling on stage while performing.",
    youtubeUrl: "https://www.youtube.com/watch?v=fRh_vgS2dFE",
  },
  {
    title: "Streetlight Halo",
    era: "2024 Deluxe Cut",
    imageSrc: commonsRedirect("Female vocalist waving (Unsplash).jpg"),
    imageAlt: "Female vocalist waving on stage.",
    youtubeUrl: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
  },
  {
    title: "After The Flash",
    era: "Performance Film",
    imageSrc: commonsRedirect("Guitarist on stage with blue and red lights (Unsplash).jpg"),
    imageAlt: "Guitarist under red and blue stage lights.",
    youtubeUrl: "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
  },
];

export const aboutPillars = [
  {
    kicker: "Creative Direction",
    title: "Release worlds with a distinct visual thesis.",
    description:
      "From identity systems to shot lists, we make every era instantly legible and emotionally rich.",
  },
  {
    kicker: "Artist Development",
    title: "Long-term growth over disposable moments.",
    description:
      "We shape catalog, live presence, and storytelling with the patience needed to build icons.",
  },
  {
    kicker: "Experience Design",
    title: "IRL events that feel cinematic and personal.",
    description:
      "Pop-ups, showcases, and listening rooms are treated like full-sensory extensions of the music.",
  },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Tours", href: "/tours" },
  { label: "Merch", href: "/merch" },
  { label: "Releases", href: "/releases" },
];

export const photoCredits = [
  {
    label: "Female vocalist waving / Wikimedia Commons CC0",
    href: "https://commons.wikimedia.org/wiki/File:Female_vocalist_waving_(Unsplash).jpg",
  },
  {
    label: "Kneeling singer / Wikimedia Commons CC0",
    href: "https://commons.wikimedia.org/wiki/File:Kneeling_singer_(Unsplash).jpg",
  },
  {
    label: "Performing into a mic / Wikimedia Commons CC0",
    href: "https://commons.wikimedia.org/wiki/File:Performing_into_a_mic_(Unsplash).jpg",
  },
  {
    label: "Guitarist under stage lights / Wikimedia Commons CC0",
    href: "https://commons.wikimedia.org/wiki/File:Guitarist_on_stage_with_blue_and_red_lights_(Unsplash).jpg",
  },
  {
    label: "Microphone / Wikimedia Commons CC0",
    href: "https://commons.wikimedia.org/wiki/File:Microphone_(Unsplash).jpg",
  },
];
