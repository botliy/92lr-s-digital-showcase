export const SITE = {
  name: "Ansh Singh",
  alias: "92lr",
  role: "Independent developer",
  location: "Gorakhpur, India",
  timezone: "UTC+5:30",
  email: "ansh@vexanode.cloud",
  github: "https://github.com/titanxdevz",
  youtube: "https://youtube.com/@titanxdev",
  discord: "92lr",
  siteUrl: "https://92lrcorps.xyz/",
} as const;

export type NavItem = { id: string; label: string };

export const NAV: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const SECTION_IDS = NAV.map((item) => item.id);

export const STATS = [
  { value: "4+", label: "Live products" },
  { value: "1.7K+", label: "Discord servers" },
  { value: "3+", label: "Years building" },
  { value: "20+", label: "Systems shipped" },
] as const;

export type Project = {
  index: string;
  name: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    name: "Vexanode",
    category: "Hosting platform",
    status: "Live",
    description:
      "Cloud hosting for VPS instances, Discord bots and databases, with free public Lavalink nodes running on the same infrastructure.",
    tags: ["Infrastructure", "Cloud", "Lavalink"],
    links: [
      { label: "vexanode.cloud", url: "https://vexanode.cloud" },
      { label: "Discord", url: "https://discord.vexanode.cloud" },
    ],
  },
  {
    index: "02",
    name: "Botliy",
    category: "Listing platform",
    status: "Live",
    description:
      "A discovery and promotion platform for Discord servers and bots, with its own listings, moderation and community stack.",
    tags: ["Platform", "Web", "Discord"],
    links: [
      { label: "botliy.online", url: "https://botliy.online" },
      { label: "Discord", url: "https://discord.botliy.online" },
    ],
  },
  {
    index: "03",
    name: "Flixo",
    category: "Music bot",
    status: "1.7K+ servers",
    description:
      "Multi-source music playback backed by an optimised Lavalink setup, built to stay online around the clock.",
    tags: ["Music", "Discord.js", "Lavalink"],
    links: [{ label: "flixobot.in", url: "https://flixobot.in" }],
  },
  {
    index: "04",
    name: "Revanant",
    category: "Security bot",
    status: "Live",
    description:
      "An all-in-one moderation suite: anti-nuke, automod, tickets, logging across 28 events, leveling and giveaways.",
    tags: ["Security", "Moderation", "Automation"],
    links: [
      {
        label: "Add to Discord",
        url: "https://discord.com/oauth2/authorize?client_id=1477510214457626634&permissions=8&integration_type=0&scope=bot+applications.commands",
      },
    ],
  },
];

export const PRINCIPLES = [
  {
    index: "01",
    title: "Ship, then refine",
    body: "Working software in front of real users beats a perfect plan. I release early, watch how it behaves, and tighten the rough edges.",
  },
  {
    index: "02",
    title: "Own the whole stack",
    body: "From the Discord gateway to the database, nginx config and panel deploy — owning every layer means fewer hand-offs and faster fixes.",
  },
  {
    index: "03",
    title: "Keep it fast and boring",
    body: "Simple architecture, predictable deploys, and no dependency the product does not need. Reliability is a feature users feel.",
  },
] as const;

export const SERVICES = [
  {
    index: "01",
    title: "Discord bots",
    body: "Custom bots with modular command and event handlers: moderation, music, leveling, ticketing, security and dashboards. Built on discord.js v14 and better-sqlite3.",
    examples: ["discord.js v14", "Slash commands", "Web dashboards"],
  },
  {
    index: "02",
    title: "Web platforms",
    body: "Full-stack products from landing pages to dashboards and listing platforms. Next.js App Router, React, Express and EJS, wired to real data.",
    examples: ["Next.js", "React", "APIs & auth"],
  },
  {
    index: "03",
    title: "Infrastructure",
    body: "Linux VPS setup, Pterodactyl panels, Wings nodes, nginx reverse proxies and Cloudflare, plus monitoring so failures surface before users notice.",
    examples: ["Pterodactyl", "Nginx", "Cloudflare"],
  },
  {
    index: "04",
    title: "Automation",
    body: "Scripts and internal tools that remove manual work: deploy helpers, proxy checkers, KeyAuth integrations and scheduled jobs.",
    examples: ["Node.js", "Shell", "Scheduled jobs"],
  },
] as const;

export const JOURNEY = [
  {
    period: "2026 — now",
    title: "Founder & lead developer",
    org: "Vexanode, Botliy, Flixo, Revanant",
    points: [
      "Running four live products across hosting, discovery and Discord bots.",
      "Scaled the Flixo music bot to more than 1,700 servers.",
      "Operating public Lavalink nodes free for the community.",
    ],
  },
  {
    period: "2024 — 2025",
    title: "Self-taught developer",
    org: "Independent",
    points: [
      "Learned full-stack JavaScript, from React interfaces to Express APIs.",
      "Picked up Linux administration, Docker, nginx and Pterodactyl.",
      "Shipped production bots with canvas cards, logging and moderation.",
    ],
  },
  {
    period: "Start",
    title: "First lines of code",
    org: "Curiosity-driven",
    points: [
      "Found programming through Discord bot communities.",
      "Learned JavaScript, HTML and CSS, then basic server management.",
      "Built small automation scripts and early bots for friends.",
    ],
  },
] as const;

export const STACK = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML / CSS"],
  },
  {
    label: "Web & bots",
    items: ["React", "Next.js", "Node.js", "Express", "discord.js", "Tailwind CSS"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MongoDB", "Redis", "better-sqlite3", "Supabase"],
  },
  {
    label: "Infrastructure",
    items: ["Linux", "Docker", "nginx", "Cloudflare", "Pterodactyl", "Git"],
  },
] as const;

export const NOW = [
  { name: "Vexanode", detail: "Hosting", status: "Live", url: "https://vexanode.cloud" },
  { name: "Botliy", detail: "Discovery", status: "Live", url: "https://botliy.online" },
  { name: "Flixo", detail: "Music bot", status: "1.7K+ servers", url: "https://flixobot.in" },
  { name: "Revanant", detail: "Security bot", status: "Live", url: "https://revanant.botliy.online" },
] as const;
