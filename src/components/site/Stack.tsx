import Reveal from "@/components/site/Reveal";
import { STACK } from "@/data/site";

export default function Stack() {
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">Stack</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="stack-title" className="section-title">
                Tools I reach for
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              A deliberately small toolkit, chosen for reliability and how quickly it lets me move
              from idea to deploy.
            </p>
          </Reveal>
        </div>

        <div className="stack-grid">
          {STACK.map((group, index) => (
            <Reveal key={group.label} delay={index * 50}>
              <div className="stack-group">
                <h3 className="stack-label">{group.label}</h3>
                <div className="stack-items">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
