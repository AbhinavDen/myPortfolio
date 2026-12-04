import { config } from "../../data/config";
import { experience } from "../../data/experience";
import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section experience-section shell"
      aria-labelledby="experience-title"
    >
      <Reveal>
        <SectionLabel number="03">Experience</SectionLabel>
        <div className="section-heading">
          <h2 id="experience-title">
            {config.experienceSection.title}{" "}
            <span className="serif-word">
              {config.experienceSection.titleAccent}
            </span>
          </h2>
          <p className="preserve-lines">{config.experienceSection.intro}</p>
        </div>
      </Reveal>
      {experience.map((item) => (
        <Reveal key={item.company} className="experience-row">
          <div className="experience-date">
            <span className="timeline-point" aria-hidden="true" />
            <p>{item.period}</p>
            <span className="eyebrow">Professional experience</span>
          </div>
          <div className="experience-content">
            <div className="experience-heading">
              <div>
                <h3>{item.company}</h3>
                <p className="experience-role">{item.role}</p>
              </div>
              {item.current && (
                <span className="experience-current">Current</span>
              )}
            </div>
            <p className="experience-summary">{item.summary}</p>
            <ul className="experience-highlights">
              {item.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <ul className="tags">
              {item.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
