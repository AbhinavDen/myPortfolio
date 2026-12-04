import { config } from "../../data/config";
import { Asterisk, Download } from "lucide-react";
import { profile } from "../../data/profile";
import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="about-section section"
      aria-labelledby="about-title"
    >
      <div className="shell">
        <SectionLabel number="02">A bit about me</SectionLabel>
        <div className="about-grid">
          <Reveal className="about-title">
            <h2 id="about-title">
              <span className="about-heading-start preserve-lines">
                {config.about.heading}
              </span>
              <br />
              <span>{config.about.headingAccent}</span>
            </h2>
            <Asterisk size={95} strokeWidth={0.9} aria-hidden="true" />
          </Reveal>
          <Reveal className="about-copy">
            <p className="about-lead preserve-lines">{config.about.lead}</p>
            {config.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="about-facts">
              {config.about.facts.map((fact) => (
                <div key={fact.label}>
                  <span className="eyebrow">{fact.label}</span>
                  <span>{fact.value}</span>
                </div>
              ))}
            </div>
            {profile.cvUrl && (
              <a
                className="text-link"
                href={profile.cvUrl}
                download="Abhinav-Srinivasan-CV.pdf"
              >
                A little more about me <Download size={17} />
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
