import Reveal from "@/components/site/Reveal";
import { PRINCIPLES, SITE } from "@/data/site";

const bio = [
  { label: "Name", value: SITE.name },
  { label: "Alias", value: SITE.alias },
  { label: "Based", value: SITE.location },
  { label: "Timezone", value: SITE.timezone },
  { label: "Focus", value: "Bots, platforms, infra" },
  { label: "Status", value: "Available" },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">About</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="about-title" className="section-title">
                A developer who prefers shipping to talking about it.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              I work across the whole product: the interface someone sees, the API behind it, and the
              server keeping it online.
            </p>
          </Reveal>
        </div>

        <div className="about-grid">
          <Reveal>
            <div className="bio-card">
              <div className="bio-rows">
                {bio.map((row) => (
                  <div className="bio-row" key={row.label}>
                    <span className="bio-key">{row.label}</span>
                    <span className="bio-val">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="about-copy">
              <p>
                I'm <strong>Ansh Singh</strong>, an 18-year-old developer from Gorakhpur, Uttar
                Pradesh. Online I go by <strong>92lr</strong>.
              </p>
              <p>
                I started with Discord bots and kept going down the stack: interfaces, APIs,
                databases, Linux servers and the panels that run them. Today I run four products that
                people use every day.
              </p>
              <p>
                My work is judged by uptime, response time and whether the thing still works at 3am.
                That constraint shapes how I build: small systems, clear ownership, and no dependency
                the product does not need.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="principles">
          {PRINCIPLES.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 60}>
              <div className="principle">
                <span className="principle-num">{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
