// All copy and links for the site live here, so content edits never touch layout code.

export const site = {
  name: "Nigus Dawit",
  role: "Cinematographer & Video Editor",
  location: "Addis Ababa, Ethiopia",
  email: "nigus.production@gmail.com",
  phone: "+251 92 034 8215",
  phoneHref: "tel:+251920348215",
  url: "https://www.nigusdawit.com",
};

export type Social = { label: string; handle: string; url: string };

export const socials: Social[] = [
  { label: "Instagram", handle: "@nigus.production", url: "https://www.instagram.com/nigus.production" },
  { label: "TikTok", handle: "@nigus.production", url: "https://www.tiktok.com/@nigus.production" },
  { label: "LinkedIn", handle: "nigus-production", url: "https://www.linkedin.com/in/nigus-production" },
  { label: "Telegram", handle: "@nigusu_production", url: "https://t.me/nigusu_production" },
  { label: "WhatsApp", handle: "+251 92 034 8215", url: "https://wa.me/251920348215" },
];

export const categories = ["Commercials", "Brand films", "Motion graphics", "Cinematic & BTS", "Graphic design"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  id: string;
  title: string;
  client: string;
  category: Category;
  format: "16:9" | "9:16" | "1:1";
  duration: string;
  role: string;
  description: string;
  image: ImageKey;
  /** A short silent loop that plays on hover (or when scrolled into view on phones). */
  preview?: string;
  /** Leave out for still graphics: they open as an image instead of a video. */
  video?: { platform: "youtube" | "tiktok" | "file"; id: string };
  pdf?: { label: string; url: string };
};

export type ImageKey =
  | "hero"
  | "portrait"
  | "work-company-profile"
  | "work-generations"
  | "work-giveaway"
  | "work-showroom"
  | "work-enku-ask-chatgpt"
  | "work-enku-cupping-experience"
  | "work-enku-lab-services"
  | "work-gm-workshop"
  | "work-print-memories"
  | "work-taptap-send"
  | "work-nardi-sales-first"
  | "work-nigus-logo-reveal"
  | "work-addis-after-dark"
  | "work-melkam-addis-amet"
  | "work-street-setup"
  | "work-cherry-giveaway"
  | "work-eid-mubarak"
  | "work-studio-day"
  | "design-hadid-who"
  | "design-hadid-bts"
  | "design-gm-roma"
  | "design-rama-eid"
  | "design-rama-kazanchis"
  | "bts-set"
  | "bts-grade"
  | "bts-aerial";

