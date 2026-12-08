import Reveal from "@/components/site/Reveal";
import { JOURNEY } from "@/data/site";

export default function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">Journey</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="journey-title" className="section-title">
                How I got here
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              Self-taught, product-first, and still learning in public. The short version of three
              years of building.
            </p>
          </Reveal>
        </div>

        <div className="journey">
          {JOURNEY.map((item, index) => (
            <Reveal key={item.period} delay={index * 60}>
              <article className="journey-item">
                <span className="journey-period">{item.period}</span>
                <div>
                  <h3 className="journey-role">{item.title}</h3>
                  <p className="journey-org">{item.org}</p>
                  <ul className="journey-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
