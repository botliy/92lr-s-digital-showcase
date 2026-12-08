import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { NOW, SITE } from "@/data/site";

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div>
            <Reveal>
              <p className="eyebrow">Independent developer — {SITE.location}</p>
            </Reveal>

            <Reveal delay={60}>
              <h1 id="hero-title" className="hero-title">
                I build Discord bots, web platforms and the <em>infrastructure</em> underneath.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="hero-lede">
                I'm {SITE.name}, known online as {SITE.alias}. I design and ship production systems:
                bots serving more than 1,700 Discord servers, the hosting layer they run on, and the
                web platforms around them.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="hero-actions">
                <a className="btn btn-solid" href="#work">
                  View selected work <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="btn btn-outline" href={`mailto:${SITE.email}`}>
                  Start a project
                </a>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="hero-meta">
                <span>
                  <MapPin size={12} aria-hidden="true" /> {SITE.location}
                </span>
                <span>
                  <Clock size={12} aria-hidden="true" /> {SITE.timezone}
                </span>
                <span className="status">
                  <span className="status-dot" aria-hidden="true" /> Available for projects
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <aside className="now-panel" aria-label="Currently shipping">
              <div className="now-head">
                <span className="now-title">Currently shipping</span>
                <span className="now-title">04</span>
              </div>

              <div className="now-list">
                {NOW.map((item) => (
                  <a
                    key={item.name}
                    className="now-item"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="now-name">{item.name}</span>
                    <span className="now-detail">{item.detail}</span>
                    <span className="now-state">{item.status}</span>
                    <ArrowUpRight className="now-arrow" size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="now-foot">
                <span className="status-dot" aria-hidden="true" />
                Taking on select projects
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