// Order matters: within each category, the first landscape film is the featured one.
export const projects: Project[] = [
  {
    id: "generations-of-comfort",
    title: "Generations of Comfort",
    client: "GM Furniture",
    category: "Commercials",
    format: "16:9",
    duration: "01:30",
    role: "Camera · Edit · Grade",
    description:
      "A family story set around the furniture they grew up with. A commercial built to honour thirty years of comfort.",
    image: "work-generations",
    video: { platform: "youtube", id: "KUYCEMLSqYg" },
    pdf: { label: "Read the creative proposal", url: "/generations-proposal.pdf" },
  },
  {
    id: "company-profile",
    title: "Company Profile",
    client: "GM Furniture",
    category: "Brand films",
    format: "16:9",
    duration: "03:26",
    role: "Camera · Edit · Grade",
    description:
      "Thirty-six years of craftsmanship, told through the workshop floor, the showroom and the people behind them.",
    image: "work-company-profile",
    video: { platform: "youtube", id: "LTiIC6xnKy4" },
  },
  {
    id: "daily-water-giveaway",
    title: "Daily Water Giveaway",
    client: "Daily Water",
    category: "Brand films",
    format: "16:9",
    duration: "01:00",
    role: "Camera · Edit · Motion",
    description: "Event highlights from Daily Water's customer giveaway, cut for energy and shareability.",
    image: "work-giveaway",
    video: { platform: "youtube", id: "k1dxutyil98" },
  },
  {
    id: "melkam-addis-amet",
    preview: "/previews/melkam-addis-amet.mp4",
    title: "Melkam Addis Amet",
    client: "New Year greeting",
    category: "Brand films",
    format: "16:9",
    duration: "00:54",
    role: "Camera · Edit · Grade",
    description: "An Ethiopian New Year message filmed in studio, intercut with the families it celebrates.",
    image: "work-melkam-addis-amet",
    video: { platform: "youtube", id: "FsLd_9DjF2I" },
  },
  {
    id: "addis-after-dark",
    preview: "/previews/addis-after-dark.mp4",
    title: "Addis After Dark",
    client: "Personal",
    category: "Cinematic & BTS",
    format: "16:9",
    duration: "00:25",
    role: "Camera · Edit · Grade",
    description: "A night hyperlapse of an Addis Ababa intersection, the city turned to light trails.",
    image: "work-addis-after-dark",
    video: { platform: "file", id: "/video/addis-after-dark.mp4" },
  },
  {
    id: "enku-ask-chatgpt",
    preview: "/previews/enku-ask-chatgpt.mp4",
    title: "Ask ChatGPT",
    client: "Enku Coffee",
    category: "Commercials",
    format: "9:16",
    duration: "00:19",
    role: "Camera · Edit · Motion",
    description: "Someone asks an AI for the best coffee lab in Addis. The answer is Enku.",
    image: "work-enku-ask-chatgpt",
    video: { platform: "youtube", id: "5GqXBlmSiVo" },
  },
  {
    id: "enku-cupping-experience",
    preview: "/previews/enku-cupping-experience.mp4",
    title: "Cupping Experience",
    client: "Enku Coffee",
    category: "Commercials",
    format: "9:16",
    duration: "00:20",
    role: "Camera · Edit · Motion",
    description: "An invitation to Enku's cupping session for professionals, roasters and coffee buyers.",
    image: "work-enku-cupping-experience",
    video: { platform: "youtube", id: "-1xYBceJeOc" },
  },
  {
    id: "enku-lab-services",
    preview: "/previews/enku-lab-services.mp4",
    title: "Lab Services",
    client: "Enku Coffee",
    category: "Commercials",
    format: "9:16",
    duration: "00:17",
    role: "Camera · Edit · Motion",
    description: "Visual inspection, moisture testing and impurity analysis, explained in seventeen seconds.",
    image: "work-enku-lab-services",
    video: { platform: "youtube", id: "C9747tUfRAo" },
  },
  {
    id: "gm-workshop",
    preview: "/previews/gm-workshop.mp4",
    title: "Yewendoch Eder",
    client: "GM Furniture",
    category: "Commercials",
    format: "9:16",
    duration: "01:10",
    role: "Camera · Edit",
    description: "The workshop crew breaks into a dance routine on the factory floor, ending in the showroom.",
    image: "work-gm-workshop",
    video: { platform: "file", id: "/video/gm-workshop.mp4" },
  },
  {
    id: "showroom-showcase",
    title: "Showroom Showcase",
    client: "GM Furniture",
    category: "Commercials",
    format: "9:16",
    duration: "00:45",
    role: "Camera · Edit",
    description: "A vertical walk-through of the showroom's featured pieces, made for TikTok and Reels.",
    image: "work-showroom",
    video: { platform: "tiktok", id: "7496900746877717766" },
  },
  {
    id: "print-memories",
    preview: "/previews/print-memories.mp4",
    title: "Memories in Print",
    client: "Print studio",
    category: "Commercials",
    format: "9:16",
    duration: "00:47",
    role: "Camera · Edit",
    description: "An old family photo, restored and printed large, presented straight off the press.",
    image: "work-print-memories",
    video: { platform: "youtube", id: "HlHlKQCYcyY" },
  },
  {
    id: "taptap-send",
    preview: "/previews/taptap-send.mp4",
    title: "Sent in Seconds",
    client: "Taptap Send",
    category: "Commercials",
    format: "9:16",
    duration: "01:33",
    role: "Camera · Edit · Grade",
    description: "A café argument settled by a transfer that lands before the bill does.",
    image: "work-taptap-send",
    video: { platform: "youtube", id: "79cK-oCTO8U" },
  },
  {
    id: "nardi-sales-first",
    preview: "/previews/nardi-sales-first.mp4",
    title: "Sales First",
    client: "Nardi",
    category: "Motion graphics",
    format: "9:16",
    duration: "00:18",
    role: "Edit · Motion",
    description: "Talking head meets animated icons: why the metric that matters in digital marketing is sales.",
    image: "work-nardi-sales-first",
    video: { platform: "youtube", id: "m_bzUrQBaSU" },
  },
  {
    id: "nigus-logo-reveal",
    preview: "/previews/nigus-logo-reveal.mp4",
    title: "Logo Reveal",
    client: "Nigus Media",
    category: "Motion graphics",
    format: "9:16",
    duration: "00:03",
    role: "Motion",
    description: "A three-second animated sting for the studio's own brand.",
    image: "work-nigus-logo-reveal",
    video: { platform: "youtube", id: "Yri1luxikcg" },
  },
  {
    id: "street-setup",
    preview: "/previews/street-setup.mp4",
    title: "Street Setup",
    client: "Behind the scenes",
    category: "Cinematic & BTS",
    format: "9:16",
    duration: "00:16",
    role: "Camera",
    description: "Rigging a gimbal shot on a busy Addis street before the talent walks through.",
    image: "work-street-setup",
    video: { platform: "youtube", id: "W7ELzB3VtM8" },
  },
  {
    id: "eid-mubarak",
    preview: "/previews/eid-mubarak.mp4",
    title: "Eid Mubarak",
    client: "GM Furniture",
    category: "Brand films",
    format: "9:16",
    duration: "00:48",
    role: "Camera · Edit · Grade",
    description: "A studio Eid greeting: flowers, sweets and a sharp suit, timed to land on the brand's festive end card.",
    image: "work-eid-mubarak",
    video: { platform: "file", id: "/video/eid-mubarak.mp4" },
  },
  {
    id: "cherry-giveaway",
    preview: "/previews/cherry-giveaway.mp4",
    title: "Your Giveaway Sofa",
    client: "Cherry Sofa · GM Furniture",
    category: "Motion graphics",
    format: "9:16",
    duration: "00:12",
    role: "Motion",
    description: "One sofa, six colourways, cycling to the beat for a social giveaway.",
    image: "work-cherry-giveaway",
    video: { platform: "file", id: "/video/cherry-giveaway.mp4" },
  },
  {
    id: "studio-day",
    preview: "/previews/studio-day.mp4",
    title: "Studio Day",
    client: "Behind the scenes",
    category: "Cinematic & BTS",
    format: "9:16",
    duration: "00:25",
    role: "Camera · Lighting",
    description: "Lighting, framing and monitor checks from a full day in the studio.",
    image: "work-studio-day",
    video: { platform: "file", id: "/video/studio-day.mp4" },
  },
  {
    id: "hadid-who-are-we",
    title: "Who Are We?",
    client: "Hadid Creatives",
    category: "Graphic design",
    format: "9:16",
    duration: "Poster",
    role: "Design",
    description: "A bold brand-introduction cover for Hadid Creatives' social launch.",
    image: "design-hadid-who",
  },
  {
    id: "hadid-behind-the-scenes",
    title: "Behind the Scenes",
    client: "Hadid Creatives",
    category: "Graphic design",
    format: "9:16",
    duration: "Poster",
    role: "Design",
    description: "A scrapbook-style collage cover for the studio's behind-the-scenes series.",
    image: "design-hadid-bts",
  },
  {
    id: "gm-roma-chair",
    title: "Roma Chair",
    client: "GM Furniture",
    category: "Graphic design",
    format: "9:16",
    duration: "Poster",
    role: "Design",
    description: "Product launch key art for the Roma chair, built around light, shadow and colour.",
    image: "design-gm-roma",
  },
  {
    id: "rama-kazanchis",
    title: "Kazanchis Launch",
    client: "Rama Property Marketing",
    category: "Graphic design",
    format: "1:1",
    duration: "Post",
    role: "Design",
    description: "A real-estate offer post: the tower above the clouds, with the discount and payment terms up front.",
    image: "design-rama-kazanchis",
  },
  {
    id: "rama-eid",
    title: "Eid Mubarak",
    client: "Rama Property Marketing",
    category: "Graphic design",
    format: "1:1",
    duration: "Post",
    role: "Design",
    description: "A festive greeting that folds a construction skyline into the crescent moon.",
    image: "design-rama-eid",
  },
];

