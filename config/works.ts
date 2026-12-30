import type { WorksItem } from "@/components/works/works-grid";

// =============================================================================
// TYPE DEFINITIONS
// =============================================================================

export interface FilmmakingProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  year: string;
  role: string;
  client?: string;
  director?: string;
  description: string;
  thumbnail: string;
  /** Add your compressed MP4 file in /public/videos/ and specify the path here (e.g., "/videos/open-country.mp4") */
  videoSrc?: string;
  /** Or paste a Vimeo / YouTube link here */
  videoUrl?: string;
  href: string;
}

export interface MarketingProject {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  deliverables: string[];
  metrics?: string;
  description: string;
  thumbnail: string;
  videoUrl?: string;
  href: string;
}

export interface MarketingSubSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  logo?: string;
  stackedTitle?: [string, string];
  wordmark?: string;
  wordmarkSize?: "wide" | "compact";
  projects: MarketingProject[];
}

export interface ProjectDetails {
  id: string;
  title: string;
  subtitle: string;
  client?: string;
  year?: string;
  timeline?: string;
  description: string;
  fullDescription?: string;
  role?: string;
  results?: string;
  tools?: string[];
  thumbnail?: string;
  heroImage?: string;
  videoUrl?: string;
  images?: string[];
  links?: Array<{
    label: string;
    href: string;
    target?: "_blank" | "_self";
  }>;
}

// =============================================================================
// 🎬 FILMMAKING PROJECTS (VIDEOS)
// Edit or upload your video items here
// =============================================================================

export const filmmakingProjects: FilmmakingProject[] = [
  {
  id: "open-country",
  title: "The Muse",
  subtitle: "Short Film — Directed by Samuel Walker",
  category: "Short Film",
  duration: "18:01",
  year: "2026",
  role: "Cinematographer",
  director: "Samuel Walker",
  description:
    "A visual narrative exploring the story of two lost siblings. Separated by chance, reunited by a divine guidance. The film follows a woman and a priest, who reuinte after the passing of their mother. The woman seeks answers from the priest, but the priest has very little answers to give.",
  thumbnail: "/images/works-open-country.png",
  videoSrc: "",
  videoUrl: "https://youtu.be/g7RqR60Sirk",
  href: "/works/open-country",
},
  {
    id: "low-tide",
    title: "Your Only Chance",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    category: "Short Film",
    duration: "03:45",
    year: "2025",
    role: "Director, Editor & Writer",
    director: "Gonzalo Arzamendia",
    client: "Independent Artist",
    description:
      "A moody, contemplative piece set inside the protagonist's mind. This short film explores the concepts of family and memories when one is faced with death.",
    thumbnail: "/images/works-low-tide.png",
    videoSrc: "", // e.g. "/videos/low-tide.mp4"
    videoUrl: "https://youtu.be/oGnP4y7zSEU",
    href: "/works/low-tide",
  },
  {
    id: "echoes-of-dawn",
    title: "Saltwater Sonata",
    subtitle: "Short Film — Directed by Samuel Walker",
    category: "Short Film",
    duration: "11:20",
    year: "2025",
    role: "Camera Operator & Cinematographer",
    director: "Samuel Walker",
    client: "Independent Production",
    description:
      "After losing his lover, a man desperately chases her in an unobtainable melody.",
    thumbnail: "/images/works-echoes.jpg",
    videoSrc: "", // e.g. "/videos/echoes-of-dawn.mp4"
    videoUrl: "https://youtu.be/xXBOHXck8es",
    href: "/works/echoes-of-dawn",
  },
  {
    id: "still-form",
    title: "Soledad",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    category: "Short Film",
    duration: "01:00",
    year: "2022",
    role: "Director & Editor",
    director: "Gonzalo Arzamendia",
    client: "Self-directed",
    description:
      "A man is puzzled after being chased by a mysterious box with a simple request inside of it.",
    thumbnail: "/images/works-still-form.png",
    videoSrc: "", // e.g. "/videos/still-form.mp4"
    videoUrl: "https://youtu.be/3JU3ZEKUR-4",
    href: "/works/still-form",
  },
  {
    id: "jayhawker-tower-interiors",
    title: "Jayhawker Tower Interiors",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    category: "Short Film",
    duration: "03:00",
    year: "2022",
    role: "Director & Editor",
    director: "Gonzalo Arzamendia",
    client: "Self-directed",
    description:
      "A haunting tour through a maze of corridors, as you are under pursuit by an unseeing figure.",
    thumbnail: "/images/works-campaign.jpg",
    videoSrc: "",
    videoUrl: "https://youtu.be/pp2q7uAq71o",
    href: "/works/jayhawker-tower-interiors",
  },
  {
    id: "film-06",
    title: "Alaska Documentary",
    subtitle: "Short Documentary — Directed by Carlos Gatti",
    category: "Short Documentary",
    duration: "23:47",
    year: "2026",
    role: "Video Editor",
    director: "Carlos Gatti",
    client: "Independent Production",
    description:
      "Three hikers push across the Alaskan wilderness as isolation and growing tensions threaten to pull the group apart.",
    thumbnail: "/images/works-digital.jpg",
    videoSrc: "",
    videoUrl: "https://youtu.be/LJKtA8a9yOY",
    href: "/works/film-06",
  },
];

