import { ArrowRight, Code, Server, Bot, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Typewriter from "@/components/Typewriter";
import OrbitingText from "@/components/OrbitingText";
import Marquee from "@/components/Marquee";

const skills = [
  { icon: Bot, label: "Discord Bots", desc: "Advanced moderation, music, utility and security bots serving thousands of servers." },
  { icon: Code, label: "Web Development", desc: "Clean, modern, responsive web platforms and listing sites built with real users in mind." },
  { icon: Server, label: "Infrastructure", desc: "VPS hosting, bot hosting, and database solutions with scalable, reliable architecture." },
  { icon: Zap, label: "Automation", desc: "Powerful automation systems that handle repetitive tasks and scale across platforms." },
];

const stats = [
  { value: "4+", label: "Major Projects" },
  { value: "1.7K+", label: "Servers (Flixo)" },
  { value: "24/7", label: "Uptime Goal" },
  { value: "∞", label: "Lines of Code" },
];

export default function Index() {
  const scrollRef = useScrollReveal();

  return (
    <div ref={scrollRef} className="page-enter">
      {/* Hero */}
      <section className="flex min-h-[90vh] flex-col items-center justify-center px-4 text-center">
        <div className="reveal">
          <p className="mb-6 font-mono text-sm text-muted-foreground tracking-wider">DEVELOPER & DIGITAL CREATOR</p>
        </div>
        <div className="reveal">
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            Hi, I'm <span className="text-foreground">92lr</span>
          </h1>
        </div>
        <div className="reveal">
          <p className="mb-2 text-xl text-muted-foreground sm:text-2xl">
            I build <Typewriter />
          </p>
        </div>
        <div className="reveal">
          <p className="mx-auto mb-10 max-w-lg text-muted-foreground leading-relaxed">
            Focused on building scalable, high-performance, and user-friendly solutions that serve real communities and platforms.
          </p>
        </div>
        <div className="reveal flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-80"
          >
            View Projects <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Marquee */}
      <div className="reveal">
        <Marquee />
      </div>

      {/* Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="stagger grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="reveal text-center">
                <p className="text-4xl font-bold tracking-tight">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="reveal mb-12 text-center">
            <p className="mb-2 font-mono text-sm text-muted-foreground tracking-wider">WHAT I DO</p>
            <h2 className="text-3xl font-bold sm:text-4xl">My Specializations</h2>
          </div>
          <div className="stagger grid gap-6 sm:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.label}
                className="reveal card-lift rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-4 inline-flex rounded-md bg-secondary p-2.5">
                  <skill.icon className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{skill.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Orbit */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="reveal mb-12 text-center">
            <p className="mb-2 font-mono text-sm text-muted-foreground tracking-wider">TECH STACK</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Tools I Work With</h2>
          </div>
          <div className="reveal flex justify-center">
            <OrbitingText
              items={["Node.js", "TypeScript", "React", "Discord.js", "Docker", "PostgreSQL", "Linux", "Nginx"]}
              radius={110}
              duration={24}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="reveal rounded-xl border border-border bg-card p-10 text-center sm:p-16">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Let's Work Together</h2>
            <p className="mx-auto mb-8 max-w-md text-muted-foreground">
              Have a project in mind or looking for a reliable developer? I'm always open to new opportunities.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-80"
            >
              Contact Me <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
