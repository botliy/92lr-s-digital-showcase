import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <p>
          <span>© {new Date().getFullYear()} {SITE.alias}</span>
          <span className="footer-sep" aria-hidden="true">/</span>
          <span>Built from {SITE.location}</span>
        </p>
        <a className="to-top" href="#top">
          Back to top <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
