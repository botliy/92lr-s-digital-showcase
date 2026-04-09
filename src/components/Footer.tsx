import { Github, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground font-mono">
          © {new Date().getFullYear()} <span className="text-primary">92lr</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/titanxdevz" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://youtube.com/@titanxdev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
            <Youtube className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