// =============================================================================
// 📈 MARKETING SECTIONS
// Organized into distinct subsections for your marketing work
// =============================================================================

export const marketingSections: MarketingSubSection[] = [
  {
    id: "brand-campaigns-recent",
    title: "CIRCLE GROUP",
    subtitle: "01 / Social Media",
    logo: "/images/recent-agency-logo.png",
    stackedTitle: ["CIRCLE", "GROUP"],
    description:
      "Marketing agency working on promoting more than just personalities, but rather a whole nation.",
    projects: [
      {
        id: "recent-project-1",
        title: "Carolina Advertisement Reel",
        subtitle: "Social Media Advertisement",
        client: "Carolina",
        year: "2026",
        deliverables: ["Advertisement", "Social Media", "Promotional Video"],
        description:
          "Promotional social media reel showcasing Carolina's lifestyle and travel platform, crafted to spotlight Paraguayan culture, local economy, and personal storytelling.",
        thumbnail: "https://i.ytimg.com/vi/F3T33_b0GOg/oar2.jpg",
        videoUrl: "https://youtube.com/shorts/F3T33_b0GOg",
        href: "/works/recent-project-1",
      },
      {
        id: "recent-project-2",
        title: "Social Media Reel",
        subtitle: "Social Media Reel",
        client: "Carolina",
        year: "2026",
        deliverables: ["Social Media", "Marketing", "Video Editing"],
        description:
          "Short-form reel series promoting Paraguayan culture to a Brazilian audience, positioning Carolina as a relatable central figure to build lasting viewer connection and cross-border engagement.",
        thumbnail: "https://i.ytimg.com/vi/x0nY6m6m_qc/oar2.jpg",
        videoUrl: "https://youtube.com/shorts/x0nY6m6m_qc",
        href: "/works/recent-project-2",
      },
    ],
  },
  {
    id: "brand-campaigns",
    title: "Black Sheep",
    subtitle: "02 / Content Creation",
    logo: "/images/black-sheep-logo.png",
    description:
      "Live event filming, social media content creation, and bold video editing built to stand out and engage audiences.",
    projects: [
      {
        id: "arch-materials-campaign",
        title: "Liga de Combate",
        subtitle: "Boxing Champion Marketing Campaign",
        client: "Architectural Materials Brand",
        year: "2026",
        deliverables: ["Sporting Event", "Content Creation", "Promotional Video"],
        description:
          "Marketing video meant to promote boxing champion and event. Showcased in a live sporting assembly.",
        thumbnail: "https://i.ytimg.com/vi/lOEzRr-8vTY/maxresdefault.jpg",
        videoUrl: "https://youtu.be/lOEzRr-8vTY",
        href: "/works/arch-materials-campaign",
      },
      {
        id: "lumina-lifestyle",
        title: "Juvnight 2026 Recap",
        subtitle: "Event Recap",
        client: "Lumina Studio",
        year: "2026",
        deliverables: ["Recap Video", "Concert Filming", "Video Editing"],
        description:
          "Social media event recap highlighting live concert moments, atmosphere, and visual storytelling tailored for digital audiences.",
        thumbnail: "https://i.ytimg.com/vi/AnpzNpBFHC0/oar2.jpg",
        videoUrl: "https://youtube.com/shorts/AnpzNpBFHC0",
        href: "/works/lumina-lifestyle",
      },
    ],
  },
  {
    id: "social-strategy",
    title: "Mint Agencia Digital",
    subtitle: "03 / Filming and Editing",
    wordmark: "/images/mint-logo.png",
    description:
      "Mass media production and distribution in short-form, social media focused videos. Optimized for audience retention and commercial incentivization.",
    projects: [
      {
        id: "behind-the-lens-series",
        title: "Perez Ramirez Promotional Reel",
        subtitle: "Viral Content Editing",
        client: "Perez Ramirez",
        year: "2026",
        deliverables: ["Instagram Reels", "TikTok Framework", "Promotional Reel"],
        description:
          "Short-form promotional reel showcasing Perez Ramirez's showroom and range of kitchen appliances and home essentials, crafted to highlight store offerings and drive customer interest.",
        thumbnail: "https://i.ytimg.com/vi/hFuAY_ab9eg/oar2.jpg",
        videoUrl: "https://youtube.com/shorts/hFuAY_ab9eg",
        href: "/works/behind-the-lens-series",
      },
      {
        id: "open-road-social",
        title: "O Boticario Trend Reel",
        subtitle: "Viral Trends Production",
        client: "O Boticario",
        year: "2026",
        deliverables: ["Instagram Reels", "Viral Trend", "Cinematography"],
        description:
          "Trend-driven short-form reel for O Boticario, a makeup and women's fragrance brand, leveraging a popular social media format to boost brand visibility and audience engagement.",
        thumbnail: "https://i.ytimg.com/vi/joWZ-Wj4Rvg/oar2.jpg",
        videoUrl: "https://youtube.com/shorts/joWZ-Wj4Rvg",
        href: "/works/open-road-social",
      },
    ],
  },
  {
    id: "creative-direction",
    title: "IOTC",
    subtitle: "04 / Documentary Reels",
    wordmark: "/images/iotc-logo.png",
    description:
      "Filmed interviews and awareness-driven documentary reels for IOTC, chronicling U.S. doctors providing donated medical equipment and specialized procedural training to local physicians in African communities.",
    projects: [
      {
        id: "atelier-solitude",
        title: "Isotonic Traction Reel",
        subtitle: "Engaging Reel",
        client: "IOTC",
        year: "2025",
        deliverables: ["Instagram Reel", "Audience Engagement", "Entertainment"],
        description:
          "Lighthearted short-form reel spotlighting the isotonic traction medical procedure through approachable humor, crafted to humanize the medical team and boost audience engagement for the IOTC documentary.",
        thumbnail: "https://i.ytimg.com/vi/O8bnp-DYfYM/oar2.jpg",
        videoUrl: "https://youtube.com/shorts/O8bnp-DYfYM",
        href: "/works/atelier-solitude",
      },
    ],
  },
];