export const services = [
  {
    no: "01",
    title: "Cinematography",
    body: "Camera, lighting and composition for commercials, music videos and brand films.",
    tags: ["Sony FX3", "Gimbal", "Lighting"],
  },
  {
    no: "02",
    title: "Editing",
    body: "Story first. Structure, pacing and sound design that make people watch to the last frame.",
    tags: ["Narrative", "Social cut-downs", "Sound"],
  },
  {
    no: "03",
    title: "Colour grading",
    body: "A look that fits the brand and holds up from phone screens to cinema walls.",
    tags: ["DaVinci Resolve", "Look development"],
  },
  {
    no: "04",
    title: "Motion & design",
    body: "Titles, lower thirds and graphics that belong to the film rather than sit on top of it.",
    tags: ["Titles", "Motion graphics", "Key art"],
  },
];

export const process = [
  { step: "Discovery", detail: "Your goals, audience and references" },
  { step: "Pre-production", detail: "Script, storyboard, shot list, schedule" },
  { step: "Production", detail: "Shoot day with a lean, prepared crew" },
  { step: "Post", detail: "Edit, sound, colour and graphics" },
  { step: "Delivery", detail: "Masters and social cut-downs in every format" },
];

export const bts = [
  {
    image: "bts-set" as ImageKey,
    title: "On set",
    caption: "Lighting a studio setup on a rigged Sony FX3",
    specs: [
      ["Camera", "Sony FX3"],
      ["Support", "DJI Ronin"],
      ["Lens", "G Master"],
    ],
  },
  {
    image: "bts-grade" as ImageKey,
    title: "In the grade",
    caption: "Building the look in DaVinci Resolve",
    specs: [
      ["Software", "DaVinci Resolve"],
      ["Pipeline", "Colour managed"],
    ],
  },
  {
    image: "bts-aerial" as ImageKey,
    title: "In the air",
    caption: "Aerial coverage at golden hour",
    specs: [
      ["Platform", "Drone"],
      ["Window", "Golden hour"],
    ],
  },
];

export const projectTypes = [
  "Commercial",
  "Brand / company profile",
  "Music video",
  "Event coverage",
  "Social content",
  "Editing only",
  "Something else",
];
