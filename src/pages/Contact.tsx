import { Github, Youtube, MessageCircle, Mail } from "lucide-react";

const links = [
  { icon: MessageCircle, label: "Discord", value: "92lr", url: "#" },
  { icon: Github, label: "GitHub", value: "titanxdevz", url: "https://github.com/titanxdevz" },
  { icon: Youtube, label: "YouTube", value: "@titanxdev", url: "https://youtube.com/@titanxdev" },
];

export default function Contact() {
  return (
    <section className="flex min-h-[80vh] items-center py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-2 font-mono text-sm text-primary tracking-widest uppercase">Contact</h2>
          <h1 className="mb-4 text-4xl font-bold">Get in Touch</h1>
          <p className="mb-12 text-muted-foreground">
            Want to collaborate or have a project in mind? Reach out through any of these channels.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {links.map((link, i) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card-hover flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="rounded-lg bg-accent p-3">
                  <link.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="font-semibold">{link.label}</p>
                <p className="text-sm text-muted-foreground">{link.value}</p>
              </a>
            ))}
          </div>

          <div className="mt-16 rounded-xl border border-border bg-card p-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Mail className="mx-auto mb-4 h-8 w-8 text-primary" />
            <p className="text-lg font-semibold mb-2">Open for Opportunities</p>
            <p className="text-muted-foreground">
              I continuously work on improving my skills and creating powerful, scalable digital products across multiple domains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
