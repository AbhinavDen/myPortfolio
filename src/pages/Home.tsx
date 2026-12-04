import { config } from "../data/config";
import Hero from "../components/sections/Hero";
import Work from "../components/sections/Work";
import About from "../components/sections/About";
import Experience from "../components/sections/Experience";
import Skills from "../components/sections/Skills";
import Contact from "../components/sections/Contact";
import usePageMeta from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta(config.site.title, config.site.description);
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