// =============================================================================
// BACKWARDS-COMPATIBILITY: WorksGrid Items
// =============================================================================

export const worksItems: WorksItem[] = [
  {
    id: "open-country",
    title: "Open Country",
    subtitle: "Documentary Short",
    description:
      "A visual journey exploring untamed landscapes and the stories of those who call them home. Shot across three continents with an emphasis on natural light and cinematic storytelling.",
    thumbnail: "/images/works-open-country.png",
    href: "/works/open-country",
  },
  {
    id: "still-form",
    title: "Soledad",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    description:
      "A man is puzzled after being chased by a mysterious box with a simple request inside of it.",
    thumbnail: "/images/works-still-form.png",
    href: "/works/still-form",
  },
  {
    id: "low-tide",
    title: "Your Only Chance",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    description:
      "A moody, contemplative piece set inside the protagonist's mind. This short film explores the concepts of family and memories when one is faced with death.",
    thumbnail: "/images/works-low-tide.png",
    href: "/works/low-tide",
  },
];

// =============================================================================
// DETAILED PROJECT RECORDS (/works/[slug])
// =============================================================================

export const projectsDetails: Record<string, ProjectDetails> = {
  "recent-project-1": {
    id: "recent-project-1",
    title: "Carolina Advertisement Reel",
    subtitle: "Social Media Advertisement",
    client: "Carolina",
    year: "2026",
    thumbnail: "https://i.ytimg.com/vi/F3T33_b0GOg/oar2.jpg",
    heroImage: "https://i.ytimg.com/vi/F3T33_b0GOg/oar2.jpg",
    videoUrl: "https://youtube.com/shorts/F3T33_b0GOg",
    description:
      "Promotional social media reel showcasing Carolina's lifestyle and travel platform, crafted to spotlight Paraguayan culture, local economy, and personal storytelling.",
    fullDescription:
      "Promotional social media reel showcasing Carolina's lifestyle and travel platform, crafted to spotlight Paraguayan culture, local economy, and personal storytelling.",
    role: "Video Editor & Content Creator",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/shorts/F3T33_b0GOg", target: "_blank" }],
  },
  "recent-project-2": {
    id: "recent-project-2",
    title: "Social Media Reel",
    subtitle: "Social Media Reel",
    client: "Carolina",
    year: "2026",
    thumbnail: "https://i.ytimg.com/vi/x0nY6m6m_qc/oar2.jpg",
    heroImage: "https://i.ytimg.com/vi/x0nY6m6m_qc/oar2.jpg",
    videoUrl: "https://youtube.com/shorts/x0nY6m6m_qc",
    description:
      "Short-form reel series promoting Paraguayan culture to a Brazilian audience, positioning Carolina as a relatable central figure to build lasting viewer connection and cross-border engagement.",
    fullDescription:
      "Short-form reel series promoting Paraguayan culture to a Brazilian audience, positioning Carolina as a relatable central figure to build lasting viewer connection and cross-border engagement.",
    role: "Video Editor & Content Creator",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/shorts/x0nY6m6m_qc", target: "_blank" }],
  },
  "open-country": {
    id: "open-country",
    title: "Open Country",
    subtitle: "Documentary Short",
    client: "Self-directed",
    year: "2024",
    timeline: "4 months",
    thumbnail: "/images/works-open-country.png",
    heroImage: "/images/works-open-country.png",
    description:
      "A visual journey exploring untamed landscapes and the stories of those who call them home.",
    fullDescription:
      "Filmed across three continents, Open Country is a documentary short that captures the raw beauty of natural environments and the people who live within them. The project emphasized natural light, minimal color grading, and long, contemplative shots to let the landscape speak for itself. This work was exhibited at international film festivals and received recognition for its cinematography and sound design.",
    role: "Director, Cinematographer, Editor",
    results: "3 festival selections, 1 award for Cinematography, 50K+ views",
    tools: ["Sony FX30", "DaVinci Resolve", "Adobe Premiere Pro"],
    links: [
      { label: "Watch on Vimeo", href: "#", target: "_blank" },
      { label: "Festival Page", href: "#", target: "_blank" },
    ],
  },
  "still-form": {
    id: "still-form",
    title: "Soledad",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    client: "Self-directed",
    year: "2022",
    timeline: "6 weeks",
    thumbnail: "/images/works-still-form.png",
    heroImage: "/images/works-still-form.png",
    description:
      "A man is puzzled after being chased by a mysterious box with a simple request inside of it.",
    fullDescription:
      "Soledad is a narrative short film centered around an unsettling pursuit. A man is puzzled after being chased by a mysterious box with a simple request inside of it.",
    role: "Director & Editor",
    results: "Short Film Showcase Selection",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    links: [{ label: "Watch on YouTube", href: "https://youtu.be/3JU3ZEKUR-4", target: "_blank" }],
  },
  "low-tide": {
    id: "low-tide",
    title: "Your Only Chance",
    subtitle: "Short Film",
    client: "Independent Artist",
    year: "2025",
    timeline: "2 months",
    thumbnail: "/images/works-low-tide.png",
    heroImage: "/images/works-low-tide.png",
    description:
      "A moody, contemplative piece set inside the protagonist's mind. This short film explores the concepts of family and memories when one is faced with death.",
    fullDescription:
      "A moody, contemplative piece set inside the protagonist's mind. This short film explores the concepts of family and memories when one is faced with death.",
    role: "Director, Editor & Writer",
    results: "400K+ Spotify streams, featured on music blogs",
    tools: ["Canon R5", "Adobe Premiere Pro", "DaVinci Resolve"],
    links: [
      { label: "Watch on YouTube", href: "https://youtu.be/oGnP4y7zSEU", target: "_blank" },
    ],
  },
  "echoes-of-dawn": {
    id: "echoes-of-dawn",
    title: "Saltwater Sonata",
    subtitle: "Short Film — Directed by Samuel Walker",
    client: "Independent Production",
    year: "2025",
    timeline: "3 months",
    thumbnail: "/images/works-echoes.jpg",
    heroImage: "/images/works-echoes.jpg",
    description:
      "After losing his lover, a man desperately chases her in an unobtainable melody.",
    fullDescription:
      "Saltwater Sonata is an intimate visual narrative exploring grief, memory, and longing. After losing his lover, a man desperately chases her in an unobtainable melody, captured through evocative framing and rich analog textures.",
    role: "Camera Operator & Cinematographer",
    results: "Official Selection 2025 Film Showcase",
    tools: ["ARRI Alexa Mini", "Cooke Speed Panchro Lenses", "DaVinci Resolve Studio"],
    links: [{ label: "Watch on YouTube", href: "https://youtu.be/xXBOHXck8es", target: "_blank" }],
  },
  "arch-materials-campaign": {
    id: "arch-materials-campaign",
    title: "Liga de Combate",
    subtitle: "Boxing Champion Marketing Campaign",
    client: "Architectural Materials Brand",
    year: "2026",
    timeline: "8 weeks",
    thumbnail: "https://i.ytimg.com/vi/lOEzRr-8vTY/maxresdefault.jpg",
    heroImage: "https://i.ytimg.com/vi/lOEzRr-8vTY/maxresdefault.jpg",
    videoUrl: "https://youtu.be/lOEzRr-8vTY",
    description:
      "Marketing video meant to promote boxing champion and event. Showcased in a live sporting assembly.",
    fullDescription:
      "Marketing video meant to promote boxing champion and event. Showcased in a live sporting assembly.",
    role: "Creative Director, Video Director",
    tools: ["DaVinci Resolve", "Figma", "Premiere Pro"],
    links: [{ label: "Watch on YouTube", href: "https://youtu.be/lOEzRr-8vTY", target: "_blank" }],
  },
  "lumina-lifestyle": {
    id: "lumina-lifestyle",
    title: "Juvnight 2026 Recap",
    subtitle: "Event Recap",
    client: "Lumina Studio",
    year: "2026",
    timeline: "5 weeks",
    thumbnail: "https://i.ytimg.com/vi/AnpzNpBFHC0/oar2.jpg",
    heroImage: "https://i.ytimg.com/vi/AnpzNpBFHC0/oar2.jpg",
    videoUrl: "https://youtube.com/shorts/AnpzNpBFHC0",
    description:
      "Social media event recap highlighting live concert moments, atmosphere, and visual storytelling tailored for digital audiences.",
    fullDescription:
      "Social media event recap highlighting live concert moments, atmosphere, and visual storytelling tailored for digital audiences.",
    role: "Brand Strategist & Art Director",
    tools: ["Adobe Creative Cloud", "Blender", "Meta Ads Manager"],
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/shorts/AnpzNpBFHC0", target: "_blank" }],
  },
  "behind-the-lens-series": {
    id: "behind-the-lens-series",
    title: "Perez Ramirez Promotional Reel",
    subtitle: "Viral Content Editing",
    client: "Perez Ramirez",
    year: "2026",
    timeline: "Ongoing",
    thumbnail: "https://i.ytimg.com/vi/hFuAY_ab9eg/oar2.jpg",
    heroImage: "https://i.ytimg.com/vi/hFuAY_ab9eg/oar2.jpg",
    videoUrl: "https://youtube.com/shorts/hFuAY_ab9eg",
    description:
      "Short-form promotional reel showcasing Perez Ramirez's showroom and range of kitchen appliances and home essentials, crafted to highlight store offerings and drive customer interest.",
    fullDescription:
      "Short-form promotional reel showcasing Perez Ramirez's showroom and range of kitchen appliances and home essentials, crafted to highlight store offerings and drive customer interest.",
    role: "Creator, Strategist & Editor",
    tools: ["Final Cut Pro", "CapCut Pro", "Instagram Reels Insights"],
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/shorts/hFuAY_ab9eg", target: "_blank" }],
  },
  "open-road-social": {
    id: "open-road-social",
    title: "O Boticario Trend Reel",
    subtitle: "Viral Trends Production",
    client: "O Boticario",
    year: "2026",
    timeline: "Ongoing",
    thumbnail: "https://i.ytimg.com/vi/joWZ-Wj4Rvg/oar2.jpg",
    heroImage: "https://i.ytimg.com/vi/joWZ-Wj4Rvg/oar2.jpg",
    videoUrl: "https://youtube.com/shorts/joWZ-Wj4Rvg",
    description:
      "Trend-driven short-form reel for O Boticario, a makeup and women's fragrance brand, leveraging a popular social media format to boost brand visibility and audience engagement.",
    fullDescription:
      "Trend-driven short-form reel for O Boticario, a makeup and women's fragrance brand, leveraging a popular social media format to boost brand visibility and audience engagement.",
    role: "Creator, Strategist & Editor",
    tools: ["Final Cut Pro", "CapCut Pro", "Instagram Reels Insights"],
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/shorts/joWZ-Wj4Rvg", target: "_blank" }],
  },
  "atelier-solitude": {
    id: "atelier-solitude",
    title: "Isotonic Traction Reel",
    subtitle: "Engaging Reel",
    client: "IOTC",
    year: "2025",
    timeline: "6 weeks",
    thumbnail: "https://i.ytimg.com/vi/O8bnp-DYfYM/oar2.jpg",
    heroImage: "https://i.ytimg.com/vi/O8bnp-DYfYM/oar2.jpg",
    videoUrl: "https://youtube.com/shorts/O8bnp-DYfYM",
    description:
      "Lighthearted short-form reel spotlighting the isotonic traction medical procedure through approachable humor, crafted to humanize the medical team and boost audience engagement for the IOTC documentary.",
    fullDescription:
      "Lighthearted short-form reel spotlighting the isotonic traction medical procedure through approachable humor, crafted to humanize the medical team and boost audience engagement for the IOTC documentary.",
    role: "Art Director & Photographer",
    tools: ["Adobe InDesign", "Photoshop", "Capture One"],
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/shorts/O8bnp-DYfYM", target: "_blank" }],
  },
  "horizon-playbook": {
    id: "horizon-playbook",
    title: "Horizon Visual Framework",
    subtitle: "Creative Asset Playbook",
    client: "Horizon Creative",
    year: "2025",
    timeline: "8 weeks",
    thumbnail: "/images/works-echoes.jpg",
    heroImage: "/images/works-echoes.jpg",
    description:
      "Standardized visual guidelines and modular content templates for high-velocity marketing teams.",
    fullDescription:
      "Created a robust visual marketing system that standardizes video templates, photography standards, and copywriting guidelines across an ecosystem of 12 partner brands.",
    role: "Creative Director",
    results: "12+ Partner Brands Successfully Integrated",
    tools: ["Figma", "Notion", "Adobe After Effects"],
    links: [{ label: "Playbook Preview", href: "#", target: "_blank" }],
  },
  "jayhawker-tower-interiors": {
    id: "jayhawker-tower-interiors",
    title: "Jayhawker Tower Interiors",
    subtitle: "Short Film — Directed by Gonzalo Arzamendia",
    client: "Self-directed",
    year: "2022",
    timeline: "2 months",
    thumbnail: "/images/works-campaign.jpg",
    heroImage: "/images/works-campaign.jpg",
    description:
      "A haunting tour through a maze of corridors, as you are under pursuit by an unseeing figure.",
    fullDescription:
      "Jayhawker Tower Interiors is an atmospheric short film capturing a disorienting journey through dimly lit hallways. A haunting tour through a maze of corridors, as you are under pursuit by an unseeing figure.",
    role: "Director & Editor",
    results: "Independent Showcase",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    links: [{ label: "Watch on YouTube", href: "https://youtu.be/pp2q7uAq71o", target: "_blank" }],
  },
  "film-06": {
    id: "film-06",
    title: "Alaska Documentary",
    subtitle: "Short Documentary — Directed by Carlos Gatti",
    client: "Independent Production",
    year: "2026",
    timeline: "2 months",
    thumbnail: "/images/works-digital.jpg",
    heroImage: "/images/works-digital.jpg",
    videoUrl: "https://youtu.be/LJKtA8a9yOY",
    description:
      "Three hikers push across the Alaskan wilderness as isolation and growing tensions threaten to pull the group apart.",
    fullDescription:
      "Three hikers push across the Alaskan wilderness as isolation and growing tensions threaten to pull the group apart.",
    role: "Video Editor",
    results: "Festival & Showcase Submissions",
    tools: ["DaVinci Resolve", "Cinema Camera"],
    links: [{ label: "Watch Film", href: "https://youtu.be/LJKtA8a9yOY", target: "_blank" }],
  },
};
