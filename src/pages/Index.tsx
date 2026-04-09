import { ArrowUpRight, MapPin, ExternalLink, Globe, MessageCircle, Github, Youtube, Mail, Code, Server, Bot, Zap, Shield, Music } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Typewriter from "@/components/Typewriter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Data ─── */
const techStack = [
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "Node.js", category: "Runtime" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Discord.js", category: "Library" },
  { name: "Express", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "Linux", category: "OS" },
  { name: "Nginx", category: "Server" },
  { name: "Git", category: "Tool" },
  { name: "Tailwind CSS", category: "Styling" },
];

const timeline = [
  {
    period: "2024 — Present",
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
    period: "2023 — 2024",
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
    icon: Globe,
    name: "Botliy",
    desc: "Discord server & bot listing platform for discovery and promotion with a clean UI and growing ecosystem.",
    links: [
      { label: "Website", url: "https://botliy.online" },
      { label: "Discord", url: "https://discord.botliy.online" },
    ],
    tags: ["Platform", "Web", "Discord"],
  },
  {
    icon: Server,
    name: "Vexanode",
    desc: "Hosting platform providing VPS, bot hosting, and database solutions with reliable, scalable infrastructure.",
    links: [
      { label: "Website", url: "https://vexanode.cloud" },
      { label: "Discord", url: "https://discord.vexanode.cloud" },
    ],
    tags: ["Hosting", "VPS", "Cloud"],
  },
  {
    icon: Shield,
    name: "Revanant",
    desc: "Fast, advanced security bot with full moderation and protection features to keep Discord servers safe.",
    links: [
      { label: "Invite", url: "https://discord.com/oauth2/authorize?client_id=1477510214457626634&permissions=8&integration_type=0&scope=bot+applications.commands" },
    ],
    tags: ["Security", "Bot", "Moderation"],
  },
  {
    icon: Music,
    name: "Flixo",
    desc: "Music bot serving 1.7K+ servers with smooth playback, optimized performance, and reliable uptime.",
    links: [
      { label: "Website", url: "https://flixobit.in" },
      { label: "Invite", url: "https://discord.com/oauth2/authorize?client_id=1380994881731952741&permissions=4790026834665408&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FZx6C6VN5Rk&integration_type=0&scope=bot+identify" },
    ],
    tags: ["Music", "Bot", "1.7K+"],
  },
];

const contacts = [
  { icon: MessageCircle, label: "Discord", value: "92lr" },
  { icon: Github, label: "GitHub", value: "titanxdevz", url: "https://github.com/titanxdevz" },
  { icon: Youtube, label: "YouTube", value: "@titanxdev", url: "https://youtube.com/@titanxdev" },
];

