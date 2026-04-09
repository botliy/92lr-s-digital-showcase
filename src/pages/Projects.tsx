import { ExternalLink, Globe, MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    name: "Botliy",
    desc: "A Discord server and bot listing platform designed for discovery and promotion with a clean UI and growing ecosystem.",
    links: [
      { label: "Website", url: "https://botliy.online", icon: Globe },
      { label: "Discord", url: "https://discord.botliy.online", icon: MessageCircle },
    ],
    tags: ["Platform", "Discord", "Listing"],
  },
  {
    name: "Vexanode",
    desc: "A hosting platform providing VPS, bot hosting, and database solutions with reliable and scalable infrastructure.",
    links: [
      { label: "Website", url: "https://vexanode.cloud", icon: Globe },
      { label: "Discord", url: "https://discord.vexanode.cloud", icon: MessageCircle },
    ],
    tags: ["Hosting", "VPS", "Infrastructure"],
  },
  {
    name: "Revanant",
    desc: "A fast and advanced security bot with full moderation and protection features, designed to keep Discord servers safe and efficient.",
    links: [
      { label: "Invite Bot", url: "https://discord.com/oauth2/authorize?client_id=1477510214457626634&permissions=8&integration_type=0&scope=bot+applications.commands", icon: ExternalLink },
    ],
    tags: ["Security", "Bot", "Moderation"],
  },
  {
    name: "Flixo",
    desc: "A music bot serving over 1.7K+ servers with smooth playback, optimized performance, and reliable uptime.",
    links: [
      { label: "Website", url: "https://flixobit.in", icon: Globe },
      { label: "Invite Bot", url: "https://discord.com/oauth2/authorize?client_id=1380994881731952741&permissions=4790026834665408&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FZx6C6VN5Rk&integration_type=0&scope=bot+identify", icon: ExternalLink },
    ],
    tags: ["Music", "Bot", "1.7K+ Servers"],
  },
];

export default function Projects() {
  const scrollRef = useScrollReveal();

  return (
    <section ref={scrollRef} className="page-enter py-24">
      <div className="container mx-auto px-4">
        <div className="reveal mb-4 text-center">
          <p className="mb-2 font-mono text-sm text-muted-foreground tracking-wider">PORTFOLIO</p>
          <h1 className="text-4xl font-bold sm:text-5xl">My Projects</h1>
        </div>
        <div className="reveal mb-16 text-center">
          <p className="mx-auto max-w-lg text-muted-foreground">
            Platforms, bots, and tools built for real communities and users.
          </p>
        </div>

        <div className="stagger grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="reveal card-lift rounded-xl border border-border bg-card p-8"
            >
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mb-3 text-2xl font-bold">{project.name}</h3>
              <p className="mb-6 text-muted-foreground leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
