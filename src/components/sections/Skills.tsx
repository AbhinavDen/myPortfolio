import { config } from "../../data/config";
import { Code2, Database, Server, Terminal, Workflow } from "lucide-react";
import { skills } from "../../data/skills";
import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";

const icons = {
  code: Code2,
  database: Database,
  server: Server,
  terminal: Terminal,
  workflow: Workflow,
};

export default function Skills() {
  return (
    <section
      className="skills-section section shell"
      aria-labelledby="skills-title"
    >
      <Reveal>
        <SectionLabel number="04">The toolkit</SectionLabel>
        <div className="section-heading">
          <h2 id="skills-title">
            {config.skillsSection.title}{" "}
            <span className="serif-word">
              {config.skillsSection.titleAccent}
            </span>
          </h2>
          <p className="preserve-lines">{config.skillsSection.intro}</p>
        </div>
      </Reveal>
      <div className="skills-list">
        {skills.map((group) => {
          const Icon = icons[group.icon];
          return (
            <Reveal className="skill-row" key={group.title}>
              <h3>
                <Icon size={21} strokeWidth={1.5} />
                {group.title}
              </h3>
              <div>
                <ul>
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                {group.learning && (
                  <p className="learning-note">{group.learning}</p>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
