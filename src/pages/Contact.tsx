import { Github, Youtube, MessageCircle, Mail } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const links = [
  { icon: MessageCircle, label: "Discord", value: "92lr", url: "#" },
  { icon: Github, label: "GitHub", value: "titanxdevz", url: "https://github.com/titanxdevz" },
  { icon: Youtube, label: "YouTube", value: "@titanxdev", url: "https://youtube.com/@titanxdev" },
];

export default function Contact() {
  const scrollRef = useScrollReveal();

  return (
    <section ref={scrollRef} className="page-enter flex min-h-[80vh] items-center py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="reveal">
            <p className="mb-2 font-mono text-sm text-muted-foreground tracking-wider">CONTACT</p>
            <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Get in Touch</h1>
            <p className="mb-12 text-muted-foreground">
              Want to collaborate or have a project in mind? Reach out through any of these channels.
            </p>
          </div>

          <div className="stagger grid gap-4 sm:grid-cols-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="reveal card-lift flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6"
              >
                <div className="rounded-md bg-secondary p-2.5">
                  <link.icon className="h-5 w-5 text-foreground" />
                </div>
                <p className="font-semibold">{link.label}</p>
                <p className="text-sm text-muted-foreground">{link.value}</p>
              </a>
            ))}
          </div>

          <div className="reveal mt-16 rounded-xl border border-border bg-card p-8">
            <Mail className="mx-auto mb-4 h-6 w-6 text-muted-foreground" />
            <p className="text-lg font-semibold mb-2">Open for Opportunities</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I continuously work on improving my skills and creating powerful, scalable digital products across multiple domains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
