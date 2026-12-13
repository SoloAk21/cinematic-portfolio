import { asset } from "@/lib/asset";
// All copy and links for the site live here, so content edits never touch layout code.

export const site = {
  name: "Nigus Dawit",
  role: "Cinematographer & Video Editor",
  location: "Addis Ababa, Ethiopia",
  email: "nigus.production@gmail.com",
  phone: "+251 92 034 8215",
  phoneHref: "tel:+251920348215",
  url: "https://soloak21.github.io/cinematic-portfolio",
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
  | "step-discovery"
  | "step-prep"
  | "step-shoot"
  | "step-post"
  | "bts-studio"
  | "bts-monitor"
  | "bts-crew"
  | "bts-rig"
  | "bts-playback"
  | "bts-street";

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
    pdf: { label: "Read the creative proposal", url: asset("/generations-proposal.pdf") },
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
    preview: asset("/previews/melkam-addis-amet.mp4"),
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
    preview: asset("/previews/addis-after-dark.mp4"),
    title: "Addis After Dark",
    client: "Personal",
    category: "Cinematic & BTS",
    format: "16:9",
    duration: "00:25",
    role: "Camera · Edit · Grade",
    description: "A night hyperlapse of an Addis Ababa intersection, the city turned to light trails.",
    image: "work-addis-after-dark",
    video: { platform: "file", id: asset("/video/addis-after-dark.mp4") },
  },
  {
    id: "enku-ask-chatgpt",
    preview: asset("/previews/enku-ask-chatgpt.mp4"),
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
    preview: asset("/previews/enku-cupping-experience.mp4"),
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
    preview: asset("/previews/enku-lab-services.mp4"),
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
    preview: asset("/previews/gm-workshop.mp4"),
    title: "Yewendoch Eder",
    client: "GM Furniture",
    category: "Commercials",
    format: "9:16",
    duration: "01:10",
    role: "Camera · Edit",
    description: "The workshop crew breaks into a dance routine on the factory floor, ending in the showroom.",
    image: "work-gm-workshop",
    video: { platform: "file", id: asset("/video/gm-workshop.mp4") },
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
    preview: asset("/previews/print-memories.mp4"),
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
    preview: asset("/previews/taptap-send.mp4"),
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
    preview: asset("/previews/nardi-sales-first.mp4"),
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
    id: "eid-mubarak",
    preview: asset("/previews/eid-mubarak.mp4"),
    title: "Eid Mubarak",
    client: "GM Furniture",
    category: "Brand films",
    format: "9:16",
    duration: "00:48",
    role: "Camera · Edit · Grade",
    description: "A studio Eid greeting: flowers, sweets and a sharp suit, timed to land on the brand's festive end card.",
    image: "work-eid-mubarak",
    video: { platform: "file", id: asset("/video/eid-mubarak.mp4") },
  },
  {
    id: "cherry-giveaway",
    preview: asset("/previews/cherry-giveaway.mp4"),
    title: "Your Giveaway Sofa",
    client: "Cherry Sofa · GM Furniture",
    category: "Motion graphics",
    format: "9:16",
    duration: "00:12",
    role: "Motion",
    description: "One sofa, six colourways, cycling to the beat for a social giveaway.",
    image: "work-cherry-giveaway",
    video: { platform: "file", id: asset("/video/cherry-giveaway.mp4") },
  },
  {
    id: "studio-day",
    preview: asset("/previews/studio-day.mp4"),
    title: "Studio Day",
    client: "Behind the scenes",
    category: "Cinematic & BTS",
    format: "9:16",
    duration: "00:25",
    role: "Camera · Lighting",
    description: "Lighting, framing and monitor checks from a full day in the studio.",
    image: "work-studio-day",
    video: { platform: "file", id: asset("/video/studio-day.mp4") },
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

export const process: { step: string; detail: string; image: ImageKey }[] = [
  { step: "Discovery", detail: "Goals, audience, references", image: "step-discovery" },
  { step: "Pre-production", detail: "Script, shot list, schedule", image: "step-prep" },
  { step: "Production", detail: "Lean crew, lit and rolling", image: "step-shoot" },
  { step: "Post", detail: "Edit, sound, colour, graphics", image: "step-post" },
  { step: "Delivery", detail: "Masters and every social cut", image: "work-generations" },
];

/** Real frames from Nigus's own shoots in Addis Ababa. */
export const bts: { image: ImageKey; title: string }[] = [
  { image: "bts-studio", title: "Studio set" },
  { image: "bts-street", title: "Bole, Addis" },
  { image: "bts-monitor", title: "Framing" },
  { image: "bts-crew", title: "Blocking" },
  { image: "bts-rig", title: "Rig check" },
  { image: "bts-playback", title: "Playback" },
];

export const clients = [
  { file: "gm_furniture", name: "GM Furniture", w: 209, h: 160 },
  { file: "rama_property_marketing", name: "Rama Property Marketing", w: 155, h: 160 },
  { file: "gt_motors", name: "GT Motors", w: 320, h: 92 },
  { file: "blue_icon", name: "Hadid Creatives", w: 143, h: 160 },
  { file: "bird_logo", name: "Client logo", w: 144, h: 160 },
  { file: "yt", name: "Client logo", w: 192, h: 122 },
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
