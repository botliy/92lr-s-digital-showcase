import { useEffect, useState } from "react";
import { SECTION_IDS } from "@/data/site";

/**
 * Tracks which page section is currently in the middle band of the viewport.
 * Returns "" while the hero is on screen so no nav item is highlighted.
 */
export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(SECTION_IDS.find((id) => visible.has(id)) ?? "");
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}
