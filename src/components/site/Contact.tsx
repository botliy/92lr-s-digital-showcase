import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Youtube } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { SITE } from "@/data/site";

type CopyState = "idle" | "copied" | "error";

export default function Contact() {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copyDiscord = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(SITE.discord);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Contact</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="contact-title" className="contact-title">
            Have something worth building?
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-lede" style={{ marginTop: 18 }}>
            Open for bot, platform and infrastructure work. Email is the fastest way to reach me;
            Discord works too.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <a className="email-link" href={`mailto:${SITE.email}`}>
            {SITE.email}
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={80}>
            <a
              className="contact-card"
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <p className="contact-card-label">GitHub</p>
                <p className="contact-card-value">@titanxdevz</p>
              </div>
              <Github size={17} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={130}>
            <a
              className="contact-card"
              href={SITE.youtube}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <p className="contact-card-label">YouTube</p>
                <p className="contact-card-value">@titanxdev</p>
              </div>
              <Youtube size={17} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={180}>
            <div className="contact-card">
              <div>
                <p className="contact-card-label">Discord</p>
                <p className="contact-card-value">{SITE.discord}</p>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={copyDiscord}
                aria-label="Copy Discord username"
              >
                {copyState === "copied" ? (
                  <Check size={12} aria-hidden="true" />
                ) : (
                  <Copy size={12} aria-hidden="true" />
                )}
                {copyState === "copied" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy"}
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copyState === "copied"
                  ? "Discord username copied to clipboard"
                  : copyState === "error"
                    ? "Could not copy the username. It is 92lr."
                    : ""}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