/* ─── Component ─── */
export default function Index() {
  const scrollRef = useScrollReveal();

  return (
    <>
      <Navbar />
      <div ref={scrollRef} className="min-h-screen pt-14">

        {/* ═══ HERO ═══ */}
        <section id="hero" className="flex min-h-[92vh] flex-col justify-center px-5">
          <div className="mx-auto w-full max-w-5xl">
            <div className="reveal">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-foreground/60 animate-pulse" />
                <span className="text-xs text-muted-foreground">Available for projects</span>
              </div>
            </div>
            <div className="reveal">
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.1]">
                I'm Ansh Singh,<br />
                building the<br />
                future of digital.
              </h1>
            </div>
            <div className="reveal">
              <p className="mb-2 text-lg text-muted-foreground sm:text-xl">
                I create <Typewriter />
              </p>
            </div>
            <div className="reveal">
              <p className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Gorakhpur, UP, India</span>
                <span>· 18 years old</span>
                <span>· aka <span className="font-mono font-medium text-foreground">92lr</span></span>
              </p>
            </div>
            <div className="reveal flex flex-wrap gap-3">
              <a href="https://github.com/titanxdevz" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-80">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                See my work <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ═══ ABOUT ═══ */}
        <section className="py-20 px-5">
          <div className="mx-auto max-w-5xl">
            <div className="reveal mb-12">
              <p className="mb-2 font-mono text-xs text-muted-foreground tracking-widest uppercase">About</p>
              <h2 className="text-3xl font-bold sm:text-4xl">A bit about me</h2>
            </div>
            <div className="reveal max-w-2xl space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm an <span className="text-foreground font-medium">18-year-old developer and digital creator</span> from 
                Gorakhpur, Uttar Pradesh, India. I go by <span className="font-mono text-foreground font-medium">92lr</span> online 
                and specialize in Discord bots, web platforms, hosting infrastructure, and automation systems.
              </p>
              <p>
                I started coding out of curiosity — tinkering with Discord bots and small web projects. That curiosity quickly 
                turned into a passion for building <span className="text-foreground font-medium">scalable, production-grade systems</span> that 
                serve real users and communities. Today, I run multiple live projects used by thousands.
              </p>
              <p>
                I believe in shipping fast, learning constantly, and building things that actually matter. Every project I touch 
                is designed with <span className="text-foreground font-medium">performance, reliability, and user experience</span> at its core.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ TECH STACK ═══ */}
        <section className="py-20 px-5 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <div className="reveal mb-12">
              <p className="mb-2 font-mono text-xs text-muted-foreground tracking-widest uppercase">Stack</p>
              <h2 className="text-3xl font-bold sm:text-4xl">Technologies I use</h2>
            </div>
            <div className="stagger flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="reveal rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-secondary"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EXPERIENCE TIMELINE ═══ */}
        <section className="py-20 px-5 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <div className="reveal mb-12">
              <p className="mb-2 font-mono text-xs text-muted-foreground tracking-widest uppercase">Experience</p>
              <h2 className="text-3xl font-bold sm:text-4xl">My journey so far</h2>
            </div>
            <div className="stagger space-y-0">
              {timeline.map((item, i) => (
                <div key={i} className="reveal relative border-l-2 border-border pb-10 pl-8 last:pb-0">
                  {/* dot */}
                  <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-border bg-background" />
                  <p className="mb-1 font-mono text-xs text-muted-foreground">{item.period}</p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mb-3 text-sm text-muted-foreground">{item.org}</p>
                  <ul className="space-y-1.5">
                    {item.points.map((point, j) => (
                      <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground/40" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PROJECTS ═══ */}
        <section id="projects" className="py-20 px-5 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <div className="reveal mb-12">
              <p className="mb-2 font-mono text-xs text-muted-foreground tracking-widest uppercase">Projects</p>
              <h2 className="text-3xl font-bold sm:text-4xl">What I've built</h2>
            </div>
            <div className="stagger grid gap-5 sm:grid-cols-2">
              {projects.map((project) => (
                <div key={project.name} className="reveal card-lift rounded-xl border border-border bg-card p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-md bg-secondary p-2">
                      <project.icon className="h-4 w-4 text-foreground" />
                    </div>
                    <h3 className="text-lg font-bold">{project.name}</h3>
                  </div>
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mb-5 text-sm text-muted-foreground leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-secondary"
                      >
                        <ExternalLink className="h-3 w-3" /> {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section className="py-20 px-5 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <div className="reveal mb-12">
              <p className="mb-2 font-mono text-xs text-muted-foreground tracking-widest uppercase">Contact</p>
              <h2 className="text-3xl font-bold sm:text-4xl">Let's connect</h2>
            </div>
            <div className="stagger grid gap-4 sm:grid-cols-3">
              {contacts.map((c) => {
                const Wrapper = c.url ? "a" : "div";
                const props = c.url ? { href: c.url, target: "_blank", rel: "noopener noreferrer" } : {};
                return (
                  <Wrapper
                    key={c.label}
                    {...props}
                    className="reveal card-lift flex items-center gap-4 rounded-xl border border-border bg-card p-5"
                  >
                    <div className="rounded-md bg-secondary p-2.5">
                      <c.icon className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{c.label}</p>
                      <p className="text-sm text-muted-foreground">{c.value}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
            <div className="reveal mt-12 rounded-xl border border-border bg-card p-8 text-center">
              <Mail className="mx-auto mb-3 h-5 w-5 text-muted-foreground" />
              <p className="font-semibold mb-1">Open for work & collaborations</p>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                I'm always looking for new opportunities to build something meaningful. If you have a project or idea, let's talk.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
