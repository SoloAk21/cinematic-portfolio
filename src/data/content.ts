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

export type Project = {
  id: string;
  title: string;
  client: string;
  category: "Commercial" | "Documentary" | "Promotional";
  format: "16:9" | "9:16";
  duration: string;
  role: string;
  description: string;
  image: ImageKey;
  video: { platform: "youtube" | "tiktok"; id: string };
  pdf?: { label: string; url: string };
};

export type ImageKey =
  | "hero"
  | "portrait"
  | "work-company-profile"
  | "work-generations"
  | "work-giveaway"
  | "work-showroom"
  | "bts-set"
  | "bts-grade"
  | "bts-aerial";

export const projects: Project[] = [
  {
    id: "generations-of-comfort",
    title: "Generations of Comfort",
    client: "GM Furniture",
    category: "Commercial",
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
    id: "showroom-showcase",
    title: "Showroom Showcase",
    client: "GM Furniture",
    category: "Commercial",
    format: "9:16",
    duration: "00:45",
    role: "Camera · Edit",
    description: "A vertical walk-through of the showroom's featured pieces, made for TikTok and Reels.",
    image: "work-showroom",
    video: { platform: "tiktok", id: "7496900746877717766" },
  },
  {
    id: "company-profile",
    title: "Company Profile",
    client: "GM Furniture",
    category: "Documentary",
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
    category: "Promotional",
    format: "16:9",
    duration: "01:00",
    role: "Camera · Edit · Motion",
    description: "Event highlights from Daily Water's customer giveaway, cut for energy and shareability.",
    image: "work-giveaway",
    video: { platform: "youtube", id: "k1dxutyil98" },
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
