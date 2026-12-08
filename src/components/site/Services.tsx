import Reveal from "@/components/site/Reveal";
import { SERVICES } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">Services</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="services-title" className="section-title">
                What I can build for you
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              From a single bot to a full platform and the infrastructure under it. Scope it, ship it,
              hand over documentation.
            </p>
          </Reveal>
        </div>

        <div className="service-list">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 50}>
              <div className="service-row">
                <span className="service-num">{service.index}</span>
                <h3 className="service-title">{service.title}</h3>
                <div>
                  <p className="service-body">{service.body}</p>
                  <div className="service-examples">
                    {service.examples.map((example) => (
                      <span className="tag" key={example}>
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
