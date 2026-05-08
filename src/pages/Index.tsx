import { ArrowUpRight, MapPin, ExternalLink, Globe, MessageCircle, Github, Youtube, Mail, Server, Shield, Music, Sparkles, ChevronDown } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Typewriter from "@/components/Typewriter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Global Styles ─── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=JetBrains+Mono:wght@400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; }

    :root {
      --bg:        #080b11;
      --surface:   #0d1117;
      --surface2:  #161c26;
      --border:    rgba(255,255,255,0.07);
      --border2:   rgba(255,255,255,0.12);
      --text:      #e8ecf4;
      --muted:     #6e7a91;
      --accent:    #4f9cf9;
      --accent2:   #a78bfa;
      --green:     #34d399;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg) !important;
      color: var(--text) !important;
      font-family: 'DM Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 2px; }

    h1, h2, h3, .syne { font-family: 'Syne', sans-serif; }
    .mono { font-family: 'JetBrains Mono', monospace; }

    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      opacity: 0.4;
    }

    .grid-bg {
      background-image:
        linear-gradient(rgba(79,156,249,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(79,156,249,0.025) 1px, transparent 1px);
      background-size: 48px 48px;
    }

    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(90px);
      pointer-events: none;
      z-index: 0;
    }
    .orb-1 { width: 520px; height: 520px; background: rgba(79,156,249,0.09); top: -160px; right: -80px; }
    .orb-2 { width: 420px; height: 420px; background: rgba(167,139,250,0.06); bottom: 60px; left: -100px; }

    /* ── scroll reveal ── */
    .reveal {
      opacity: 0;
      transform: translateY(26px);
      transition: opacity 0.65s cubic-bezier(.22,.68,0,1.2), transform 0.65s cubic-bezier(.22,.68,0,1.2);
    }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .stagger .reveal:nth-child(1) { transition-delay: 0ms; }
    .stagger .reveal:nth-child(2) { transition-delay: 75ms; }
    .stagger .reveal:nth-child(3) { transition-delay: 150ms; }
    .stagger .reveal:nth-child(4) { transition-delay: 225ms; }
    .stagger .reveal:nth-child(5) { transition-delay: 300ms; }
    .stagger .reveal:nth-child(6) { transition-delay: 375ms; }

    /* ── hero word-by-word ── */
    @keyframes word-in {
      from { opacity: 0; transform: translateY(32px) skewY(3deg); }
      to   { opacity: 1; transform: translateY(0) skewY(0); }
    }
    .word-reveal span {
      display: inline-block;
      opacity: 0;
      animation: word-in 0.6s cubic-bezier(.22,.68,0,1.2) forwards;
    }
    .word-reveal span:nth-child(1)  { animation-delay: 0.05s; }
    .word-reveal span:nth-child(2)  { animation-delay: 0.13s; }
    .word-reveal span:nth-child(3)  { animation-delay: 0.21s; }
    .word-reveal span:nth-child(4)  { animation-delay: 0.29s; }
    .word-reveal span:nth-child(5)  { animation-delay: 0.37s; }
    .word-reveal span:nth-child(6)  { animation-delay: 0.45s; }
    .word-reveal span:nth-child(7)  { animation-delay: 0.53s; }
    .word-reveal span:nth-child(8)  { animation-delay: 0.61s; }
    .word-reveal span:nth-child(9)  { animation-delay: 0.69s; }
    .word-reveal span:nth-child(10) { animation-delay: 0.77s; }

    /* gradient text */
    .grad-text {
      background: linear-gradient(130deg, var(--accent) 0%, var(--accent2) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* badge */
    @keyframes float-y { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
    .badge-float { animation: float-y 3.5s ease-in-out infinite; }

    @keyframes shimmer-x { from{background-position:-200% center} to{background-position:200% center} }
    .badge-shimmer {
      background: linear-gradient(90deg,
        rgba(255,255,255,0.02) 0%,
        rgba(79,156,249,0.14) 40%,
        rgba(167,139,250,0.09) 60%,
        rgba(255,255,255,0.02) 100%);
      background-size: 200% auto;
      animation: shimmer-x 3s linear infinite;
    }

    @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
    .dot-pulse { animation: pulse-dot 2s ease-in-out infinite; }

    /* glass */
    .glass {
      background: rgba(13,17,23,0.7);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
    .glass-hover {
      transition: border-color 0.25s ease, box-shadow 0.28s ease, transform 0.3s cubic-bezier(.22,.68,0,1.2);
    }
    .glass-hover:hover {
      border-color: rgba(79,156,249,0.28) !important;
      box-shadow: 0 0 28px rgba(79,156,249,0.08), 0 18px 44px rgba(0,0,0,0.35);
      transform: translateY(-5px);
    }

    /* section label */
    .section-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--accent);
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
    }
    .section-label::before {
      content: '';
      width: 22px; height: 1px;
      background: linear-gradient(90deg, var(--accent), transparent);
    }

    /* ── tech badges ── */
    .lang-ts      { background:rgba(49,120,198,0.14);  border-color:rgba(49,120,198,0.45);   color:#60a5fa; }
    .lang-js      { background:rgba(234,179,8,0.12);   border-color:rgba(234,179,8,0.42);    color:#fbbf24; }
    .lang-py      { background:rgba(52,211,153,0.12);  border-color:rgba(52,211,153,0.4);    color:#34d399; }
    .lang-node    { background:rgba(74,222,128,0.11);  border-color:rgba(74,222,128,0.35);   color:#4ade80; }
    .lang-react   { background:rgba(56,189,248,0.11);  border-color:rgba(56,189,248,0.35);   color:#38bdf8; }
    .lang-next    { background:rgba(255,255,255,0.06); border-color:rgba(255,255,255,0.18);  color:#e8ecf4; }
    .lang-discord { background:rgba(88,101,242,0.14);  border-color:rgba(88,101,242,0.4);    color:#818cf8; }
    .lang-express { background:rgba(160,160,160,0.08); border-color:rgba(160,160,160,0.22);  color:#9ca3af; }
    .lang-pg      { background:rgba(49,130,206,0.13);  border-color:rgba(49,130,206,0.4);    color:#63b3ed; }
    .lang-mongo   { background:rgba(74,222,128,0.11);  border-color:rgba(74,222,128,0.35);   color:#4ade80; }
    .lang-redis   { background:rgba(248,113,113,0.12); border-color:rgba(248,113,113,0.4);   color:#f87171; }
    .lang-docker  { background:rgba(56,189,248,0.11);  border-color:rgba(56,189,248,0.35);   color:#38bdf8; }
    .lang-linux   { background:rgba(250,204,21,0.1);   border-color:rgba(250,204,21,0.35);   color:#facc15; }
    .lang-nginx   { background:rgba(52,211,153,0.09);  border-color:rgba(52,211,153,0.28);   color:#6ee7b7; }
    .lang-git     { background:rgba(249,115,22,0.12);  border-color:rgba(249,115,22,0.42);   color:#fb923c; }
    .lang-tailwind{ background:rgba(56,189,248,0.11);  border-color:rgba(56,189,248,0.35);   color:#7dd3fc; }

    .tech-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 7px 13px;
      border-radius: 9px;
      border: 1px solid;
      font-size: 13px;
      font-weight: 500;
      font-family: 'JetBrains Mono', monospace;
      cursor: default;
      transition: transform 0.22s cubic-bezier(.22,.68,0,1.4), filter 0.22s ease, box-shadow 0.22s ease;
    }
    .tech-badge:hover {
      transform: translateY(-3px) scale(1.06);
      filter: brightness(1.18);
      box-shadow: 0 4px 16px rgba(0,0,0,0.2);
    }
    .badge-icon { font-size: 14px; line-height: 1; }

    /* project card */
    .project-card {
      position: relative;
      overflow: hidden;
      transition: border-color 0.25s ease, box-shadow 0.28s ease, transform 0.3s cubic-bezier(.22,.68,0,1.2);
    }
    .project-card::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(79,156,249,0.05) 0%, transparent 55%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }
    .project-card:hover { transform: translateY(-5px); border-color: rgba(79,156,249,0.28) !important; box-shadow: 0 0 28px rgba(79,156,249,0.08), 0 18px 44px rgba(0,0,0,0.35); }
    .project-card:hover::after { opacity: 1; }
    .project-card:hover .proj-icon { transform: rotate(6deg) scale(1.12); border-color: rgba(79,156,249,0.4) !important; }
    .proj-icon {
      width: 46px; height: 46px;
      border-radius: 13px;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid rgba(255,255,255,0.1);
      transition: transform 0.3s cubic-bezier(.22,.68,0,1.4), border-color 0.3s ease;
      flex-shrink: 0;
    }

    /* buttons */
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 11px 22px;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      color: #fff;
      border: none; border-radius: 10px;
      font-size: 14px; font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.22s cubic-bezier(.22,.68,0,1.4), box-shadow 0.22s;
      box-shadow: 0 0 20px rgba(79,156,249,0.22);
      font-family: 'DM Sans', sans-serif;
      text-decoration: none;
    }
    .btn-primary:hover { opacity: 0.88; transform: translateY(-2px) scale(1.02); box-shadow: 0 0 32px rgba(79,156,249,0.32); }
    .btn-primary:active { transform: scale(0.97); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 11px 22px;
      background: var(--surface2);
      color: var(--text);
      border: 1px solid var(--border2);
      border-radius: 10px;
      font-size: 14px; font-weight: 600;
      cursor: pointer;
      transition: border-color 0.2s, transform 0.22s cubic-bezier(.22,.68,0,1.4), background 0.2s;
      font-family: 'DM Sans', sans-serif;
      text-decoration: none;
    }
    .btn-ghost:hover { border-color: rgba(79,156,249,0.45); background: rgba(79,156,249,0.07); transform: translateY(-2px); }

    /* timeline */
    .tl-line {
      position: absolute;
      left: 7px; top: 16px; bottom: 0;
      width: 2px;
      background: linear-gradient(to bottom, rgba(79,156,249,0.5), rgba(167,139,250,0.2), transparent);
    }
    .tl-dot {
      position: absolute;
      left: -22px; top: 3px;
      width: 16px; height: 16px;
      border-radius: 50%;
      border: 2px solid rgba(79,156,249,0.4);
      background: var(--bg);
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    .tl-item:hover .tl-dot {
      border-color: var(--accent);
      box-shadow: 0 0 12px rgba(79,156,249,0.45);
    }

    /* tag */
    .tag-chip {
      padding: 3px 9px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.04em;
      font-family: 'JetBrains Mono', monospace;
      background: rgba(79,156,249,0.1);
      border: 1px solid rgba(79,156,249,0.22);
      color: var(--accent);
    }

    /* ext link */
    .ext-link {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 6px 12px;
      border-radius: 7px;
      border: 1px solid var(--border2);
      font-size: 12px; font-weight: 500;
      color: var(--muted);
      text-decoration: none;
      transition: color 0.2s, border-color 0.2s, background 0.2s, transform 0.2s cubic-bezier(.22,.68,0,1.4);
      font-family: 'JetBrains Mono', monospace;
    }
    .ext-link:hover { color: var(--accent); border-color: rgba(79,156,249,0.4); background: rgba(79,156,249,0.06); transform: translateY(-2px); }

    /* contact */
    .contact-card {
      transition: transform 0.25s cubic-bezier(.22,.68,0,1.2), border-color 0.25s ease, box-shadow 0.25s ease;
      text-decoration: none;
    }
    .contact-card:hover { transform: translateY(-5px); box-shadow: 0 10px 32px rgba(0,0,0,0.25); }
    .contact-card:hover .c-icon { transform: scale(1.18) rotate(-6deg); }
    .c-icon { transition: transform 0.25s cubic-bezier(.22,.68,0,1.4); display: flex; align-items: center; justify-content: center; }

    /* stats */
    .stat-num {
      font-family: 'Syne', sans-serif;
      font-size: 2rem; font-weight: 900;
      background: linear-gradient(130deg, var(--accent), var(--accent2));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
      margin-bottom: 6px;
    }
    .stat-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px; color: var(--muted);
      letter-spacing: 0.08em; text-transform: uppercase;
    }

    /* scroll hint */
    @keyframes bounce-y { 0%,100%{transform:translateY(0)} 50%{transform:translateY(7px)} }
    .scroll-hint { animation: bounce-y 1.8s ease-in-out infinite; }
  `}</style>
);

/* ─── Data ─── */
const techStack = [
  { name: "TypeScript", cls: "lang-ts",       icon: "⟨TS⟩"  },
  { name: "JavaScript", cls: "lang-js",       icon: "JS"     },
  { name: "Python",     cls: "lang-py",       icon: "🐍"     },
  { name: "Node.js",    cls: "lang-node",     icon: "⬡"      },
  { name: "React",      cls: "lang-react",    icon: "⚛"      },
  { name: "Next.js",    cls: "lang-next",     icon: "▲"      },
  { name: "Discord.js", cls: "lang-discord",  icon: "◈"      },
  { name: "Express",    cls: "lang-express",  icon: "⚡"     },
  { name: "PostgreSQL", cls: "lang-pg",       icon: "🐘"     },
  { name: "MongoDB",    cls: "lang-mongo",    icon: "🍃"     },
  { name: "Redis",      cls: "lang-redis",    icon: "⬥"      },
  { name: "Docker",     cls: "lang-docker",   icon: "🐳"     },
  { name: "Linux",      cls: "lang-linux",    icon: "🐧"     },
  { name: "Nginx",      cls: "lang-nginx",    icon: "⟩N⟨"   },
  { name: "Git",        cls: "lang-git",      icon: "⎇"      },
  { name: "Tailwind",   cls: "lang-tailwind", icon: "✦"      },
];

const timeline = [
  {
    period: "2026 — Present",
    title: "Founder & Lead Developer",
    org: "Multiple Projects",
    points: [
      "Built and launched Botliy — a Discord server & bot listing platform",
      "Founded Vexanode — a cloud hosting platform for VPS, bots & databases",
      "Developed Revanant — an advanced Discord security & moderation bot",
      "Scaled Flixo music bot to 1.7K+ servers with 24/7 uptime",
    ],
  },
  {
    period: "2024 — 2025",
    title: "Self-taught Developer",
    org: "Independent",
    points: [
      "Learned full-stack web development and server administration",
      "Started building Discord bots and automation tools",
      "Deep-dived into Linux, Docker, and cloud infrastructure",
    ],
  },
  {
    period: "Early Days",
    title: "Getting Started",
    org: "Curiosity-driven",
    points: [
      "Discovered programming through Discord bot communities",
      "Learned JavaScript, HTML/CSS, and basic server management",
      "Built first small-scale projects and tools",
    ],
  },
];

const projects = [
  {
    icon: Globe,   iconColor: "#4f9cf9", iconBg: "rgba(79,156,249,0.12)",
    name: "Botliy",
    desc: "Discord server & bot listing platform for discovery and promotion with a clean UI and growing ecosystem.",
    links: [{ label: "Website", url: "https://botliy.online" }, { label: "Discord", url: "https://discord.botliy.online" }],
    tags: ["Platform", "Web", "Discord"],
  },
  {
    icon: Server,  iconColor: "#a78bfa", iconBg: "rgba(167,139,250,0.12)",
    name: "Vexanode",
    desc: "Hosting platform providing VPS, bot hosting, and database solutions with reliable, scalable infrastructure.",
    links: [{ label: "Website", url: "https://vexanode.cloud" }, { label: "Discord", url: "https://discord.vexanode.cloud" }],
    tags: ["Hosting", "VPS", "Cloud"],
  },
  {
    icon: Shield,  iconColor: "#34d399", iconBg: "rgba(52,211,153,0.12)",
    name: "Revanant",
    desc: "Fast, advanced security bot with full moderation and protection features to keep Discord servers safe.",
    links: [{ label: "Invite", url: "https://discord.com/oauth2/authorize?client_id=1477510214457626634&permissions=8&integration_type=0&scope=bot+applications.commands" }],
    tags: ["Security", "Bot", "Moderation"],
  },
  {
    icon: Music,   iconColor: "#f472b6", iconBg: "rgba(244,114,182,0.12)",
    name: "Flixo",
    desc: "Music bot serving 1.7K+ servers with smooth playback, optimized performance, and reliable uptime.",
    links: [{ label: "Website", url: "https://flixobot.in" }, { label: "Invite", url: "https://discord.com/oauth2/authorize?client_id=1380994881731952741&permissions=4790026834665408&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FZx6C6VN5Rk&integration_type=0&scope=bot+identify" }],
    tags: ["Music", "Bot", "1.7K+"],
  },
];

const stats = [
  { num: "4+",    label: "Live Projects" },
  { num: "1.7K+", label: "Bot Servers"   },
  { num: "3+",    label: "Years Coding"  },
  { num: "∞",     label: "Curiosity"     },
];

const contacts = [
  { icon: MessageCircle, label: "Discord",  value: "92lr",       url: null,                              color: "#818cf8" },
  { icon: Github,        label: "GitHub",   value: "titanxdevz", url: "https://github.com/titanxdevz",  color: "#e8ecf4" },
  { icon: Youtube,       label: "YouTube",  value: "@titanxdev", url: "https://youtube.com/@titanxdev", color: "#f87171" },
];

/* ─── Main ─── */
export default function Index() {
  const scrollRef = useScrollReveal();

  const S = (style: React.CSSProperties) => style; // typed style helper

  return (
    <>
      <GlobalStyles />
      <Navbar />
      <div ref={scrollRef} className="grid-bg" style={{ minHeight: "100vh", paddingTop: 56, background: "var(--bg)" }}>

        {/* HERO */}
        <section id="hero" style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "92vh", padding: "0 24px" }}>
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div style={{ maxWidth: 900, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>

            <div style={{ marginBottom: 28 }}>
              <span className="badge-float badge-shimmer" style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "7px 16px", borderRadius: 999, border: "1px solid rgba(79,156,249,0.22)" }}>
                <span className="dot-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", display: "block", flexShrink: 0 }} />
                <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>Available for projects</span>
                <Sparkles size={12} color="var(--accent2)" />
              </span>
            </div>

            <h1 className="word-reveal syne" style={{ fontSize: "clamp(2.6rem,6.5vw,5.2rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.025em", marginBottom: 22 }}>
              <span>I'm&nbsp;</span><span style={{ color: "var(--accent)" }}>Ansh&nbsp;</span><span style={{ color: "var(--accent)" }}>Singh,</span>
              <br />
              <span>building&nbsp;</span><span>the&nbsp;</span><span>future</span>
              <br />
              <span className="grad-text">of&nbsp;</span><span className="grad-text">digital.</span>
            </h1>

            <div className="reveal" style={{ marginBottom: 8 }}>
              <p style={{ fontSize: "1.15rem", color: "var(--muted)" }}>I create <Typewriter /></p>
            </div>

            <div className="reveal" style={{ marginBottom: 34 }}>
              <p className="mono" style={{ fontSize: 13, color: "var(--muted)", display: "flex", flexWrap: "wrap", gap: "0 20px", marginTop: 8 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={13} color="var(--accent)" /> Gorakhpur, UP, India</span>
                <span>· 18 years old</span>
                <span>· aka <span style={{ color: "var(--text)", fontWeight: 600 }}>92lr</span></span>
              </p>
            </div>

            <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="https://github.com/titanxdevz" target="_blank" rel="noopener noreferrer" className="btn-primary"><Github size={16} /> GitHub</a>
              <button className="btn-ghost" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>See my work <ArrowUpRight size={16} /></button>
            </div>

            <div className="scroll-hint reveal" style={{ marginTop: 56, display: "inline-flex", alignItems: "center", gap: 8, color: "var(--muted)" }}>
              <ChevronDown size={18} /><span className="mono" style={{ fontSize: 11, letterSpacing: "0.12em" }}>SCROLL</span>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ borderTop: "1px solid var(--border)", padding: "0 24px" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
              {stats.map((s, i) => (
                <div key={i} className="reveal" style={{ padding: "28px 0", textAlign: "center", borderRight: i < 3 ? "1px solid var(--border)" : "none" }}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section style={{ padding: "80px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal"><div className="section-label">About me</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 28 }}>A bit about me</h2>
            </div>
            <div style={{ maxWidth: 680 }}>
              {[
                <>I'm an <strong style={{ color: "var(--text)" }}>18-year-old developer and digital creator</strong> from Gorakhpur, Uttar Pradesh, India. I go by <span className="mono" style={{ color: "var(--accent)", fontWeight: 600 }}>92lr</span> online and specialize in Discord bots, web platforms, hosting infrastructure, and automation systems.</>,
                <>Started from curiosity — tinkering with Discord bots — that passion evolved into building <strong style={{ color: "var(--text)" }}>scalable, production-grade systems</strong> that serve real users. Today I run multiple live products used by thousands.</>,
                <>I believe in shipping fast, learning constantly, and building things that actually matter. Everything I touch is crafted with <strong style={{ color: "var(--text)" }}>performance, reliability, and user experience</strong> at its core.</>,
              ].map((p, i) => (
                <p key={i} className="reveal" style={{ color: "var(--muted)", lineHeight: 1.82, fontSize: "0.97rem", marginBottom: 18 }}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* STACK */}
        <section style={{ padding: "80px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal"><div className="section-label">Stack</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 32 }}>Technologies I use</h2>
            </div>
            <div className="stagger" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {techStack.map((tech) => (
                <span key={tech.name} className={`reveal tech-badge ${tech.cls}`}>
                  <span className="badge-icon">{tech.icon}</span>
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section style={{ padding: "80px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal"><div className="section-label">Experience</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 44 }}>My journey so far</h2>
            </div>
            <div className="stagger" style={{ position: "relative", paddingLeft: 32 }}>
              <div className="tl-line" />
              {timeline.map((item, i) => (
                <div key={i} className="reveal tl-item" style={{ position: "relative", paddingBottom: i < timeline.length - 1 ? 44 : 0 }}>
                  <div className="tl-dot" />
                  <p className="mono" style={{ fontSize: 11, color: "var(--accent)", marginBottom: 5, letterSpacing: "0.07em" }}>{item.period}</p>
                  <h3 className="syne" style={{ fontSize: "1.12rem", fontWeight: 700, marginBottom: 3 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>{item.org}</p>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                    {item.points.map((point, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--muted)", alignItems: "flex-start" }}>
                        <span style={{ marginTop: 7, width: 5, height: 5, borderRadius: "50%", background: "rgba(79,156,249,0.55)", flexShrink: 0 }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: "80px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal"><div className="section-label">Projects</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 40 }}>What I've built</h2>
            </div>
            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 16 }}>
              {projects.map((project) => (
                <div key={project.name} className="reveal glass project-card" style={{ borderRadius: 18, padding: "28px", border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                    <div className="proj-icon" style={{ background: project.iconBg }}>
                      <project.icon size={20} color={project.iconColor} />
                    </div>
                    <h3 className="syne" style={{ fontSize: "1.15rem", fontWeight: 800 }}>{project.name}</h3>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                    {project.tags.map(tag => <span key={tag} className="tag-chip">{tag}</span>)}
                  </div>
                  <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.75, marginBottom: 22 }}>{project.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {project.links.map(link => (
                      <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="ext-link">
                        <ExternalLink size={11} /> {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section style={{ padding: "80px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="reveal"><div className="section-label">Contact</div>
              <h2 className="syne" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 40 }}>Let's connect</h2>
            </div>
            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14, marginBottom: 20 }}>
              {contacts.map((c) => {
                const Wrapper: any = c.url ? "a" : "div";
                const props = c.url ? { href: c.url, target: "_blank", rel: "noopener noreferrer" } : {};
                return (
                  <Wrapper key={c.label} {...props} className="reveal glass contact-card" style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 22px", borderRadius: 14, border: "1px solid var(--border)" }}>
                    <div className="c-icon" style={{ width: 46, height: 46, borderRadius: 13, background: `${c.color}18`, border: `1px solid ${c.color}30`, flexShrink: 0 }}>
                      <c.icon size={21} color={c.color} />
                    </div>
                    <div>
                      <p className="syne" style={{ fontSize: 14, fontWeight: 700 }}>{c.label}</p>
                      <p className="mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>{c.value}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            <div className="reveal glass" style={{ borderRadius: 18, padding: "44px 32px", textAlign: "center", border: "1px solid var(--border)", marginTop: 12, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(79,156,249,0.05) 0%,rgba(167,139,250,0.04) 100%)", pointerEvents: "none" }} />
              <div style={{ position: "relative" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(79,156,249,0.12)", border: "1px solid rgba(79,156,249,0.25)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Mail size={22} color="var(--accent)" />
                </div>
                <h3 className="syne" style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 10 }}>Open for work & collaborations</h3>
                <p style={{ fontSize: 14, color: "var(--muted)", maxWidth: 420, margin: "0 auto", lineHeight: 1.75 }}>
                  Always looking for new opportunities to build something meaningful. If you have a project or idea, let's talk.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
