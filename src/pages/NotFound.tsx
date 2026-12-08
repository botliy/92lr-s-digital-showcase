import { Github, Home } from "lucide-react";
import { SITE } from "@/data/site";

const NotFound = () => {
  return (
    <main className="notfound">
      <div className="shell">
        <p className="notfound-code">ERROR 404</p>
        <h1>This page doesn't exist.</h1>
        <p>
          The link may be broken or the page moved. Head back to the home page, or reach me at{" "}
          <a className="text-link" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          .
        </p>
        <div className="notfound-actions">
          <a className="btn btn-solid" href="/">
            <Home size={15} aria-hidden="true" /> Back home
          </a>
          <a className="btn btn-outline" href={SITE.github} target="_blank" rel="noopener noreferrer">
            <Github size={15} aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
