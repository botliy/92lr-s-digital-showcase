import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Hero from "@/components/site/Hero";
import Stats from "@/components/site/Stats";
import Work from "@/components/site/Work";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import Journey from "@/components/site/Journey";
import Stack from "@/components/site/Stack";
import Contact from "@/components/site/Contact";

export default function Index() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <span id="top" />
        <Hero />
        <Stats />
        <Work />
        <About />
        <Services />
        <Journey />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
