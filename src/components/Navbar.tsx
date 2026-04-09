import { Sun, Moon, Github, Youtube } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <button onClick={() => scrollTo("hero")} className="font-mono text-lg font-bold text-foreground">
          92lr
        </button>

        <div className="flex items-center gap-1">
          <a href="https://github.com/titanxdevz" target="_blank" rel="noopener noreferrer" className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground">
            <Github className="h-4 w-4" />
          </a>
          <a href="https://youtube.com/@titanxdev" target="_blank" rel="noopener noreferrer" className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground">
            <Youtube className="h-4 w-4" />
          </a>
          <div className="mx-2 h-4 w-px bg-border" />
          <button
            onClick={toggleTheme}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
