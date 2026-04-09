import { useEffect, useState } from "react";

const words = ["Discord Bots", "Websites", "Hosting", "Automation", "Platforms"];

export default function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = deleting ? 40 : 80;

    if (!deleting && text === current) {
      setTimeout(() => setDeleting(true), 1800);
      return;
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
    <span className="font-mono">
      {text}
      <span className="cursor-blink text-muted-foreground">|</span>
    </span>
  );
}
