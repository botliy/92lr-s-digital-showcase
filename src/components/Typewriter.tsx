import { useEffect, useState } from "react";

const words = ["Discord Bots", "Websites", "Hosting Platforms", "Automation", "Digital Products"];

export default function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = deleting ? 35 : 70;

    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
      return;
    }

    const timer = setTimeout(() => {
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, timeout);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return (
    <span className="font-mono text-foreground">
      {text}
      <span className="cursor-blink text-muted-foreground">|</span>
    </span>
  );
}
