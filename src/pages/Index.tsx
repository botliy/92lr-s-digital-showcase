import { ArrowRight, Code, Server, Bot, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const skills = [
  { icon: Bot, label: "Discord Bots", desc: "Advanced moderation, music & utility bots" },
  { icon: Code, label: "Web Development", desc: "Modern, responsive web platforms" },
  { icon: Server, label: "Infrastructure", desc: "VPS, hosting & database solutions" },
  { icon: Zap, label: "Automation", desc: "Scalable automation systems" },
];

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="h-full w-full object-cover opacity-30 dark:opacity-20" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <p className="mb-4 animate-fade-in font-mono text-sm text-primary tracking-widest uppercase">Developer &amp; Digital Creator</p>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl" style={{ animationDelay: "0.1s" }}>
            Hey, I'm <span className="gradient-text text-glow">92lr</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Building scalable, high-performance digital products — from Discord bots to hosting platforms and everything in between.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:opacity-90 animate-pulse-glow"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-all hover:bg-accent"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center font-mono text-sm text-primary tracking-widest uppercase">What I Do</h2>
          <p className="mb-12 text-center text-3xl font-bold">Specializations</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, i) => (
              <div
                key={skill.label}
                className="card-hover rounded-xl border border-border bg-card p-6 animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mb-4 inline-flex rounded-lg bg-accent p-3">
                  <skill.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{skill.label}</h3>
                <p className="text-sm text-muted-foreground">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
