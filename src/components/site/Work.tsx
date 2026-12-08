import { ArrowUpRight, ExternalLink } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { PROJECTS } from "@/data/site";

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">Selected work</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="work-title" className="section-title">
                Products in production
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              Four products I own end to end, from the first commit to the server it runs on. Each one
              is live and used by real people.
            </p>
          </Reveal>
        </div>

        <div className="work-list">
          {PROJECTS.map((project, index) => {
            const primary = project.links[0];
            return (
              <Reveal key={project.name} delay={index * 50}>
                <article className="work-item">
                  <div>
                    <span className="work-index">{project.index}</span>
                    <span className="work-category">{project.category}</span>
                  </div>

                  <div>
                    <h3 className="work-title">
                      <a href={primary.url} target="_blank" rel="noopener noreferrer">
                        {project.name}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="work-desc">{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                      <span className="tag">{project.status}</span>
                    </div>
                  </div>

                  <div className="work-links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        className="link-arrow"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
