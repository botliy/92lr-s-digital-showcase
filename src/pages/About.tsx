import { useScrollReveal } from "@/hooks/useScrollReveal";

const timeline = [
  { year: "2024", title: "Launched Botliy", desc: "Created a Discord server & bot listing platform for discovery." },
  { year: "2024", title: "Built Vexanode", desc: "Launched a hosting platform with VPS, bot hosting & DB solutions." },
  { year: "2024", title: "Released Revanant", desc: "Developed an advanced security & moderation bot for Discord." },
  { year: "2024", title: "Scaled Flixo to 1.7K+", desc: "Grew a music bot to over 1,700 servers with reliable uptime." },
];

export default function About() {
  const scrollRef = useScrollReveal();

  return (
    <div ref={scrollRef} className="page-enter py-24">
      <div className="container mx-auto px-4">
        {/* Intro */}
        <div className="reveal mb-16 mx-auto max-w-2xl text-center">
          <p className="mb-2 font-mono text-sm text-muted-foreground tracking-wider">ABOUT ME</p>
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">Ansh Singh</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Known online as <span className="font-semibold text-foreground">92lr</span>, I'm a developer and digital creator 
            specializing in Discord bots, websites, hosting infrastructure, and automation systems. 
            I focus on building scalable, high-performance, and user-friendly solutions that serve real communities.
          </p>
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-2xl">
          <div className="reveal mb-8">
            <p className="font-mono text-sm text-muted-foreground tracking-wider">JOURNEY</p>
          </div>
          <div className="stagger space-y-8 border-l border-border pl-8">
            {timeline.map((item, i) => (
              <div key={i} className="reveal relative">
                <div className="absolute -left-[41px] top-1 h-3 w-3 rounded-full border-2 border-border bg-background" />
                <p className="mb-1 font-mono text-xs text-muted-foreground">{item.year}</p>
                <h3 className="mb-1 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <section className="mt-24">
          <div className="reveal mb-12 text-center">
            <p className="mb-2 font-mono text-sm text-muted-foreground tracking-wider">PHILOSOPHY</p>
            <h2 className="text-3xl font-bold">What Drives Me</h2>
          </div>
          <div className="stagger mx-auto grid max-w-3xl gap-6 sm:grid-cols-3">
            {[
              { title: "Performance", desc: "Every millisecond matters. I optimize for speed and efficiency." },
              { title: "Scalability", desc: "Built to grow. My systems handle increasing load gracefully." },
              { title: "Community", desc: "Real tools for real people. User experience comes first." },
            ].map((v) => (
              <div key={v.title} className="reveal card-lift rounded-xl border border-border bg-card p-6 text-center">
                <h3 className="mb-2 font-semibold">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
