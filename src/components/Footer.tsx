import { Github, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} 92lr. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/titanxdevz" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            <Github className="h-4 w-4" />
          </a>
          <a href="https://youtube.com/@titanxdev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            <Youtube className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
