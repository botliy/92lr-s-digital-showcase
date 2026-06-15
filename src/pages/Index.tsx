import { ArrowUpRight, MapPin, ExternalLink, Globe, Github, Youtube, Mail, Server, Shield, Music, ChevronDown, Terminal, Code2, Layers, Zap, Users, Clock, Star, MessageSquare } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Typewriter from "@/components/Typewriter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Global Styles ─── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=JetBrains+Mono:wght@400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .dark {
      --bg:        #000000;
      --surface:   #080808;
      --surface2:  #111111;
      --surface3:  #181818;
      --border:    rgba(255,255,255,0.06);
      --border2:   rgba(255,255,255,0.1);
      --border3:   rgba(255,255,255,0.16);
      --text:      #f0f0f0;
      --text2:     #a0a0a0;
      --muted:     #606060;
      --accent:    #4f7cff;
      --accent2:   #8b5cf6;
      --green:     #22c55e;
      --red:       #ef4444;
    }

    .light {
      --bg:        #ffffff;
      --surface:   #f8f8f8;
      --surface2:  #f0f0f0;
      --surface3:  #e5e5e5;
      --border:    rgba(0,0,0,0.06);
      --border2:   rgba(0,0,0,0.1);
      --border3:   rgba(0,0,0,0.16);
      --text:      #0a0a0a;
      --text2:     #555555;
      --muted:     #999999;
      --accent:    #4f7cff;
      --accent2:   #8b5cf6;
      --green:     #16a34a;
      --red:       #dc2626;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: var(--surface); }
    ::-webkit-scrollbar-thumb { background: var(--muted); border-radius: 2px; }

    h1, h2, h3, .syne { font-family: 'Syne', sans-serif; }
    .mono { font-family: 'JetBrains Mono', monospace; }

    /* noise overlay */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      opacity: 0.3;
    }
    .light body::before {
      opacity: 0.12;
    }

    /* fine grid */
    .grid-bg {
      background-image:
        linear-gradient(var(--border) 1px, transparent 1px),
        linear-gradient(90deg, var(--border) 1px, transparent 1px);
      background-size: 56px 56px;
    }

    /* orbs */
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(120px);
      pointer-events: none;
      z-index: 0;
    }
    .orb-1 { width: 600px; height: 600px; background: rgba(79,124,255,0.07); top: -200px; right: -120px; }
    .orb-2 { width: 400px; height: 400px; background: rgba(139,92,246,0.05); bottom: 0; left: -80px; }
    .orb-3 { width: 300px; height: 300px; background: rgba(79,124,255,0.04); top: 40%; left: 50%; transform: translateX(-50%); }

    /* scroll reveal */
    .reveal {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity 0.6s cubic-bezier(.22,.68,0,1.2), transform 0.6s cubic-bezier(.22,.68,0,1.2);
    }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .stagger .reveal:nth-child(1) { transition-delay: 0ms; }
    .stagger .reveal:nth-child(2) { transition-delay: 60ms; }
    .stagger .reveal:nth-child(3) { transition-delay: 120ms; }
    .stagger .reveal:nth-child(4) { transition-delay: 180ms; }
    .stagger .reveal:nth-child(5) { transition-delay: 240ms; }
    .stagger .reveal:nth-child(6) { transition-delay: 300ms; }
    .stagger .reveal:nth-child(7) { transition-delay: 360ms; }
    .stagger .reveal:nth-child(8) { transition-delay: 420ms; }

    /* hero word reveal */
    @keyframes word-in {
      from { opacity: 0; transform: translateY(28px) skewY(2deg); }
      to   { opacity: 1; transform: translateY(0) skewY(0); }
    }
    .word-reveal span {
      display: inline-block;
      opacity: 0;
      animation: word-in 0.55s cubic-bezier(.22,.68,0,1.2) forwards;
    }
    .word-reveal span:nth-child(1)  { animation-delay: 0.05s; }
    .word-reveal span:nth-child(2)  { animation-delay: 0.12s; }
    .word-reveal span:nth-child(3)  { animation-delay: 0.19s; }
    .word-reveal span:nth-child(4)  { animation-delay: 0.26s; }
    .word-reveal span:nth-child(5)  { animation-delay: 0.33s; }
    .word-reveal span:nth-child(6)  { animation-delay: 0.40s; }
    .word-reveal span:nth-child(7)  { animation-delay: 0.47s; }
    .word-reveal span:nth-child(8)  { animation-delay: 0.54s; }
    .word-reveal span:nth-child(9)  { animation-delay: 0.61s; }
    .word-reveal span:nth-child(10) { animation-delay: 0.68s; }

    /* accent text */
    .accent-text { color: var(--accent); }

    .grad-text {
      background: linear-gradient(130deg, #4f7cff 0%, #8b5cf6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* status badge */
    @keyframes float-y { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
    .badge-float { animation: float-y 3s ease-in-out infinite; }

    @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.75)} }
    .dot-pulse { animation: pulse-dot 2s ease-in-out infinite; }

    /* section label */
    .section-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--accent);
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }
    .section-label::before {
      content: '';
      width: 20px; height: 1px;
      background: var(--accent);
      opacity: 0.6;
    }

    /* glass */
    .glass {
      background: var(--surface);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }

    /* tech badges */
    .tech-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 14px;
      border-radius: 8px;
      border: 1px solid var(--border2);
      background: var(--surface2);
      font-size: 12px;
      font-weight: 500;
      font-family: 'JetBrains Mono', monospace;
      color: var(--text2);
      cursor: default;
      transition: border-color 0.2s, color 0.2s, background 0.2s, transform 0.2s cubic-bezier(.22,.68,0,1.4);
    }
    .tech-badge:hover {
      border-color: var(--border3);
      color: var(--text);
      background: var(--surface3);
      transform: translateY(-2px);
    }
    .reveal.visible.tech-badge {
      transition: border-color 0.15s, color 0.15s, background 0.15s, transform 0.15s cubic-bezier(.22,.68,0,1.4);
    }
    .stagger .tech-badge { transition-delay: 0ms; }
    .tech-badge .dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    /* project card */
    .project-card {
      border-radius: 16px;
      border: 1px solid var(--border);
      background: var(--surface);
      padding: 28px;
      position: relative;
      overflow: hidden;
      transition: border-color 0.25s ease, transform 0.28s cubic-bezier(.22,.68,0,1.2), box-shadow 0.28s ease;
      cursor: default;
    }
    .project-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(79,124,255,0.04) 0%, transparent 50%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }
    .project-card:hover { border-color: rgba(79,124,255,0.2); transform: translateY(-4px); box-shadow: 0 20px 48px rgba(0,0,0,0.5); }
    .project-card:hover::before { opacity: 1; }
    .project-card:hover .proj-icon { border-color: rgba(79,124,255,0.3); }

    .proj-icon {
      width: 44px; height: 44px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid var(--border2);
      background: var(--surface2);
      transition: border-color 0.3s ease;
      flex-shrink: 0;
    }

    /* buttons */
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 20px;
      background: var(--accent);
      color: #fff;
      border: none; border-radius: 8px;
      font-size: 13px; font-weight: 600;
      cursor: pointer;
      transition: background 0.2s, transform 0.2s cubic-bezier(.22,.68,0,1.4), box-shadow 0.2s;
      box-shadow: 0 0 24px rgba(79,124,255,0.2);
      font-family: 'DM Sans', sans-serif;
      text-decoration: none;
      letter-spacing: 0.01em;
    }
    .btn-primary:hover { background: #3d6ce8; transform: translateY(-2px); box-shadow: 0 0 36px rgba(79,124,255,0.35); }
    .btn-primary:active { transform: scale(0.97); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 20px;
      background: transparent;
      color: var(--text2);
      border: 1px solid var(--border2);
      border-radius: 8px;
      font-size: 13px; font-weight: 600;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s, transform 0.2s cubic-bezier(.22,.68,0,1.4), background 0.2s;
      font-family: 'DM Sans', sans-serif;
      text-decoration: none;
      letter-spacing: 0.01em;
    }
    .btn-ghost:hover { border-color: var(--border3); color: var(--text); background: var(--surface2); transform: translateY(-2px); }

    /* timeline */
    .tl-line {
      position: absolute;
      left: 7px; top: 18px; bottom: 0;
      width: 1px;
      background: linear-gradient(to bottom, rgba(79,124,255,0.4), rgba(139,92,246,0.15), transparent);
    }
    .tl-dot {
      position: absolute;
      left: -22px; top: 4px;
      width: 15px; height: 15px;
      border-radius: 50%;
      border: 1.5px solid rgba(79,124,255,0.3);
      background: var(--bg);
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    .tl-item:hover .tl-dot {
      border-color: var(--accent);
      box-shadow: 0 0 10px rgba(79,124,255,0.4);
    }

    /* tags */
    .tag-chip {
      padding: 3px 9px;
      border-radius: 5px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      font-family: 'JetBrains Mono', monospace;
      background: rgba(79,124,255,0.08);
      border: 1px solid rgba(79,124,255,0.18);
      color: rgba(79,124,255,0.8);
      text-transform: uppercase;
    }

    /* ext link */
    .ext-link {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 5px 10px;
      border-radius: 6px;
      border: 1px solid var(--border2);
      font-size: 11px; font-weight: 500;
      color: var(--muted);
      text-decoration: none;
      transition: color 0.2s, border-color 0.2s, background 0.2s, transform 0.2s;
      font-family: 'JetBrains Mono', monospace;
    }
    .ext-link:hover { color: var(--text2); border-color: var(--border3); background: var(--surface2); transform: translateY(-1px); }

    /* contact card */
    .contact-card {
      transition: border-color 0.25s, transform 0.25s cubic-bezier(.22,.68,0,1.2), background 0.25s;
      text-decoration: none;
    }
    .contact-card:hover { border-color: var(--border3) !important; transform: translateY(-3px); background: var(--surface2) !important; }
    .contact-card:hover .c-icon { border-color: var(--border3); }
    .c-icon { transition: border-color 0.25s; display: flex; align-items: center; justify-content: center; }

    /* stats */
    .stat-num {
      font-family: 'Syne', sans-serif;
      font-size: 2.2rem; font-weight: 900;
      color: var(--text);
      line-height: 1;
      margin-bottom: 6px;
    }
    .stat-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px; color: var(--muted);
      letter-spacing: 0.1em; text-transform: uppercase;
    }

    /* scroll hint */
    @keyframes bounce-y { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
    .scroll-hint { animation: bounce-y 2s ease-in-out infinite; }

    /* terminal block */
    .terminal-block {
      background: var(--surface);
      border: 1px solid var(--border2);
      border-radius: 12px;
      overflow: hidden;
    }
    .terminal-bar {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
    }
    .terminal-dot { width: 10px; height: 10px; border-radius: 50%; }

    /* skill bar */
    .skill-row {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border);
    }
    .skill-row:last-child { border-bottom: none; }
    .skill-bar-track {
      flex: 1;
      height: 3px;
      background: var(--surface3);
      border-radius: 2px;
      overflow: hidden;
    }
    .skill-bar-fill {
      height: 100%;
      border-radius: 2px;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
      transition: width 1.2s cubic-bezier(.22,.68,0,1);
      width: 0;
    }
    .skill-row.visible .skill-bar-fill { width: var(--pct); }

    /* availability badge */
    .avail-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(34,197,94,0.2);
      background: rgba(34,197,94,0.05);
    }

    /* service card */
    .service-card {
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 24px;
      background: var(--surface);
      transition: border-color 0.25s, transform 0.25s cubic-bezier(.22,.68,0,1.2);
    }
    .service-card:hover { border-color: var(--border2); transform: translateY(-3px); }

    /* divider */
    .section-divider { border: none; border-top: 1px solid var(--border); margin: 0; }

    /* marquee */
    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    .marquee-track { animation: marquee 22s linear infinite; display: flex; gap: 0; width: max-content; }
    .marquee-track:hover { animation-play-state: paused; }
  `}</style>
);

/* ─── Data ─── */
const techStack = [
  { name: "TypeScript",  dot: "#60a5fa" },
  { name: "JavaScript",  dot: "#fbbf24" },
  { name: "Python",      dot: "#34d399" },
  { name: "Node.js",     dot: "#4ade80" },
  { name: "React",       dot: "#38bdf8" },
  { name: "Next.js",     dot: "#f0f0f0" },
  { name: "Discord.js",  dot: "#818cf8" },
  { name: "Express",     dot: "#9ca3af" },
  { name: "PostgreSQL",  dot: "#63b3ed" },
  { name: "MongoDB",     dot: "#4ade80" },
  { name: "Redis",       dot: "#f87171" },
  { name: "Docker",      dot: "#38bdf8" },
  { name: "Linux",       dot: "#facc15" },
  { name: "Nginx",       dot: "#6ee7b7" },
  { name: "Git",         dot: "#fb923c" },
  { name: "Tailwind",    dot: "#7dd3fc" },
  { name: "better-sqlite3", dot: "#a78bfa" },
  { name: "EJS",         dot: "#9ca3af" },
  { name: "Supabase",    dot: "#34d399" },
  { name: "Cloudflare",  dot: "#fb923c" },
];

const skills = [
  { label: "Discord Bot Development", pct: 95 },
  { label: "Full-Stack Web (Next.js / React)", pct: 88 },
  { label: "Linux & Server Administration", pct: 85 },
  { label: "Infrastructure & Cloud (Docker, Nginx)", pct: 80 },
  { label: "Database Design (SQL / NoSQL)", pct: 78 },
  { label: "UI/UX & System Design", pct: 72 },
];

const timeline = [
  {
    period: "2026 — Present",
    title: "Founder & Lead Developer",
    org: "Multiple Live Products",
    points: [
      "Built and launched Botliy — a Discord server & bot listing platform",
      "Founded Vexanode — cloud hosting platform for VPS, bots, and databases",
      "Developed Revanant — advanced Discord security and moderation bot",
      "Scaled Flixo music bot to 1.7K+ servers with 24/7 uptime",
      "Providing free public Lavalink nodes through Vexanode infrastructure",
    ],
  },
  {
    period: "2024 — 2025",
    title: "Self-Taught Developer",
    org: "Independent",
    points: [
      "Mastered full-stack web development and modern JavaScript ecosystem",
      "Learned Linux server administration, Docker containerization, and Nginx",
      "Built production Discord bots with canvas cards, logging, moderation systems",
      "Deep-dived into cloud infrastructure, Pterodactyl, and Wings panel management",
    ],
  },
  {
    period: "Early",
    title: "Getting Started",
    org: "Curiosity-driven",
    points: [
      "Discovered programming through Discord bot communities",
      "Learned JavaScript, HTML/CSS, and basic server management",
      "Built first small-scale projects and automation scripts",
    ],
  },
];

const projects = [
  {
    icon: Globe,   iconColor: "#4f7cff",
    name: "Botliy",
    desc: "Discord server and bot listing platform for discovery and promotion. Clean interface with a growing ecosystem of listed bots and servers.",
    links: [{ label: "Website", url: "https://botliy.online" }, { label: "Discord", url: "https://discord.botliy.online" }],
    tags: ["Platform", "Web", "Discord"],
  },
  {
    icon: Server,  iconColor: "#8b5cf6",
    name: "Vexanode",
    desc: "Hosting platform providing VPS, bot hosting, database solutions, and free public Lavalink nodes with reliable scalable infrastructure.",
    links: [{ label: "Website", url: "https://vexanode.cloud" }, { label: "Discord", url: "https://discord.vexanode.cloud" }],
    tags: ["Hosting", "VPS", "Cloud"],
  },
  {
    icon: Shield,  iconColor: "#22c55e",
    name: "Revanant",
    desc: "Advanced all-in-one Discord security bot — antinuke, automod, ticket system, full logging across 28 events, leveling, and giveaway system.",
    links: [{ label: "Invite", url: "https://discord.com/oauth2/authorize?client_id=1477510214457626634&permissions=8&integration_type=0&scope=bot+applications.commands" }],
    tags: ["Security", "Bot", "Moderation"],
  },
  {
    icon: Music,   iconColor: "#ec4899",
    name: "Flixo",
    desc: "Music bot serving 1.7K+ servers with smooth multi-source playback, optimized Lavalink backend, and reliable 24/7 uptime.",
    links: [{ label: "Website", url: "https://flixobot.in" }, { label: "Invite", url: "#" }],
    tags: ["Music", "Bot", "1.7K+ servers"],
  },
];

const stats = [
  { num: "4+",    label: "Live Products", icon: Layers },
  { num: "1.7K+", label: "Bot Servers",   icon: Users },
  { num: "3+",    label: "Years Coding",  icon: Clock },
  { num: "20+",   label: "Systems Built", icon: Code2 },
];

const services = [
  {
    icon: Code2,
    title: "Discord Bot Development",
    desc: "Custom bots with modular architecture — moderation, music, leveling, ticketing, security, and more. Built with discord.js v14 and better-sqlite3.",
  },
  {
    icon: Globe,
    title: "Web Platform Development",
    desc: "Full-stack web applications using Next.js App Router, React, Express, and EJS. From dashboards to landing pages to full listing platforms.",
  },
  {
    icon: Server,
    title: "Infrastructure & Hosting",
    desc: "Linux VPS setup, Pterodactyl panel deployment, Nginx reverse proxy, Cloudflare configuration, and managed hosting solutions.",
  },
  {
    icon: Zap,
    title: "Automation & Tooling",
    desc: "Custom automation scripts, bots, proxy checkers, KeyAuth integrations, and workflow tools that save time and eliminate manual work.",
  },
];

const contacts = [
  { icon: MessageSquare, label: "Discord",  value: "92lr",       url: null,                              color: "#818cf8" },
  { icon: Github,        label: "GitHub",   value: "titanxdevz", url: "https://github.com/titanxdevz",  color: "#f0f0f0" },
  { icon: Youtube,       label: "YouTube",  value: "@titanxdev", url: "https://youtube.com/@titanxdev", color: "#ef4444" },
];

/* ─── Main ─── */
export default function Index() {
  const scrollRef = useScrollReveal();

  return (
    <>
      <GlobalStyles />
      <Navbar />
      <div ref={scrollRef} className="grid-bg" style={{ minHeight: "100vh", paddingTop: 56, background: "var(--bg)" }}>

        {/* ── HERO ── */}
        <section id="hero" style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "94vh", padding: "0 24px" }}>
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
          <div style={{ maxWidth: 900, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>

            <div style={{ marginBottom: 32 }}>
              <span className="badge-float avail-badge">
                <span className="dot-pulse" style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)", display: "block", flexShrink: 0 }} />
                <span className="mono" style={{ fontSize: 11, color: "rgba(34,197,94,0.8)", letterSpacing: "0.08em" }}>AVAILABLE FOR PROJECTS</span>
              </span>
            </div>

            <h1 className="word-reveal syne" style={{ fontSize: "clamp(2.8rem,6.5vw,5.4rem)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-0.028em", marginBottom: 24 }}>
              <span>I'm&nbsp;</span><span className="accent-text">Ansh&nbsp;</span><span className="accent-text">Singh,</span>
              <br />
              <span>building&nbsp;</span><span>the&nbsp;</span><span>future</span>
              <br />
              <span className="grad-text">of&nbsp;</span><span className="grad-text">digital.</span>
            </h1>

            <div className="reveal" style={{ marginBottom: 8 }}>
              <p style={{ fontSize: "1.1rem", color: "var(--text2)" }}>
                I create <Typewriter />
              </p>
            </div>

            <div className="reveal" style={{ marginBottom: 36 }}>
              <p className="mono" style={{ fontSize: 12, color: "var(--muted)", display: "flex", flexWrap: "wrap", gap: "0 18px", marginTop: 10 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <MapPin size={12} color="var(--accent)" /> Gorakhpur, UP, India
                </span>
                <span>18 years old</span>
                <span>aka <span style={{ color: "var(--text2)", fontWeight: 600 }}>92lr</span></span>
              </p>
            </div>

            <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 60 }}>
              <a href="https://github.com/titanxdevz" target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Github size={15} /> GitHub
              </a>
              <button className="btn-ghost" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                See my work <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="scroll-hint reveal" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--muted)" }}>
              <ChevronDown size={16} />
              <span className="mono" style={{ fontSize: 10, letterSpacing: "0.15em" }}>SCROLL</span>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <section style={{ borderTop: "1px solid var(--border)", padding: "0 24px" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
              {stats.map((s, i) => (
                <div key={i} className="reveal" style={{ padding: "32px 0", textAlign: "center", borderRight: i < 3 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                    <s.icon size={16} color="var(--muted)" />
                  </div>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section style={{ padding: "88px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
              <div>
                <div className="reveal">
                  <div className="section-label">About me</div>
                  <h2 className="syne" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 28 }}>
                    Building things that matter
                  </h2>
                </div>
                {[
                  <>I'm an <strong style={{ color: "var(--text)", fontWeight: 600 }}>18-year-old developer and digital creator</strong> from Gorakhpur, Uttar Pradesh. I go by <span className="mono" style={{ color: "var(--accent)", fontWeight: 600 }}>92lr</span> online.</>,
                  <>Started from curiosity — tinkering with Discord bots — that evolved into building <strong style={{ color: "var(--text)", fontWeight: 600 }}>scalable, production-grade systems</strong> that serve real users across multiple live products.</>,
                  <>I believe in shipping fast, learning constantly, and building things with <strong style={{ color: "var(--text)", fontWeight: 600 }}>performance, reliability, and user experience</strong> at the core. No shortcuts on quality.</>,
                ].map((p, i) => (
                  <p key={i} className="reveal" style={{ color: "var(--text2)", lineHeight: 1.82, fontSize: "0.95rem", marginBottom: 18 }}>{p}</p>
                ))}
              </div>

              {/* terminal card */}
              <div className="reveal terminal-block">
                <div className="terminal-bar">
                  <div className="terminal-dot" style={{ background: "#ef4444" }} />
                  <div className="terminal-dot" style={{ background: "#f59e0b" }} />
                  <div className="terminal-dot" style={{ background: "#22c55e" }} />
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)", marginLeft: 8 }}>~/92lr</span>
                </div>
                <div style={{ padding: "20px 20px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, lineHeight: 1.9 }}>
                  {[
                    { p: "$", c: "whoami", col: "#4f7cff" },
                    { p: ">", c: "Ansh Singh (92lr)", col: "var(--text2)" },
                    { p: "$", c: "cat skills.txt", col: "#4f7cff" },
                    { p: ">", c: "discord bots, web platforms,", col: "var(--text2)" },
                    { p: " ", c: "infra, automation", col: "var(--text2)" },
                    { p: "$", c: "cat location.txt", col: "#4f7cff" },
                    { p: ">", c: "Gorakhpur, UP, India", col: "var(--text2)" },
                    { p: "$", c: "uptime", col: "#4f7cff" },
                    { p: ">", c: "3+ years, 1.7K+ servers served", col: "#22c55e" },
                  ].map((line, i) => (
                    <div key={i} style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: line.p === "$" ? "#4f7cff" : "var(--muted)", userSelect: "none" }}>{line.p}</span>
                      <span style={{ color: line.col }}>{line.c}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: 10, marginTop: 2 }}>
                    <span style={{ color: "#4f7cff" }}>$</span>
                    <span style={{ display: "inline-block", width: 8, height: 14, background: "var(--accent)", animation: "pulse-dot 1s ease-in-out infinite", verticalAlign: "middle", marginTop: 2, borderRadius: 1 }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STACK ── */}
        <section style={{ padding: "88px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal">
              <div className="section-label">Stack</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>
                Technologies I work with
              </h2>
              <p style={{ color: "var(--text2)", fontSize: "0.95rem", marginBottom: 36 }}>
                Tools and technologies I use to build production systems.
              </p>
            </div>
            <div className="stagger" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {techStack.map((tech) => (
                <span key={tech.name} className="reveal tech-badge">
                  <span className="dot" style={{ background: tech.dot }} />
                  {tech.name}
                </span>
              ))}
            </div>

            {/* skill bars */}
            <div className="reveal" style={{ marginTop: 48, borderTop: "1px solid var(--border)", paddingTop: 40 }}>
              <div className="section-label" style={{ marginBottom: 24 }}>Proficiency</div>
              {skills.map((s, i) => (
                <div key={i} className="skill-row" style={{ "--pct": `${s.pct}%` } as React.CSSProperties}>
                  <span className="mono" style={{ fontSize: 11, color: "var(--text2)", width: 260, flexShrink: 0 }}>{s.label}</span>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" />
                  </div>
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)", width: 36, textAlign: "right", flexShrink: 0 }}>{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section style={{ padding: "88px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal">
              <div className="section-label">Services</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>
                What I can build for you
              </h2>
              <p style={{ color: "var(--text2)", fontSize: "0.95rem", marginBottom: 40 }}>
                From Discord automation to full-stack platforms and infrastructure.
              </p>
            </div>
            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
              {services.map((svc, i) => (
                <div key={i} className="reveal service-card">
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: "var(--surface2)", border: "1px solid var(--border2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svc.icon size={17} color="var(--accent)" />
                    </div>
                    <h3 className="syne" style={{ fontSize: "1rem", fontWeight: 700 }}>{svc.title}</h3>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.75 }}>{svc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section style={{ padding: "88px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal">
              <div className="section-label">Experience</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 48 }}>
                My journey so far
              </h2>
            </div>
            <div className="stagger" style={{ position: "relative", paddingLeft: 32 }}>
              <div className="tl-line" />
              {timeline.map((item, i) => (
                <div key={i} className="reveal tl-item" style={{ position: "relative", paddingBottom: i < timeline.length - 1 ? 48 : 0 }}>
                  <div className="tl-dot" />
                  <p className="mono" style={{ fontSize: 10, color: "var(--accent)", marginBottom: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>{item.period}</p>
                  <h3 className="syne" style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 3 }}>{item.title}</h3>
                  <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16 }}>{item.org}</p>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {item.points.map((point, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, fontSize: 13, color: "var(--text2)", alignItems: "flex-start" }}>
                        <span style={{ marginTop: 7, width: 4, height: 4, borderRadius: "50%", background: "rgba(79,124,255,0.5)", flexShrink: 0 }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" style={{ padding: "88px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal">
              <div className="section-label">Projects</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>
                What I've built
              </h2>
              <p style={{ color: "var(--text2)", fontSize: "0.95rem", marginBottom: 40 }}>
                Live products used by real users, built with production standards.
              </p>
            </div>
            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 14 }}>
              {projects.map((project) => (
                <div key={project.name} className="reveal project-card">
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                    <div className="proj-icon">
                      <project.icon size={18} color={project.iconColor} />
                    </div>
                    <h3 className="syne" style={{ fontSize: "1.1rem", fontWeight: 800 }}>{project.name}</h3>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                    {project.tags.map(tag => <span key={tag} className="tag-chip">{tag}</span>)}
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.78, marginBottom: 20 }}>{project.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {project.links.map(link => (
                      <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="ext-link">
                        <ExternalLink size={10} /> {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section style={{ padding: "88px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal">
              <div className="section-label">Contact</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>
                Let's connect
              </h2>
              <p style={{ color: "var(--text2)", fontSize: "0.95rem", marginBottom: 40 }}>
                Open for projects, collabs, and conversations.
              </p>
            </div>

            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12, marginBottom: 16 }}>
              {contacts.map((c) => {
                const Wrapper: any = c.url ? "a" : "div";
                const props = c.url ? { href: c.url, target: "_blank", rel: "noopener noreferrer" } : {};
                return (
                  <Wrapper key={c.label} {...props} className="reveal glass contact-card" style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
                    <div className="c-icon" style={{ width: 42, height: 42, borderRadius: 11, background: "var(--surface2)", border: "1px solid var(--border2)", flexShrink: 0 }}>
                      <c.icon size={18} color={c.color} />
                    </div>
                    <div>
                      <p className="syne" style={{ fontSize: 13, fontWeight: 700 }}>{c.label}</p>
                      <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{c.value}</p>
                    </div>
                    {c.url && <ArrowUpRight size={14} color="var(--muted)" style={{ marginLeft: "auto", flexShrink: 0 }} />}
                  </Wrapper>
                );
              })}
            </div>

            {/* CTA block */}
            <div className="reveal" style={{ borderRadius: 16, padding: "48px 36px", textAlign: "center", border: "1px solid var(--border)", marginTop: 12, position: "relative", overflow: "hidden", background: "var(--surface)" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%, rgba(79,124,255,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
              <div style={{ position: "relative" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(79,124,255,0.08)", border: "1px solid rgba(79,124,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                  <Mail size={20} color="var(--accent)" />
                </div>
                <h3 className="syne" style={{ fontSize: "1.15rem", fontWeight: 800, marginBottom: 10 }}>
                  Open for work and collaborations
                </h3>
                <p style={{ fontSize: 13, color: "var(--text2)", maxWidth: 400, margin: "0 auto 24px", lineHeight: 1.75 }}>
                  Building something meaningful? Have a project idea or want to work together? Let's talk.
                </p>
                <a href="mailto:ansh@vexanode.cloud" className="btn-primary" style={{ margin: "0 auto" }}>
                  <Mail size={14} /> Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
