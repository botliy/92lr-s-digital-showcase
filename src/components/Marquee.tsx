const techs = [
  "TypeScript", "Node.js", "Discord.js", "React", "Next.js", "Python",
  "Linux", "Docker", "PostgreSQL", "MongoDB", "Redis", "Nginx",
  "TypeScript", "Node.js", "Discord.js", "React", "Next.js", "Python",
  "Linux", "Docker", "PostgreSQL", "MongoDB", "Redis", "Nginx",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border py-4">
      <div className="marquee-track flex w-max gap-8">
        {techs.map((t, i) => (
          <span key={i} className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
